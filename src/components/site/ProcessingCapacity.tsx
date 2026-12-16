import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { processingPolicy, pricingInquiryUrl } from "@/data/synthesis";

export default function ProcessingCapacity() {
  return <section id="pricing" className="scroll-mt-24 border-t border-border py-20 lg:py-28">
    <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid gap-12 lg:grid-cols-2">
      <div><p className="label-mono text-gold">Processing Capacity</p><h2 className="mt-5 font-display text-3xl sm:text-4xl">Prepaid processing.<br />Unlimited teammates.</h2><p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">Each credit costs $0.75. A drawing that goes through sheet reading, issue review and requirements extraction uses three credits, or $2.25. Searches and project-wide processing may use additional credits.</p>
        <ul className="mt-7 space-y-3 text-sm">{["Unlimited users", "Unlimited project collaborators", "Unlimited projects, subject to platform and storage policies"].map(item => <li key={item} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-gold mt-0.5" />{item}</li>)}</ul>
        <Button asChild className="mt-8" size="lg"><a href={pricingInquiryUrl}>Ask about availability <ArrowRight /></a></Button>
      </div>
      <div className="border-y border-border divide-y divide-border">
        <div className="py-6"><h3 className="font-display text-xl">Launch prices in USD</h3>
          {processingPolicy.packs.map(n=><div className="flex justify-between mt-3" key={n}><span>{n.toLocaleString("en-US")} credits</span><strong>{(n*processingPolicy.creditCents/100).toLocaleString("en-US",{style:"currency",currency:"USD"})}</strong></div>)}
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Check Billing in your organization for checkout availability.</p>
        </div>
        <div className="py-6"><h3 className="font-display text-xl">Set budgets by project</h3><p className="mt-3 text-sm text-muted-foreground leading-relaxed">Credits stay with the purchasing organization. Moving a project is free. Its files count toward the receiving organization’s storage and it needs a new budget for processing.</p></div>
        <div className="py-6"><h3 className="font-display text-xl">Only processing counts</h3><p className="mt-3 text-sm text-muted-foreground leading-relaxed">Initial analysis and new sheets use capacity. Revised sheets use capacity when new or changed information requires AI processing; unchanged sheets do not use capacity merely because revisions were checked. Reanalysis may use capacity when AI processing actually occurs.</p><p className="mt-3 text-sm text-muted-foreground leading-relaxed">Reports, existing evidence review, normal filtering, RACI and accountability views, and previously processed structured intelligence are not separately metered features.</p></div>
      </div>
    </div>
  </section>;
}