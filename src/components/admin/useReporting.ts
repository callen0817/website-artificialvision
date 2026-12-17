import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// These records have their own admin role and MFA. A platform grant never
// authorizes registry queries, and the two clients never exchange credentials.
// Read beyond the API's first page. Break timestamp ties consistently so
// two requests created at the same instant cannot swap pages.
async function readPages<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const rows: T[] = [];
  const size = 1000;
  for (let offset = 0; ; offset += size) {
    const { data, error } = await page(offset, offset + size - 1);
    if (error) throw error;
    if (!data) throw new Error("Missing report data");
    rows.push(...data);
    if (data.length < size) return rows;
  }
}

async function readReports() {
  const [products, customers, events, fin, memberships, ai] = await Promise.all([
    readPages((a,b) => supabase.from("products").select("*").order("name").order("id").range(a,b)),
    readPages((a,b) => supabase.from("customers").select("*").order("created_at", { ascending: false }).order("id").range(a,b)),
    readPages((a,b) => supabase.from("download_events").select("*").order("created_at", { ascending: false }).order("id").range(a,b)),
    readPages((a,b) => supabase.from("financial_entries").select("*").order("accrual_date", { ascending: false }).order("id").range(a,b)),
    readPages((a,b) => supabase.from("product_memberships").select("*").order("started_at", { ascending: false }).order("id").range(a,b)),
    readPages((a,b) => supabase.from("runtime_ai_usage").select("*").order("created_at", { ascending: false }).order("id").range(a,b)),
  ]);
  return { products, customers, events, fin, memberships, ai };
}

export type ReportData = Awaited<ReturnType<typeof readReports>>;
type Access =
  | { state: "checking" | "login" | "mismatch" | "denied" | "verify" | "error" }
  | { state: "ready"; data: ReportData };

export async function signOutReporting() {
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw error;
}

export function useReporting(account: string, enabled: boolean) {
  const [session, setSession] = useState<Session | null>();
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ session: Session; revision: number; access: Access }>();
  const refresh = useCallback(() => setRevision(n => n + 1), []);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_, next) => setSession(next));
    return () => sub.subscription.unsubscribe();
  }, []);

  const mismatch = !!account && account.toLowerCase() !== session?.user.email?.toLowerCase();
  useEffect(() => {
    setResult(undefined);
    if (!enabled || !session || mismatch) return;
    let current = true;
    const finish = (access: Access) => {
      if (current) setResult({ session, revision, access });
    };
    async function checkAccess() {
      const role = await supabase.rpc("claim_admin");
      if (role.error) throw role.error;
      if (!role.data) return finish({ state: "denied" });
      const level = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (level.error) throw level.error;
      if (level.data.currentLevel !== "aal2") return finish({ state: "verify" });
      const allowed = await supabase.rpc("is_admin_mfa");
      if (allowed.error) throw allowed.error;
      if (!allowed.data) return finish({ state: "denied" });
      if (current) finish({ state: "ready", data: await readReports() });
    }
    void checkAccess().catch(() => finish({ state: "error" }));
    return () => { current = false; };
  }, [enabled, session, mismatch, revision]);

  // Invalidate stale responses synchronously, including on cross-tab logout.
  const access: Access = !enabled || session === undefined ? { state: "checking" }
    : !session ? { state: "login" }
    : mismatch ? { state: "mismatch" }
    : result?.session === session && result.revision === revision ? result.access
    : { state: "checking" };
  return { access, session, refresh };
}
