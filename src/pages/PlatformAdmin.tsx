import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RegistryReports, { ReportAccess } from "./Admin";
import { signOutReporting, useReporting } from "@/components/admin/useReporting";

const backend = "https://jyovuzkyuthyslprumpl.supabase.co";
const primary = "rounded-md bg-neutral-950 px-4 py-2 text-white text-sm font-medium hover:bg-neutral-700 disabled:opacity-50";
const secondary = "rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-100 disabled:opacity-50";
const field = "rounded-md border border-neutral-300 px-3 py-2 min-w-0 text-sm bg-white";
const panel = "bg-white border border-neutral-200 rounded-xl p-5 md:p-7 space-y-4";
const money = (v:number)=>v.toLocaleString("en-US",{style:"currency",currency:"USD"});
type Company={id:string;name:string;status:string;members:number;projects:number;storage:number;allowance:number;used:number;held:number;allocated:number;at_cost:boolean;carry:number};
type Dashboard={
  founder:boolean; products:{id:string;label:string}[]; staff?:{email:string;scope:string}[];
  entries?:{product:string;category:string;amount_minor:number;details:string;created_at:string}[];
  history?:{scope:string;operation:string;created_at:string;note:string}[];
  synthesis?:{live:boolean;tested:boolean;approved:number;stale:number;companies:Company[];
    payments?:{name:string;created_at:string;status:string;expected_amount_minor:number;units_granted:number;units_reversed:number}[];
    usage?:{model:string;task:string;calls:number;priced:number;cost:number}[]};
};
type Review =
  | {action:"checkout"; enable:boolean}
  | {action:"credit"; org:string; units:number; note:string; key:string};

type Stage="loading"|"login"|"enroll"|"verify"|"claim"|"denied"|"dashboard"|"unavailable";

function Grid({labels,rows}:{labels:string[];rows:ReactNode[][]}){
  if(!rows.length) return <p className="text-sm text-neutral-500">No records yet.</p>;
  return <div className="overflow-x-auto"><table className="w-full text-sm text-left whitespace-nowrap">
    <thead className="text-neutral-500"><tr>{labels.map(t=><th className="font-medium pb-3 pr-6" key={t}>{t}</th>)}</tr></thead>
    <tbody>{rows.map((row,i)=><tr key={i} className="border-t">{row.map((value,j)=><td key={j} className="py-3 pr-6 max-w-sm truncate">{value}</td>)}</tr>)}</tbody>
  </table></div>;
}

let clientPromise:Promise<SupabaseClient>|undefined;
async function connect(){
  const response=await fetch("https://synthesis.artificialviz.com/api/public/admin-config",{credentials:"omit",cache:"no-store"});
  if(!response.ok) throw Error("Administration is unavailable. Please reload shortly.");
  const {key}=await response.json();
  return createClient(backend,key,{auth:{storage:window.sessionStorage,storageKey:"av.central.v1",detectSessionInUrl:false}});
}

const reportSections = ["overview", "products", "customers", "downloads", "finance", "ai"];

function LiveOverview({ synthesis, openBilling }: { synthesis: NonNullable<Dashboard["synthesis"]>; openBilling: () => void }) {
  const companies = synthesis.companies ?? [];
  const figures = [
    ["Organizations", companies.length],
    ["Projects", companies.reduce((n, c) => n + c.projects, 0)],
    ["Credits used", companies.reduce((n, c) => n + c.used, 0)],
    ["Credits held", companies.reduce((n, c) => n + c.held, 0)],
  ] as const;
  return <section className={panel}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display text-2xl tracking-tight">AV Synthesis</h2>
        <span className="rounded-md border px-2 py-1 text-xs">{synthesis.live ? "Live checkout enabled" : "Live checkout disabled"}</span>
      </div>
      <button className={secondary} type="button" onClick={openBilling}>Manage billing &amp; credits</button>
    </div>
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {figures.map(([label, count]) => <div key={label}>
        <dt className="label-mono text-neutral-600">{label}</dt>
        <dd className="mt-1 font-display text-3xl tabular-nums">{count.toLocaleString()}</dd>
      </div>)}
    </dl>
    {synthesis.stale > 0 && <p className="border-l-2 border-gold pl-3 text-sm">{synthesis.stale} credits have been on hold for over an hour. Review them under Billing &amp; credits.</p>}
  </section>;
}

function check(error:{message:string}|null){ if(error) throw Error(error.message); }

export default function PlatformAdmin(){
  const [db,setDb]=useState<SupabaseClient>();
  const [who,setWho]=useState("");
  const [stage,setStage]=useState<Stage>("loading");
  const [dash,setDash]=useState<Dashboard>();
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [factor,setFactor]=useState("");
  const [qr,setQr]=useState("");
  const [company,setCompany]=useState("");
  const [signup,setSignup]=useState(false);
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [code,setCode]=useState("");
  const [reason,setReason]=useState("");
  const [review,setReview]=useState<Review>();
  const [request,setRequest]=useState(()=>crypto.randomUUID());
  const syn=dash?.synthesis;
  const chosen=syn?.companies?.find(c=>c.id===company);
  const [tab, setTab] = useState("overview");
  const [connection, setConnection] = useState<"platform" | "reports" | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  // The founder and the registry administrator can use different accounts.
  // Both services still verify their own role and MFA before any data is shown.
  const reportAccount = dash?.founder ? "" : who;
  const reports = useReporting(reportAccount, !signingOut && (stage === "login" || stage === "unavailable" || stage === "dashboard"));
  const ready = reports.access.state === "ready";
  const workspace = !!dash || ready;
  const showReports = !!dash?.founder || ready || !dash;
  const customerLabel = reports.access.state === "ready" ? `Customers (${reports.access.data.customers.length})` : "Customers";
  const sections = [
    ["overview", "Overview"],
    ["products", "Products"],
    ...(showReports ? [["customers", customerLabel], ["downloads", "Downloads"]] : []),
    ["finance", "Finance"],
    ...(showReports || syn ? [["ai", "AI usage"]] : []),
    ...(syn ? [["billing", "Billing & credits"]] : []),
    ...(dash?.founder ? [["staff", "Staff access"]] : []),
    ...(dash ? [["activity", "Activity"]] : []),
  ];
  const section = sections.some(([id]) => id === tab) ? tab : "overview";
  function selectTab(value: string) {
    setReview(undefined);
    setMessage("");
    setTab(value);
  }
  async function run(action:()=>Promise<void>){
    setBusy(true);setMessage("");
    try {await action();} catch(e){setMessage(e instanceof Error ? e.message : "Request failed. Refresh before trying again.");}
    finally{setBusy(false);}
  }
  function clear(){setReview(undefined);setWho("");setStage("login");setDash(undefined);setQr("");setFactor("");setCode("");setPassword("");setReason("");setCompany("");}
  async function refresh(client:SupabaseClient){
    setReview(undefined);
    const u=await client.auth.getUser();
    if(!u.data.user){clear();return;}
    const account=u.data.user.email??"";
    setWho(account);
    const level=await client.auth.mfa.getAuthenticatorAssuranceLevel();
    check(level.error);
    if(level.data?.currentLevel!=="aal2"){
      setDash(undefined);
      const factors=await client.auth.mfa.listFactors();check(factors.error);
      const id=factors.data?.totp[0]?.id;
      setFactor(id??"");setStage(id?"verify":"enroll");return;
    }
    const {data,error}=await client.rpc("av_admin_overview");
    if(error){
      setDash(undefined);
      setStage(error.code==="42501" && account.toLowerCase()==="admin@artificialviz.com"?"claim":"denied");
      if(error.code!=="42501") throw Error("Could not load the administration database.");
      return;
    }
    setDash(data as Dashboard);setStage("dashboard");
  }
  useEffect(()=>{
    document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex, nofollow");
    let active=true;
    document.title="Administration | Artificial Vision";
    void run(async()=>{
      const client=await (clientPromise??=connect()).catch(error => {
        clientPromise = undefined;
        if (active) setStage("unavailable");
        throw error;
      });
      if(active){setDb(client);await refresh(client);}
    });
    const idle = () => {
      if (document.hidden) {
        setReview(undefined); setDash(undefined); setStage("loading"); setQr(""); setCode("");
      } else if (active && clientPromise) {
        void run(async () => refresh(await clientPromise!));
      } else if (active) setStage("unavailable");
    };
    document.addEventListener("visibilitychange",idle);
    return ()=>{active=false;document.removeEventListener("visibilitychange",idle);};
  },[]);
  async function mutate(fn:string,args:Record<string,unknown>,success:string){
    setReview(undefined);
    const result=await db!.rpc(fn,args);
    if(result.error?.code==="42501")await refresh(db!);
    check(result.error);
    setReason("");setRequest(crypto.randomUUID());await refresh(db!);setMessage(success);
  }
  const staffOptions=dash?.products.map(p=><option key={p.id} value={p.id}>{p.label}</option>);
  const title="font-display text-2xl tracking-tight";
  async function signOut() {
    setSigningOut(true);
    const tasks: Promise<void>[] = [];
    if (db && who) tasks.push(db.auth.signOut({ scope: "local" }).then(({ error }) => check(error)));
    if (reports.session) tasks.push(signOutReporting());
    const results = await Promise.allSettled(tasks);
    clear();
    if (!db) setStage("unavailable");
    setTab("overview");
    setConnection(null);
    setEmail("");
    setSigningOut(false);
    if (results.some(result => result.status === "rejected")) throw Error("Sign-out was incomplete. Refresh and try again.");
  }
  function selectCompany(id: string) {
    setReview(undefined);
    setCompany(id);
    setRequest(crypto.randomUUID());
    setReason("");
  }
  const platformAccess = <>
      {stage==="loading"&&<p>{message?"Reload this page to reconnect.":"Checking your session…"}</p>}
      {stage==="login"&&<form className={panel+" grid"} onSubmit={e=>{e.preventDefault();void run(async()=>{
        const credentials={email:email.trim(),password};setPassword("");
        if(signup){
          const response=await db!.auth.signUp(credentials);check(response.error);
          if(!response.data.session){setMessage("Check your inbox to confirm your account, then return here to sign in.");setSignup(false);return;}
        }else{const result=await db!.auth.signInWithPassword(credentials);check(result.error);}
        await refresh(db!);
      });}}>
        <h2 className={title}>{signup?"Create an account":"Sign in to manage products"}</h2>
        <p className="text-sm text-neutral-600">Use your AV Synthesis account. Administration requires a verified email, an authenticator and an assigned role.</p>
        <label className="grid gap-2 text-sm">Email<input className={field} required autoComplete="username" type="email" value={email} onChange={e=>setEmail(e.target.value)}/></label>
        <label className="grid gap-2 text-sm">Password<input className={field} required type="password" autoComplete={signup?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)}/></label>
        <button className={primary}>{signup?"Create account":"Continue"}</button>
        <button type="button" className="text-sm underline" onClick={()=>{setPassword("");setSignup(!signup);}}>{signup?"Use existing account":"Create an account"}</button>
      </form>}
      {stage==="enroll"&&<div className={panel}><h2 className={title}>Secure your account</h2>
        <p>Set up an authenticator for your AV account. You’ll need it for admin access.</p>
        <button className={primary} onClick={()=>void run(async()=>{
          const r=await db!.auth.mfa.enroll({factorType:"totp",issuer:"Artificial Vision",friendlyName:"AV Admin "+Date.now()});check(r.error);
          if(r.data){setFactor(r.data.id);setQr(r.data.totp.qr_code);setStage("verify");}
        })}>Set up authenticator</button></div>}
      {stage==="verify"&&<form className={panel+" grid"} onSubmit={e=>{e.preventDefault();void run(async()=>{
        const result=await db!.auth.mfa.challengeAndVerify({factorId:factor,code});setCode("");check(result.error);setQr("");await refresh(db!);
      });}}><h2 className={title}>Verify your sign-in</h2>
        {qr&&<><p>Scan this code in your authenticator app.</p><img className="w-48 mx-auto" src={qr} alt="Authenticator enrollment QR code"/></>}
        <label className="grid gap-2 text-sm">Six-digit authenticator code<input required className={field} inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value)}/></label>
        <button className={primary}>Verify</button></form>}
      {stage==="claim"&&<section className={panel}><h2 className={title}>Founder setup</h2><p>Link this verified account to the permanent founder role. Only the founder can delegate access and approve pricing.</p>
        <button className={primary} onClick={()=>void run(()=>mutate("av_claim_founder",{},"Founder access activated."))}>Claim founder access</button></section>}
      {stage==="denied"&&<p>This account has no assigned access. Ask the founder to add your verified email, then refresh.</p>}
    {stage==="unavailable" && <p>Product management is unavailable. Reload to reconnect.</p>}
  </>;
  const reportsLogin = <section className={panel}><ReportAccess account={reportAccount} reports={reports} /></section>;
  const reportingEmail = reports.session?.user.email;
  const identity = who || (stage !== "loading" && reportingEmail);
  const separateAccounts = !!who && !!reportingEmail && reportingEmail.toLowerCase() !== who.toLowerCase();
  const reportingLogin = connection === "reports" || stage === "unavailable" || (!connection && reports.access.state === "verify");
  return <main className="min-h-screen bg-neutral-50 text-neutral-950">
    <header className="border-b bg-white"><div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center gap-4 flex-wrap">
      <a href="/" className="font-display font-semibold tracking-tight text-xl">Artificial Vision <span className="text-gold mx-2">/</span> Admin</a>
      {identity && <div className="flex items-center gap-3 text-xs flex-wrap">
        {separateAccounts && dash?.founder ? <div className="grid gap-1">
          <span><span className="text-neutral-500">Management · </span>{who}</span>
          <span><span className="text-neutral-500">Reports · </span>{reportingEmail}</span>
        </div> : identity}
        <button className={secondary} disabled={busy} onClick={() => void run(async () => {
          reports.refresh();
          if (db) await refresh(db);
        })}>Refresh</button>
        <button className={secondary} disabled={busy} onClick={() => void run(signOut)}>{separateAccounts ? "Sign out of both accounts" : "Sign out"}</button>
      </div>}
    </div></header>
    <div className={(workspace?"max-w-7xl":"max-w-lg")+" mx-auto px-4 sm:px-5 py-8 space-y-6"}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-mono text-neutral-600">{dash ? dash.founder ? "Founder" : "Product management" : ready ? "Reporting" : "Private workspace"}</p>
          <h1 className="font-display text-4xl mt-2">{workspace ? "Dashboard" : "Administration"}</h1>
        </div>
        {ready && !dash && stage === "login" && <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-neutral-600">Sign in for billing, credits, staff access and activity.</p>
          <button type="button" className={secondary}
          onClick={() => setConnection(connection === "platform" ? null : "platform")}>
          {connection === "platform" ? "Close sign-in" : "Connect product management"}
          </button>
        </div>}
      </div>
      {message&&<div className="sticky top-2 z-10 p-4 bg-amber-50 border border-amber-300 rounded-lg text-sm" role="status">{message}</div>}
      <fieldset className="space-y-6 min-w-0 disabled:opacity-75" disabled={busy}>
      {!workspace && <>
        {reportingLogin && (stage === "login" || stage === "unavailable") ? reportsLogin : platformAccess}
        {stage === "login" && <button type="button" className="text-sm underline" onClick={() => {
          setPassword(""); setMessage(""); setConnection(reportingLogin ? "platform" : "reports");
        }}>{reportingLogin ? "Use product management sign-in" : "Use reporting sign-in"}</button>}
      </>}
      {workspace && <>
        {!dash && connection === "platform" && <div className="max-w-lg">{platformAccess}</div>}
        <Tabs value={section} onValueChange={selectTab} className="min-w-0">
          <TabsList aria-label="Administration" className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl border bg-white p-2">
            {sections.map(([id, label]) => <TabsTrigger key={id} value={id}
              className="rounded-lg px-3 py-2 text-neutral-600 data-[state=active]:bg-neutral-950 data-[state=active]:text-white">{label}</TabsTrigger>)}
          </TabsList>
          <TabsContent value={section} className="mt-5 space-y-5 min-w-0">
            {section === "overview" && syn && <LiveOverview synthesis={syn} openBilling={() => selectTab("billing")} />}
            {section === "customers" && syn && <section className={panel}>
              <h2 className={title}>AV Synthesis organizations</h2>
              <Grid labels={["Organization", "People", "Projects", "Rate", "Billing"]}
                rows={syn.companies?.map(c => [c.name, c.members, c.projects, c.at_cost ? "At cost" : "Standard",
                  <button className="underline underline-offset-4" type="button" aria-label={`Manage billing for ${c.name}`}
                    onClick={() => { selectCompany(c.id); selectTab("billing"); }}>Manage billing</button>
                ]) ?? []} />
            </section>}
            {dash && (section === "products" || (section === "overview" && !syn)) && <section className={panel}>
              <h2 className={title}>Managed products</h2>
              <div className="flex gap-2 flex-wrap">{dash.products.map(p=><span key={p.id} className="rounded-full border bg-white px-3 py-1 text-xs">{p.label}</span>)}</div>
            </section>}
            {section==="staff" && dash?.founder && <section className={panel}>
              <h2 className={title}>Staff access</h2>
              <p className="text-sm">Choose a specific product or all products. Revoking one grant preserves the others. Customer accounts don’t receive admin privileges automatically.</p>
              <Grid labels={["Account","Scope"]} rows={dash.staff?.map(r=>[r.email,r.scope])??[]}/>
              <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);
                void run(()=>mutate("av_set_staff",{_email:f.get("email"),_scope:f.get("scope"),_enabled:f.get("access")==="grant",_reason:f.get("reason")},"Staff access updated."));}}>
                <input required className={field} name="email" type="email" placeholder="Verified email" aria-label="Verified email"/>
                <select required className={field} name="scope" aria-label="Scope" defaultValue=""><option value="" disabled>Choose scope</option>{staffOptions}<option value="global">Global · all products</option></select>
                <select className={field} name="access" aria-label="Change access"><option value="grant">Grant</option><option value="revoke">Revoke</option></select>
                <input className={field} name="reason" placeholder="Reason for change" aria-label="Access reason" required minLength={5} maxLength={240}/>
                <button className={primary}>Apply access</button>
              </form>
            </section>}
            {section==="billing" && syn && dash &&
              <section className={panel}>
                <div className="flex flex-wrap justify-between items-center gap-3"><h2 className={title}>AV Synthesis</h2><span className="text-xs rounded-md border px-3 py-2">{syn.live?"Live checkout enabled":"Live checkout disabled"}</span></div>
                <p className="text-sm">Prepaid credits · $0.75 each · 30 for $22.50, 300 for $225, 1,500 for $1,125. {syn.approved===3?"Catalog approved.":"Catalog pending approval."}</p>
                {dash.founder&&syn.approved===0&&<button className={secondary} onClick={()=>void run(()=>mutate("av_approve_catalog",{},"Prices approved. Checkout has a separate activation switch."))}>Approve these three prices</button>}
                {dash.founder&&<div className="text-sm flex items-center flex-wrap gap-3">
                  <span>{syn.tested?"Sandbox payment received.":"Waiting for a verified 30-credit sandbox payment."}</span>
                  {review?.action!=="checkout" && <button type="button" className={secondary}
                    disabled={!syn.live && (!syn.tested || syn.approved!==3)}
                    onClick={()=>setReview({action:"checkout",enable:!syn.live})}>
                    {syn.live?"Pause checkout":"Enable live checkout"}
                  </button>}
                </div>}
                {dash.founder && review?.action==="checkout" && review.enable!==syn.live &&
                  <section aria-label="Review checkout change" className="space-y-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm"
                    onKeyDown={e=>{if(e.key==="Escape")setReview(undefined);}}>
                    <h3 className="font-semibold">{review.enable?"Open paid checkout?":"Pause paid checkout?"}</h3>
                    <p>{review.enable
                      ?"Organization owners and admins will be able to buy prepaid credits through Stripe. No payment is collected when you activate checkout. Verify the live credentials, webhook and customer terms before launch."
                      :"New purchases will stop. Stripe may need to retry pending payment notifications. Existing project credits stay available."}</p>
                    <div className="flex flex-wrap gap-2">
                      <button className={secondary} type="button" onClick={()=>setReview(undefined)}>Cancel</button>
                      <button className={primary} type="button" disabled={busy || (review.enable && (!syn.tested || syn.approved!==3))}
                        onClick={()=>void run(()=>mutate("av_set_checkout",{_enabled:review.enable},
                          review.enable?"Live checkout enabled.":"Live checkout paused."))}>
                        {review.enable?"Confirm live checkout":"Confirm pause"}
                      </button>
                    </div>
                  </section>}
                {syn.stale>0&&<p className="rounded-md bg-amber-50 p-3 text-sm">{syn.stale} credits have been on hold for over an hour. Reconcile them against completed work before releasing them.</p>}
                <Grid labels={["Organization","Entitlement","People","Projects","Storage","Used","Held","Allocated left","Unallocated","Rate"]} rows={syn.companies?.map(c=>[c.name,c.status,c.members,c.projects,(c.storage/1e6).toFixed(2)+" MB",c.used,c.held,c.allocated,c.status==="active"?c.allowance-c.used-c.held-c.allocated:"—",c.at_cost?"At cost":"Standard"])??[]}/>
                <h3 className="font-medium pt-4">Manage company billing</h3>
                <p className="text-sm text-neutral-600">At cost uses provider token rates for successful requests, capped at the standard charge per step. Unused fractions stay with the organization. The rate applies to future work in all its projects.</p>
                <select className={field+" max-w-full"} value={company} aria-label="Organization" onChange={e=>selectCompany(e.target.value)}>
                  <option value="">Choose organization</option>{syn.companies?.map(c=><option key={c.id} value={c.id}>{c.name} · {c.id.slice(0,8)}</option>)}
                </select>
                {chosen&&<div key={chosen.id} className="space-y-3">
                  <p className="text-sm">{chosen.name} · {chosen.at_cost?"At cost":"Standard"} · Remaining cost credit ${chosen.carry.toFixed(6)}</p>
                  <input className={field+" w-full"} placeholder="Reason for change" aria-label="Billing change reason" value={reason} onChange={e=>{setReview(undefined);setReason(e.target.value);}} maxLength={240}/>
                  <button className={secondary} disabled={reason.trim().length<5} onClick={()=>void run(()=>mutate("av_set_company_rate",{_org:chosen.id,_at_cost:!chosen.at_cost,_reason:reason},"Company rate saved."))}>{chosen.at_cost?"Restore standard rate":"Switch to provider cost"}</button>
                  {dash.founder && (review?.action==="credit" && review.org===chosen.id && review.note===reason && review.key===request
                    ? <section aria-label="Review credit grant" className="space-y-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm"
                        onKeyDown={e=>{if(e.key==="Escape")setReview(undefined);}}>
                        <h3 className="font-semibold">Grant {review.units.toLocaleString("en-US")} complimentary credits to {chosen.name}?</h3>
                        <p>{review.note}</p>
                        <div className="flex flex-wrap gap-2">
                          <button className={secondary} type="button" onClick={()=>setReview(undefined)}>Cancel</button>
                          <button className={primary} type="button" disabled={busy} onClick={()=>void run(()=>mutate("operator_adjust_entitlement",
                            {_org:review.org,_kind:"credit",_units:review.units,_reason:review.note,_key:review.key},"Credit grant recorded."))}>Confirm credit grant</button>
                        </div>
                      </section>
                    : <form className="flex flex-wrap gap-2" onSubmit={e=>{
                        e.preventDefault();
                        const units=Number(new FormData(e.currentTarget).get("units"));
                        if(reason.trim().length>=5 && Number.isInteger(units) && units>=1 && units<=100000)
                          setReview({action:"credit",org:chosen.id,units,note:reason,key:request});
                      }}>
                        <input type="number" className={field} min={1} max={100000} step={1} name="units" placeholder="Complimentary credits" aria-label="Complimentary credits" required/>
                        <button disabled={reason.trim().length<5} className={primary}>Review credit grant</button>
                      </form>)}
                </div>}
              </section>
            }
            {section==="finance" && dash && <>
              {syn &&
              <section className={panel}><h2 className={title}>Payments</h2><p className="text-sm">Latest 100 live AV Synthesis orders. Pending orders have no payment confirmation.</p>
                <Grid labels={["Organization","Created","Status","Order value","Granted","Reversed"]} rows={syn.payments?.map(o=>[o.name,new Date(o.created_at).toLocaleString(),o.status,money(o.expected_amount_minor/100),o.units_granted,o.units_reversed])??[]}/>
              </section>
              }
            <section className={panel}><h2 className={title}>Manual financial entries</h2><p className="text-sm">Entries by {who} are separate from the reporting ledger and do not change credit balances.</p>
              <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const f=new FormData(form);
                void run(async()=>{await mutate("av_add_entry",{_id:request,_product:f.get("product"),_kind:f.get("type"),_amount:Math.round(Number(f.get("amount"))*100),_reason:f.get("note")},"Entry recorded.");form.reset();});}}>
                <select className={field} name="product" aria-label="Product">{staffOptions}</select>
                <select className={field} name="type" aria-label="Entry type"><option value="expense">Expense</option><option value="revenue">Revenue</option></select>
                <input type="number" name="amount" className={field} aria-label="Amount USD" step=".01" min=".01" required placeholder="USD"/>
                <input className={field} name="note" required minLength={5} maxLength={240} aria-label="Description" placeholder="Description"/>
                <button className={primary}>Record entry</button>
              </form>
              <Grid labels={["Date","Product","Type","USD","Description"]} rows={dash.entries?.map(e=>[new Date(e.created_at).toLocaleDateString(),e.product,e.category,money(e.amount_minor/100),e.details])??[]}/>
            </section>
            </>}
            {section==="ai" && syn &&
              <section className={panel}><h2 className={title}>AI processing</h2><p className="text-sm">Successful AV Synthesis calls recorded since metering began. Estimates exclude hosting, card fees and calls with missing usage.</p>
                <Grid labels={["Model","Operation","Calls priced","Estimated cost"]} rows={syn.usage?.map(u=>[u.model,u.task,u.priced+" / "+u.calls,u.priced?"$"+u.cost.toFixed(5):"Unknown"])??[]}/>
              </section>
            }
            {section==="activity" && dash &&
            <section className={panel}><h2 className={title}>Recent activity</h2>
              <Grid labels={["Date","Scope","Action","Reason"]} rows={dash.history?.map(e=>[new Date(e.created_at).toLocaleString(),e.scope,e.operation,e.note])??[]}/>
            </section>
            }
            {reports.access.state === "ready" && reports.session
              ? <RegistryReports key={reports.session.user.id} session={reports.session} data={reports.access.data} section={section} refresh={reports.refresh} />
              : showReports && reportSections.includes(section) && reportsLogin}
          </TabsContent>
        </Tabs>
      </>}
      </fieldset>
    </div>
  </main>;
}
