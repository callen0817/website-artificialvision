import { Fragment, lazy, Suspense, memo, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { signOutReporting, type ReportData, type useReporting } from "@/components/admin/useReporting";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { scopeIds, downloadStats, financialSummary, customerProductIds, customerLifecycle, customerJoinedAt, overviewUsers, type Membership, type DatedAiRow, type Product, type FinEntry } from "@/lib/adminMetrics";

const AiUsagePanel = lazy(() => import("@/components/admin/AiUsagePanel"));

type Row = Record<string, any>;
const money = (n: number | null, has = true) => (!has || n === null ? "Unknown" : n.toLocaleString(undefined, { style: "currency", currency: "USD" }));
const pct = (n: number | null) => (n === null ? "Unknown" : `${(n * 100).toFixed(1)}%`);

const exportCsv = (name: string, rows: Row[]) => {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [keys.join(","), ...rows.map(r => keys.map(k => esc(r[k])).join(","))].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `${name}.csv`; a.click();
};

const Stat = ({ label, value, note }: { label: string; value: string | number; note?: string }) => (
  <div className="bg-background p-5"><p className="label-mono text-muted-foreground">{label}</p><p className="mt-2 font-display text-2xl">{value}</p>{note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}</div>
);

const Mfa = ({ onDone }: { onDone: () => void }) => {
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);
  useEffect(() => {
    supabase.auth.mfa.listFactors().then(({ data, error }) => {
      if (error) return setMsg(error.message);
      const verified = data.totp.find(f => f.status === "verified");
      if (verified) setFactorId(verified.id);
      else setNeedsSetup(true);
    });
  }, []);
  const enroll = async () => {
    setNeedsSetup(false);
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `admin-${Date.now()}` });
    if (error) { setMsg(error.message); setNeedsSetup(true); return; }
    setFactorId(data.id);
    setQr(data.totp.qr_code);
  };
  const verify = async (e: React.FormEvent) => {
    e.preventDefault(); if (!factorId) return;
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: code.trim() });
    if (error) setMsg(error.message); else onDone();
  };
  return (
    <form onSubmit={verify} className="mt-6 max-w-sm space-y-4">
      <h2 className="font-display text-2xl">Verify reporting access</h2>
      {needsSetup ? <Button type="button" onClick={enroll}>Set up reporting authenticator</Button> : <>
      {qr ? <><p className="text-sm text-muted-foreground">Scan this code with an authenticator app (Google Authenticator, 1Password, Authy), then enter the 6-digit code.</p><img src={qr} alt="Authenticator setup code" className="h-48 w-48 bg-white" /></> : <p className="text-sm text-muted-foreground">Enter the 6-digit code from your authenticator app.</p>}
      <div className="space-y-2"><Label htmlFor="mfa">Code</Label><Input id="mfa" inputMode="numeric" required value={code} onChange={e => setCode(e.target.value)} /></div>
        <Button type="submit" disabled={!factorId} className="w-full">Verify</Button>
      </>}
      {msg && <p role="alert" className="text-sm text-destructive">{msg}</p>}
    </form>
  );
};

export function ReportAccess({ reports, account }: { reports: ReturnType<typeof useReporting>; account: string }) {
  const { access, refresh } = reports;
  const [email, setEmail] = useState(account);
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  if (access.state === "checking") return <p role="status">Checking reporting access…</p>;
  if (access.state === "error") return <div role="alert" className="space-y-3">
    <p>Reports could not be loaded. Check your connection and reporting access.</p>
    <Button variant="outline" onClick={refresh}>Retry reports</Button>
  </div>;
  if (access.state === "verify") return <Mfa onDone={refresh} />;
  if (access.state === "mismatch" || access.state === "denied") return <div className="space-y-3">
    <p>{access.state === "mismatch" ? "A different reporting account is signed in. Switch to the same email to combine records." : "This account does not have reporting access."}</p>
    <Button variant="outline" onClick={() => signOutReporting().catch(() => setMsg("Could not sign out of reports."))}>Sign out of reports</Button>
    {msg && <p role="alert">{msg}</p>}
  </div>;
  const auth = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const credentials = { email: account || email.trim(), password };
    setPassword("");
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword(credentials);
        if (error) setMsg(error.message);
      } else {
        const { error } = await supabase.auth.signUp({ ...credentials, options: { emailRedirectTo: `${window.location.origin}/admin` } });
        setMsg(error ? error.message : "Check your email to confirm your account, then sign in.");
      }
    } catch { setMsg("Could not connect to reports. Please try again."); }
    finally { setBusy(false); }
  };
  return <form onSubmit={auth} className="max-w-sm space-y-4">
    <h2 className="font-display text-2xl">{mode === "in" ? "Connect reports" : "Create reporting account"}</h2>
    <p className="text-sm text-muted-foreground">Use your reporting password and authenticator to load product, customer, download, finance and AI records.</p>
    <div className="space-y-2"><Label htmlFor="ae">Reporting email</Label><Input id="ae" type="email" autoComplete="username" required readOnly={!!account} value={account || email} onChange={e => setEmail(e.target.value)} /></div>
    <div className="space-y-2"><Label htmlFor="ap">Reporting password</Label><Input id="ap" type="password" autoComplete={mode === "in" ? "current-password" : "new-password"} required minLength={8} value={password} onChange={e => setPassword(e.target.value)} /></div>
    {msg && <p role="status" className="text-sm">{msg}</p>}
    <Button type="submit" disabled={busy} className="w-full">{mode === "in" ? "Sign in to reports" : "Create account"}</Button>
    <button type="button" className="text-sm underline" onClick={() => { setMode(mode === "in" ? "up" : "in"); setPassword(""); setMsg(""); }}>{mode === "in" ? "Create reporting account" : "Sign in to reports"}</button>
  </form>;
}

type ReportProps = {
  section: string;
  session: Session;
  data: ReportData;
  refresh: () => void;
};

function RegistryReports({ section, session, data, refresh }: ReportProps) {
  const { products, customers, memberships, events, fin, ai } = data;
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");
  const [from, setFrom] = useState(""); const [to, setTo] = useState("");
  const [search, setSearch] = useState("");
  const [downloadSearch, setDownloadSearch] = useState("");
  const [lifecycle, setLifecycle] = useState("all");
  const [selected, setSelected] = useState<Row | null>(null);

  const inRange = (d: string) => (!from || d >= from) && (!to || d.slice(0, 10) <= to);
  const ids = useMemo(() => scopeIds(products as Product[], filter), [products, filter]);
  const scopedEvents = events.filter(e => inRange(e.created_at));
  const scopedFin = fin.filter(e => inRange(e.accrual_date)) as FinEntry[];
  const dl = downloadStats(scopedEvents, ids);
  const fs = financialSummary(scopedFin, filter === "all" ? null : ids);
  const associations = [memberships, events, fin, ai];
  const userStats = overviewUsers(customers as { id: string; created_at: string; last_activity_at: string | null }[], associations as Parameters<typeof overviewUsers>[1], fin as Parameters<typeof overviewUsers>[2], ids, filter === "all", new Date(Date.now() - 30 * 864e5).toISOString());
  const newRegs = customers.filter(c => {
    const joined = customerJoinedAt(c as { id: string; created_at: string }, memberships as Membership[], ids, filter === "all");
    return joined && inRange(joined);
  }).length;
  const scopeLabel = filter === "all" ? "Artificial Vision" : filter === "software" ? "Software" : filter === "hardware" ? "Hardware" : products.find(p => p.id === filter)?.name ?? filter;

  const addEntry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const row = {
      product_id: (f.get("product") as string) || null, entry_type: f.get("type") as string, subcategory: (f.get("sub") as string) || null,
      amount: Number(f.get("amount")), accrual_date: f.get("date") as string, cash_date: (f.get("cash") as string) || null,
      provider: (f.get("provider") as string) || null, verified: f.get("verified") === "on", source: (f.get("source") as string) || "manual", created_by: session.user.id,
    };
    if (saving) return;
    setSaving(true);
    setMsg("");
    try {
      const { error } = await supabase.from("financial_entries").insert(row);
      if (error) { setMsg(error.message); return; }
      await supabase.from("admin_audit_log").insert({ actor: session.user.id, action: "financial_entry.create", detail: row });
      form.reset();
      refresh();
    } finally { setSaving(false); }
  };

  const productName = (id: string) => products.find(p => p.id === id)?.name ?? id;
  const customerEmail = useMemo(() => new Map(customers.map(c => [c.id, c.email])), [customers]);
  const downloads = scopedEvents.filter(e => ids.has(e.product_id) &&
    [customerEmail.get(e.customer_id), e.name_at_download, e.company_at_download, productName(e.product_id)]
      .join(" ").toLowerCase().includes(downloadSearch.trim().toLowerCase()));
  const inScopeFin = (e: Row) => filter === "all" || (e.product_id ? ids.has(e.product_id) : false);
  const scopedFinRows = fin.filter(e => inRange(e.accrual_date) && inScopeFin(e));
  const customerProducts = (customerId: string) => customerProductIds(customerId, [memberships, events, fin, ai] as { customer_id: string | null; product_id: string | null }[][], ids);
  const inScopeCustomer = (c: Row) =>
    filter === "all" || customerProducts(c.id).size > 0;
  const filteredCustomers = customers.filter(c => inScopeCustomer(c) && (lifecycle === "all" || customerLifecycle(c.id, memberships as Membership[], ids) === lifecycle) && [c.name, c.email, c.company].join(" ").toLowerCase().includes(search.toLowerCase()));
  const custRow = (c: Row): Row => {
    const ce = events.filter(e => e.customer_id === c.id && ids.has(e.product_id)), cf = fin.filter(e => e.customer_id === c.id && inScopeFin(e));
    const s = financialSummary(cf as FinEntry[], null);
    return { ...c, joined_at: customerJoinedAt(c as { id: string; created_at: string }, memberships as Membership[], ids, filter === "all"), lifecycle: customerLifecycle(c.id, memberships as Membership[], ids), company: c.company || "Not provided", products: [...customerProducts(c.id)].map(productName).join(", ") || "—", downloads: ce.length, payments: s.revenue, refunds: s.refunds, net: s.netRevenue, direct: s.direct, contribution: s.netRevenue - s.direct, hasFin: s.hasData };
  };

  const latestRecords = [
    ["New customer", customers[0]?.created_at],
    ["Download request", events[0]?.created_at],
    ["App membership", memberships[0]?.started_at],
    ["AI usage", ai[0]?.created_at],
  ] as const;
  const showDates = ["overview", "products", "downloads", "finance"].includes(section);
  const heading: Record<string, string> = {
    overview: "Product reports", products: "Product performance", customers: "Customers",
    downloads: "Downloads", finance: "Reporting ledger", ai: "Usage by date and customer",
  };
  if (!heading[section]) return null;
  return (
    <section className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-2xl tracking-tight">{heading[section]}</h2>
        <div className="flex max-w-full flex-wrap items-end gap-3">
          <div className="space-y-1 grid max-w-full"><Label htmlFor="report-products">Products</Label>
                <select id="report-products" className="min-w-0 rounded-md h-10 border border-input bg-background px-3 text-sm" value={filter} onChange={e => { setFilter(e.target.value); setSelected(null); }}>
                  <option value="all">All Artificial Vision</option><option value="software">Software only</option><option value="hardware">Hardware only</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.parent_product_id ? `— ${p.name}` : p.name}</option>)}
                </select></div>
          {showDates && <>
            <div className="space-y-1"><Label htmlFor="report-from">From</Label><Input id="report-from" type="date" value={from} onChange={e => setFrom(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="report-to">To</Label><Input id="report-to" type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
          </>}
        </div>
      </div>
      {section === "overview" && <div className="mt-6">
        <div className="mb-5 rounded-lg border p-4">
          <h3 className="text-sm font-medium">Latest records across all products</h3>
          <dl className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {latestRecords.map(([label, date]) => <div key={label}>
              <dt className="label-mono text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-sm">{date ? <time dateTime={date}>{new Date(date).toLocaleString(undefined, {dateStyle:"medium",timeStyle:"short"})}</time> : "None recorded"}</dd>
            </div>)}
          </dl>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">{fs.hasData ? (fs.allVerified ? "All ledger records verified." : "Some ledger records are unverified.") : "No ledger records in this range."} Financial totals use the reporting ledger only. They exclude live orders and platform entries.</p>
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          <Stat label={`${scopeLabel} unique users`} value={userStats.unique} /><Stat label={`${scopeLabel} paying users`} value={userStats.paying} /><Stat label={`${scopeLabel} free users`} value={userStats.free} /><Stat label={`${scopeLabel} active (30 days)`} value={userStats.active} />
          <Stat label="New registrations" value={newRegs} note="in scope and date range" /><Stat label="Downloads" value={dl.downloads} /><Stat label="Unique downloaders" value={dl.uniqueDownloaders} /><Stat label="Subscriptions" value="Unknown" note="not connected" />
          <Stat label="Monthly recurring revenue" value="Unknown" note="outside this ledger" /><Stat label="Total revenue" value={money(fs.netRevenue, fs.hasData)} /><Stat label="Direct costs" value={money(fs.direct, fs.hasData)} /><Stat label="Gross profit" value={money(fs.gross, fs.hasData)} />
          <Stat label="Gross margin" value={pct(fs.grossMargin)} /><Stat label="Operating expenses" value={money(fs.opex, fs.hasData)} /><Stat label="Operating profit" value={money(fs.operating, fs.hasData)} /><Stat label="Net profit" value="Unknown" note="needs complete accounting" />
          <Stat label="Development investment" value={money(fs.dev, fs.hasData)} /><Stat label="Cumulative cash flow" value={money(fs.cumulativeCash, fs.hasData)} /><Stat label="ROI" value={pct(fs.roi)} /><Stat label="Break-even" value={fs.breakEven === null ? "Unknown" : fs.breakEven ? "Reached" : "Not yet"} />
        </div>
      </div>}

      {section === "products" && <div className="mt-6 border border-border">
        <Table><TableHeader><TableRow><TableHead>Product</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Pricing</TableHead><TableHead>Downloads</TableHead><TableHead>Revenue</TableHead><TableHead>Direct costs</TableHead><TableHead>Operating profit</TableHead><TableHead>ROI</TableHead></TableRow></TableHeader>
          <TableBody>{products.filter(p => ids.has(p.id)).map(p => { const s = scopeIds(products as Product[], p.id); const d = downloadStats(scopedEvents, s); const f = financialSummary(scopedFin, s); return (
            <TableRow key={p.id}><TableCell>{p.parent_product_id ? `↳ ${p.name}` : p.name}</TableCell><TableCell>{p.classification}</TableCell><TableCell>{p.release_status}</TableCell><TableCell>{p.pricing_model}</TableCell><TableCell>{p.download_available || d.downloads ? d.downloads : "N/A"}</TableCell><TableCell>{money(f.netRevenue, f.hasData)}</TableCell><TableCell>{money(f.direct, f.hasData)}</TableCell><TableCell>{money(f.operating, f.hasData)}</TableCell><TableCell>{pct(f.roi)}</TableCell></TableRow>); })}</TableBody></Table>
      </div>}

      {section === "customers" && <div className="mt-6">
        <div className="mb-4 flex flex-wrap gap-2"><select aria-label="Customer status" className="h-10 border border-input bg-background px-3 text-sm" value={lifecycle} onChange={e => setLifecycle(e.target.value)}><option value="all">All statuses</option><option value="active">Active</option><option value="archived">Deleted / archived</option><option value="unknown">Unknown status</option></select><Input placeholder="Search name, email or company" value={search} onChange={e => setSearch(e.target.value)} className="max-w-sm" /><Button variant="outline" onClick={() => exportCsv("av-customers", filteredCustomers.map(custRow).map(({ hasFin, ...r }) => r))}>Export CSV</Button></div>
        <div className="border border-border"><Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Company</TableHead><TableHead>Products</TableHead><TableHead>Date joined</TableHead><TableHead>Status</TableHead><TableHead>Subscription</TableHead><TableHead>Payments</TableHead><TableHead>Refunds</TableHead><TableHead>Net revenue</TableHead><TableHead>Contribution</TableHead><TableHead>Last activity</TableHead></TableRow></TableHeader>
          <TableBody>{filteredCustomers.length === 0 ? <TableRow><TableCell colSpan={12} className="text-muted-foreground">No matching customers.</TableCell></TableRow> : filteredCustomers.map(custRow).map(c => (
            <Fragment key={c.id}>
            <TableRow className="cursor-pointer" data-state={selected?.id === c.id ? "selected" : undefined} onClick={() => setSelected(selected?.id === c.id ? null : c)}><TableCell><Button variant="link" className="h-auto whitespace-normal p-0 text-left" aria-expanded={selected?.id === c.id} aria-controls={`customer-${c.id}-details`}>{c.name || c.email}</Button></TableCell><TableCell>{c.email}</TableCell><TableCell>{c.company}</TableCell><TableCell>{c.products}</TableCell><TableCell>{c.joined_at ? new Date(c.joined_at).toLocaleDateString() : "Unknown"}</TableCell><TableCell>{c.lifecycle === "archived" ? "Deleted / archived" : c.lifecycle === "active" ? "Active" : "Unknown"}</TableCell><TableCell>Unknown</TableCell><TableCell>{money(c.payments, c.hasFin)}</TableCell><TableCell>{money(c.refunds, c.hasFin)}</TableCell><TableCell>{money(c.net, c.hasFin)}</TableCell><TableCell>{money(c.contribution, c.hasFin)}</TableCell><TableCell>{c.last_activity_at ? new Date(c.last_activity_at).toLocaleDateString() : "—"}</TableCell></TableRow>
        {selected?.id === c.id && <TableRow><TableCell colSpan={12} className="bg-muted/30 p-0"><div id={`customer-${c.id}-details`} className="p-6"><div className="flex justify-between"><h2 className="font-display text-2xl">{selected.name}</h2><Button variant="ghost" onClick={() => setSelected(null)}>Close</Button></div>
          <p className="text-sm text-muted-foreground">{selected.email} · {selected.company} · since {new Date(selected.created_at).toLocaleDateString()} · email {selected.email_verified ? "verified" : "not verified"}</p>
          <p className="mt-2 text-sm">Products: {selected.products}</p>
          <h3 className="mt-5 label-mono">Downloads</h3><ul className="mt-2 text-sm">{events.filter(e => e.customer_id === selected.id).map(e => <li key={e.id}>{productName(e.product_id)} — {new Date(e.created_at).toLocaleString()}</li>)}</ul>
          <h3 className="mt-5 label-mono">Financial records</h3><ul className="mt-2 text-sm">{fin.filter(e => e.customer_id === selected.id).map(e => <li key={e.id}>{e.accrual_date} {e.entry_type} {money(Number(e.amount))} {e.verified ? "" : "(unverified)"}</li>)}{!fin.some(e => e.customer_id === selected.id) && <li className="text-muted-foreground">None recorded</li>}</ul></div></TableCell></TableRow>}
            </Fragment>))}</TableBody></Table></div>

      </div>}

      {section === "downloads" && <div className="mt-6">
        <p className="mb-4 text-sm text-muted-foreground">Each saved request counts once. Repeat requests use the same customer email. A request does not confirm the file finished downloading.</p>
        <div className="mb-4 grid gap-px border border-border bg-border sm:grid-cols-3"><Stat label="Downloads" value={dl.downloads} /><Stat label="Unique downloaders" value={dl.uniqueDownloaders} /><Stat label="Repeat downloads" value={dl.repeatDownloads} /></div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Input className="max-w-sm" type="search" placeholder="Search email, name, company or tool" aria-label="Search downloads" value={downloadSearch} onChange={e => setDownloadSearch(e.target.value)} />
          <span className="text-sm text-muted-foreground">{downloads.length} of {dl.downloads} requests</span>
          <Button variant="outline" disabled={!downloads.length} onClick={() => exportCsv("av-downloads", downloads.map((e: Row) => ({ date: e.created_at, product: productName(e.product_id), name: e.name_at_download, company: e.company_at_download, email: customerEmail.get(e.customer_id), version: e.version ?? "Unknown", status: e.status, source: e.source })))}>Export CSV</Button>
        </div>
        <div className="border border-border"><Table><TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Product</TableHead><TableHead>Name</TableHead><TableHead>Company</TableHead><TableHead>Email</TableHead><TableHead>Version</TableHead><TableHead>Status</TableHead><TableHead>Source</TableHead></TableRow></TableHeader>
          <TableBody>{!downloads.length && <TableRow><TableCell colSpan={8}>No matching download requests.</TableCell></TableRow>}{downloads.map((e: Row) => <TableRow key={e.id}><TableCell>{new Date(e.created_at).toLocaleString()}</TableCell><TableCell>{productName(e.product_id)}</TableCell><TableCell>{e.name_at_download}</TableCell><TableCell>{e.company_at_download}</TableCell><TableCell>{customerEmail.get(e.customer_id)}</TableCell><TableCell>{e.version ?? "Unknown"}</TableCell><TableCell>{e.status}</TableCell><TableCell>{e.source ?? "—"}</TableCell></TableRow>)}</TableBody></Table></div>
      </div>}

      {section === "finance" && <div className="mt-6 space-y-6">
        <p className="text-sm text-muted-foreground">Signed in as {session.user.email}. This ledger feeds the overview and product reports. Platform entries and payments are separate. Record each transaction only once.</p>
        <form onSubmit={addEntry} className="grid grid-cols-1 gap-3 border border-border p-5 sm:grid-cols-3 lg:grid-cols-5">
          <select name="type" aria-label="Ledger entry type" required className="min-w-0 h-10 border border-input bg-background px-3 text-sm"><option value="revenue">Revenue</option><option value="refund">Refund</option><option value="direct_cost">Direct cost</option><option value="hardware_cost">Hardware cost</option><option value="operating_expense">Operating expense</option><option value="development_investment">Development investment</option></select>
          <select name="sub" aria-label="Ledger category" className="min-w-0 h-10 border border-input bg-background px-3 text-sm"><option value="">Category…</option>{["AI app-builder development credits","Other coding-assistant credits","AI development inference","Testing AI","Third-party development","Human engineering","AI provider","Hosting","Storage","Software subscriptions","BOM/components","Prototype","Manufacturing","Assembly","Shipping/fulfillment","Inventory","Warranty/returns","Shared overhead"].map(s => <option key={s}>{s}</option>)}</select>
          <select name="product" aria-label="Ledger product" className="min-w-0 h-10 border border-input bg-background px-3 text-sm"><option value="">Company-wide</option>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <Input name="amount" type="number" step="0.01" required placeholder="Amount (USD)" />
          <Input name="date" type="date" required title="Accrual date" />
          <Input name="cash" type="date" title="Cash date" />
          <Input name="provider" placeholder="Provider / vendor" />
          <Input name="source" placeholder="Source (invoice #, export)" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="verified" /> Verified record</label>
          <Button type="submit" disabled={saving}>Add entry</Button>
        </form>
        {msg && <p className="text-sm text-destructive">{msg}</p>}
        <Button variant="outline" onClick={() => exportCsv("av-financial-entries", scopedFinRows)}>Export CSV</Button>
        <div className="border border-border"><Table><TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Type</TableHead><TableHead>Category</TableHead><TableHead>Product</TableHead><TableHead>Amount</TableHead><TableHead>Verified</TableHead></TableRow></TableHeader>
          <TableBody>{scopedFinRows.length === 0 ? <TableRow><TableCell colSpan={6} className="text-muted-foreground">No financial records in this scope.</TableCell></TableRow> : scopedFinRows.map(e => <TableRow key={e.id}><TableCell>{e.accrual_date}</TableCell><TableCell>{e.entry_type}</TableCell><TableCell>{e.subcategory}</TableCell><TableCell>{e.product_id ? productName(e.product_id) : "Company-wide"}</TableCell><TableCell>{money(Number(e.amount))}</TableCell><TableCell>{e.verified ? "Verified" : "Unverified"}</TableCell></TableRow>)}</TableBody></Table></div>
      </div>}

      {section === "ai" && <div className="mt-6">
        <Suspense fallback={<p>Loading usage chart…</p>}><AiUsagePanel key={filter} scopeLabel={scopeLabel} rows={ai.filter(r => ids.has(r.product_id)) as DatedAiRow[]} customers={customers as { id: string; name: string | null; email: string }[]} productName={productName} /></Suspense>
      </div>}
    </section>
  );
}

export default memo(RegistryReports);
