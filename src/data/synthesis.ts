import { synthesisAssetUrl } from "@/data/synthesisAsset";
import { mailtoInquiry } from "@/data/site";

export const synthesisImage = synthesisAssetUrl;
export const synthesisApplicationUrl = "https://synthesis.artificialviz.com";
export const demoUrl = mailtoInquiry("AV Synthesis — Demo request", "I'd like a demonstration of AV Synthesis.\n\nName:\nCompany:\nProject interests:\n");
export const pricingInquiryUrl = mailtoInquiry("AV Synthesis — Processing capacity", "Please send current AV Synthesis pricing, prepaid credits, and storage policies.");

export const processingPolicy = {
  users: "unlimited",
  collaborators: "unlimited",
  projects: "unlimited-subject-to-platform-and-storage-policies",
  packs: [30, 300, 1500],
  monthlyAllowance: null,
  creditCents: 75,
} as const;

export function consumesProcessingCapacity(activity: "initial-analysis" | "new-sheet" | "revision-check" | "reanalysis" | "report" | "evidence-review" | "filter" | "raci-review", performsAiProcessing: boolean): boolean {
  return ["initial-analysis", "new-sheet", "revision-check", "reanalysis"].includes(activity) && performsAiProcessing;
}

export const philosophy = [
  { title: "Verify", subtitle: "Know what you have.", body: "Establish the evidence in your project information before making decisions from it." },
  { title: "Direct", subtitle: "Know where it goes.", body: "Connect information to the people, responsibilities, and downstream work that depend on it." },
  { title: "Clarify", subtitle: "Know what you don't know.", body: "Make missing information, assumptions, and unresolved questions visible for human review." },
];