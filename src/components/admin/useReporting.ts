import { useCallback, useEffect, useState } from "react";
import type { Database } from "@/integrations/supabase/types";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// These records have their own admin role and MFA. A platform grant never
// authorizes registry queries, and the two clients never exchange credentials.
async function readReports() {
  const results = await Promise.all([
    supabase.from("products").select("*").order("name"),
    supabase.from("customers").select("*").order("created_at", { ascending: false }),
    supabase.from("download_events").select("*").order("created_at", { ascending: false }),
    supabase.from("financial_entries").select("*").order("accrual_date", { ascending: false }),
    supabase.from("product_memberships").select("*"),
    readUsage(),
  ]);
  for (const result of results) if (result.error) throw result.error;
  const [products, customers, events, fin, memberships, ai] = results;
  return {
    products: products.data ?? [], customers: customers.data ?? [],
    events: events.data ?? [], fin: fin.data ?? [],
    memberships: memberships.data ?? [], ai: ai.data,
  };
}

async function readUsage() {
  const rows: Database["public"]["Tables"]["runtime_ai_usage"]["Row"][] = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from("runtime_ai_usage").select("*")
      .order("created_at", { ascending: false }).order("id").range(offset, offset + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return { data: rows, error: null };
  }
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
