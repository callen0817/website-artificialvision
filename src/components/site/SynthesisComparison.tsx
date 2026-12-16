import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  difference, equalQuoteSavings, groups, marks, metricIds, metrics, peers, percent, productIds, products, seatImpact,
  type Metric, type Product,
} from "../../data/synthesisComparison";
import "./SynthesisComparison.css";

const selectStyle = "min-h-11 rounded border border-border bg-white px-3 py-2 text-sm text-foreground";

function Sources() {
  return (
    <details className="mt-5 border-y border-border py-4">
      <summary className="w-fit cursor-pointer font-medium">Sources, plans and limitations · December 2026</summary>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        We checked Synthesis against product code and the other tools against their published documentation.
        A check shows the workflow is available in the indicated scope. Products may require separate modules.
        Confirm access and contract terms with each vendor.
      </p>
      <div className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {productIds.map(id => {
          const { name, note, links } = products[id];
          return (
            <div key={id} className="border-t border-border pt-4 text-sm">
              <h4 className="font-semibold">{name}</h4>
              <p className="mb-3 mt-1 leading-relaxed text-muted-foreground">{note}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {Object.entries(links).map(([title, url]) => (
                  <a key={title} className="inline-flex items-center gap-1 underline underline-offset-4"
                    href={url} {...(id !== "av" && { target: "_blank", rel: "noopener noreferrer" })}>
                    {title}{id !== "av" && <ArrowUpRight size={13} aria-hidden="true" />}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </details>
  );
}

function FeatureTable() {
  const [filter, setFilter] = useState("all");
  const columns = productIds.filter(id => filter === "all" || id === "av" || id === filter);
  return (
    <div id="compare-features" className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl">What can each tool do?</h3>
          <p className="mt-2 text-sm text-muted-foreground">Expand a task to see what we counted. Scroll across or pick one tool.</p>
        </div>
        <label className="flex flex-wrap items-center gap-3 text-sm">
          Compare with
          <select className={selectStyle} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All tools</option>
            {peers.map(id => <option key={id} value={id}>{products[id].name}</option>)}
          </select>
        </label>
      </div>
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span><b className="text-emerald-800">✓</b> Supported</span>
        <span><b className="text-emerald-800">✓</b> Internal beta · approval required</span>
        <span><b>×</b> Unavailable in this workflow</span>
        <span><b>—</b> Unverified</span>
      </div>
      <div key={filter} className="av-matrix" tabIndex={0} role="region" aria-label="Scrollable product comparison">
        <table className={filter === "all" ? "av-all" : ""}>
          <caption className="sr-only">AV Synthesis and construction software features by workflow</caption>
          <thead><tr>
            <th scope="col">Workflow</th>
            {columns.map(id => <th key={id} scope="col">{products[id].name}</th>)}
          </tr></thead>
          {groups.map(group => (
            <tbody key={group.title}>
              <tr><th className="av-group" scope="rowgroup" colSpan={columns.length + 1}><span>{group.title}</span></th></tr>
              {group.rows.map(row => (
                <tr key={row.label}>
                  <th scope="row">
                    <details>
                      <summary>{row.label}</summary>
                      <p className="mt-2 text-xs font-normal leading-relaxed text-muted-foreground">{row.detail}</p>
                    </details>
                  </th>
                  {columns.map(id => {
                    const status = row.status[id];
                    const { symbol, label } = marks[status];
                    return (
                      <td key={id} data-symbol={symbol}>
                        <span aria-hidden="true">{symbol}</span>
                        <span className={["yes", "no", "unknown"].includes(status) ? "sr-only" : "block text-xs font-medium"}>{label}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <div className="mt-5 grid gap-5 text-sm leading-relaxed sm:grid-cols-2">
        <div>
          <h4 className="font-semibold">Following an RFI</h4>
          <p className="mt-1 text-muted-foreground">Both Synthesis and Procore let teams create RFIs, assign them and follow up on due dates.
            Synthesis combines related findings into one question and tracks the external RFI number.
            Procore also records formal responses in its register.</p>
        </div>
        <div>
          <h4 className="font-semibold">Checking field conditions</h4>
          <p className="mt-1 text-muted-foreground">Procore displays scans alongside the federated model.
            In the Synthesis internal beta, reviewers check measurements against the design,
            flag discrepancies and compare installed work with schedule targets. A reviewer verifies scan coverage and registration.</p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Check your confidentiality terms before uploading project information. Code findings need professional review.
      </p>
      <Sources />
    </div>
  );
}

function PricingScenarios() {
  const [growth, setGrowth] = useState(100);
  const [changed, setChanged] = useState(25);
  return (
    <div id="compare-pricing" className="scroll-mt-24 pt-2">
      <p className="label-mono text-[#73551e]">Pricing and processing</p>
      <h3 className="mt-4 font-display text-3xl sm:text-4xl">What changes the cost of a review?</h3>
      <div className="mt-7 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="border border-border bg-white p-5 sm:p-8">
          <h4 className="font-display text-2xl">Adding people to the team</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            See how license fees change with headcount. Hold project scope, usage, term and unit rates fixed.
          </p>
          <label className="mt-6 block text-sm font-medium">
            <span className="flex justify-between">Team growth <b>+{growth}%</b></span>
            <input type="range" min="0" max="200" step="5" value={growth} aria-label="Team growth"
              aria-valuetext={growth + "%"} onChange={e => setGrowth(Number(e.target.value))} />
          </label>
          <figure className="mt-4">
            <figcaption className="mb-2 text-xs font-medium text-muted-foreground">Modeled fee increase from seats alone</figcaption>
            {productIds.map(id => {
              const { name, basis, perSeat } = products[id];
              const impact = seatImpact(perSeat, growth);
              return (
                <div key={id} className="grid grid-cols-[minmax(7rem,1fr)_1fr_3.5rem] items-center gap-2 border-t border-border py-2 text-sm">
                  <div className={id === "av" ? "font-bold text-[#73551e]" : "font-medium"}>
                    {name}<span className="block text-xs font-normal text-muted-foreground">{basis}</span>
                  </div>
                  <div aria-hidden="true" className="h-2 bg-neutral-100">
                    <div className="h-full bg-neutral-700" style={{ width: impact / 2 + "%" }} />
                  </div>
                  <span className="text-right font-semibold tabular-nums">{impact > 0 ? "+" : ""}{impact}%</span>
                </div>
              );
            })}
          </figure>
          <p className="mt-3 bg-[#faf4e5] p-3 text-sm leading-relaxed">
            If Synthesis and a per-user plan start at the <b>same total price</b>,
            this change in team size would make Synthesis <strong>{growth ? percent(equalQuoteSavings(growth)) + " less expensive" : "the same price"}</strong>
            {growth ? " than the per-user plan." : " as the per-user plan."}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            A 0% change means adding people alone leaves fees unchanged. Total prices vary.
            Revizto also offers a project license with unlimited users.
          </p>
        </div>
        <div className="flex flex-col bg-neutral-950 p-5 text-white sm:p-8">
          <h4 className="font-display text-2xl">Receiving a revised set</h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Synthesis checks each reissued sheet against the current version. Sheets that match exactly skip repeat AI extraction.
          </p>
          <label className="mt-6 block text-sm font-medium">
            <span className="flex justify-between">New or changed sheets <b>{changed}%</b></span>
            <input type="range" min="0" max="100" step="1" value={changed} aria-label="New or changed sheets"
              aria-valuetext={changed + "%"} onChange={e => setChanged(Number(e.target.value))} />
          </label>
          <figure className="my-auto py-8">
            <figcaption>
              <b className="block font-display text-6xl font-normal tabular-nums text-gold-soft">{100 - changed}%</b>
              <span className="mt-2 block text-lg">fewer sheet extractions than a full rerun</span>
            </figcaption>
            <div className="mt-7 flex justify-between text-sm"><span>Full rerun</span><span>100%</span></div>
            <div aria-hidden="true" className="mt-2 h-2 bg-white" />
            <div className="mt-5 flex justify-between text-sm"><span>AV Synthesis revision</span><span>{changed}%</span></div>
            <div aria-hidden="true" className="mt-2 h-2 bg-neutral-700">
              <div className="h-full bg-gold" style={{ width: changed + "%" }} />
            </div>
          </figure>
          <p className="text-xs leading-relaxed text-neutral-300">
            This scenario assumes all unchanged sheets match by fingerprint. It measures extraction workload only.
            File checks and review still take time.
          </p>
        </div>
      </div>
    </div>
  );
}

type Values = Partial<Record<Product, Partial<Record<Metric, string>>>>;
const resultMetrics = { ...metrics, speed: { name: "Review throughput", less: "slower", more: "faster" } };
const resultIds = [...metricIds, "speed"] as const;

function ProjectCalculator() {
  const [peer, setPeer] = useState<Product>(peers[0]);
  const [values, setValues] = useState<Values>({});
  const [hidden, setHidden] = useState(false);
  const otherName = products[peer].name;
  const results = resultIds.map(key => {
    const field = key === "speed" ? "time" : key;
    const change = difference(key, values.av?.[field] ?? "", values[peer]?.[field] ?? "");
    return { key, change, ...resultMetrics[key] };
  });
  const scale = Math.max(100, ...results.map(({ change }) => Math.abs(change ?? 0)));
  return (
    <div id="compare-performance" className="scroll-mt-24">
      <p className="label-mono text-[#73551e]">Price, speed and performance</p>
      <h3 className="mt-4 font-display text-3xl sm:text-4xl">Compare the same job in both tools</h3>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
        Use quotes for the same scope and timed reviews of the same drawing set. Count each known issue once
        against a shared list. The percentages below come from your entries. We have no matched vendor benchmark to publish.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <label className="flex flex-wrap items-center gap-3 text-sm font-medium">
          AV Synthesis vs.
          <select aria-label="Performance comparison tool" className={selectStyle} value={peer} onChange={e => setPeer(e.target.value as Product)}>
            {peers.map(id => <option key={id} value={id}>{products[id].name}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => setHidden(!hidden)} className="text-sm font-medium underline underline-offset-4">
          {hidden ? "Show inputs" : "Hide inputs"}
        </button>
        <button type="button" onClick={() => { setValues({}); setHidden(false); }} className="text-sm underline underline-offset-4">Clear all</button>
      </div>
      <div className={hidden ? "mt-5" : "mt-5 grid gap-5 lg:grid-cols-2"}>
        {!hidden && <div className="border border-border bg-white p-5 sm:p-7">
          <p className="mb-3 text-sm font-medium">Your review data</p>
          {metricIds.map(key => (
            <fieldset key={key} className="mb-4 w-full min-w-0">
              <legend className="mb-2 w-full border-t border-border pt-3 text-sm font-medium">
                {metrics[key].name} <span className="block text-xs font-normal text-muted-foreground">{metrics[key].hint}</span>
              </legend>
              <div className="grid grid-cols-2 gap-3">
                {(["av", peer] as Product[]).map(id => {
                  const value = values[id]?.[key] ?? "";
                  const invalid = value !== "" && (difference(key, value, "1") === null || (id !== "av" && !Number(value)));
                  return (
                    <label key={id} className="text-xs">
                      {products[id].name}
                      <input type="number" autoComplete="off" inputMode={key === "found" ? "numeric" : "decimal"}
                        aria-label={products[id].name + " " + metrics[key].name} aria-invalid={invalid}
                        min="0" step={key === "found" ? 1 : "any"} value={value}
                        className="mt-1 block min-h-11 w-full rounded border border-border bg-background px-3 text-base tabular-nums aria-[invalid=true]:border-red-600"
                        onChange={e => {
                          const next = e.target.value;
                          setValues(current => ({ ...current, [id]: { ...current[id], [key]: next } }));
                        }} />
                      {invalid && <span className="mt-1 block text-red-800">{id !== "av" && !Number(value) ? "A zero baseline has no percentage difference." : key === "found" ? "Enter a whole count of zero or more." : key === "time" ? "Enter a positive time." : "Enter a nonnegative price."}</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <p className="text-xs leading-relaxed text-muted-foreground">
            Inputs stay in this page’s memory. Synthesis values carry over when you switch tools. Each competitor keeps its own values until you clear or leave the page.
          </p>
        </div>}
        <figure className="border border-border bg-white p-5 sm:p-7" aria-live="polite" aria-atomic="true">
          <figcaption className="font-display text-xl">AV Synthesis relative to {otherName}</figcaption>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Bars show the size of each difference on the same scale.</p>
          {results.map(({ key, change, name, less, more }) => (
            <div key={key} className="mt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span>{name}</span>
                {change === null ? <span className="text-xs text-muted-foreground">Awaiting valid pair</span> :
                  <b className="break-all tabular-nums">{percent(change)} {change === 0 ? "same" : change < 0 ? less : more}</b>}
              </div>
              <div className="mt-2 h-2 bg-neutral-100" aria-hidden="true">
                <div className="h-full bg-gold" style={{ width: Math.abs(change ?? 0) / scale * 100 + "%" }} />
              </div>
            </div>
          ))}
          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            The other tool is the baseline. Time measures the wait for reviewed output. Throughput measures how much of the same work fits into a fixed time.
            Known issues found measures coverage of your reference list. It excludes false positives.
          </p>
        </figure>
      </div>
    </div>
  );
}

export default function SynthesisComparison() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="av-comparison scroll-mt-20 border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] space-y-14 px-6 lg:px-10">
        <div>
          <p className="label-mono text-[#73551e]">Construction software comparison</p>
          <h2 id="compare-heading" className="mt-5 font-display text-4xl sm:text-5xl">How AV Synthesis compares</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Compare AI plan review, BIM coordination and field verification. Follow a drawing change from the first
            issue through the RFI and the work it affects.
          </p>
          <nav aria-label="Comparison sections" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {Object.entries({ features: "Feature matrix", pricing: "Pricing scenarios", performance: "Performance calculator" }).map(([id, name]) => (
              <a key={id} href={"#compare-" + id} className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">
                {name}<ArrowDown size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <FeatureTable />
        <PricingScenarios />
        <ProjectCalculator />
      </div>
    </section>
  );
}
