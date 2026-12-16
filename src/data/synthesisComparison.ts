// Keep product order explicit. Each feature is keyed by product so a new column
// requires an evidence decision for every row. Unknown is never a negative.
export const products = {
  av: {
    name: "AV Synthesis", basis: "Sheet processing", perSeat: false,
    note: "Unlimited users. IFC review covers supported elements and documented requirements. The internal Point Cloud beta connects reviewed measurements to requirements, model records, schedule targets and issues. Teams can assign, combine and track RFIs, then record the external RFI number after issuance.",
    links: { "Review workflows": "#workflows", "Processing policy": "#pricing" },
  },
  buildcheck: {
    name: "Buildcheck", basis: "Platform + sheets", perSeat: false,
    note: "The platform includes unlimited seats. Drawing comments can become draft RFIs through Procore.",
    links: { "Pricing and review": "https://buildcheck.ai/faq", "Code checks": "https://buildcheck.ai/product-landing-page" },
  },
  inspectmind: {
    name: "InspectMind", basis: "Volume plan", perSeat: false,
    note: "The volume plan includes unlimited team members. Code screening requires Pro checks. The one-click RFI export creates a separate PDF for each issue.",
    links: {
      Plans: "https://www.inspectmind.ai/pricing", "Drawing review": "https://www.inspectmind.ai/one-pager",
      "BIM scope": "https://www.inspectmind.ai/compare/autodesk", "RFI export": "https://www.inspectmind.ai/education/one-click-rfi-download",
      "Issue tracking": "https://www.inspectmind.ai/resources/articles/team-collaboration-issues",
    },
  },
  trunk: {
    name: "Trunk Tools", basis: "Project volume", perSeat: false,
    note: "Unlimited users. TrunkReview compares revised sheets. TrunkRFI checks for prior answers and can submit reviewed drafts through Procore or Autodesk.",
    links: {
      Pricing: "https://trunktools.com/pricing/", "Requirements": "https://trunktools.com/tools/trunkregister/", "Access and documents": "https://trunktools.com/platform/",
      Revisions: "https://trunktools.com/tools/trunkreview/", RFIs: "https://trunktools.com/tools/trunkrfi/",
      "Spec checks": "https://trunktools.com/tools/trunksubmittal/",
    },
  },
  procore: {
    name: "Procore", basis: "Construction volume", perSeat: false,
    note: "Unlimited users. This column includes Procore AI agents, Drawings, RFIs, Schedule and Model Manager. Clash grouping uses the Navisworks plug-in. Availability depends on package and rollout.",
    links: {
      Pricing: "https://www.procore.com/pricing", "AI agents": "https://support.procore.com/faq/which-agents-are-included-in-my-procore-ai-plan",
      "Models and scans": "https://v2.support.procore.com/faq-what-file-formats-does-the-model-manager-support-and-do-i-need-to-manually-process-them/",
      "Scan overlays": "https://v2.support.procore.com/en-ca/faq-how-do-i-compare-a-real-world-LiDAR-site-scan-against-my-3d-design-model-in-the-model-manager/",
      "Issue grouping": "https://support.procore.com/products/procore-bim-plugins/user-guide-clash-manager-for-navisworks/run-distill-in-procore-clash-manager",
      "Compare revisions": "https://support.procore.com/products/online/user-guide/project-level/drawings/tutorials/compare-drawing-revisions",
      "Drawing revisions": "https://support.procore.com/products/online/user-guide/project-level/drawings/tutorials/upload-drawing-revisions",
      "Issue to RFI": "https://v2.support.procore.com/product-manuals/coordination-issues-project/tutorials/elevate-a-coordination-issue-to-an-rfi/",
      "RFI assignments and due dates": "https://support.procore.com/products/online/user-guide/project-level/rfi/tutorials/create-an-rfi",
      "RFI permissions": "https://support.procore.com/products/online/user-guide/project-level/rfi/tutorials/configure-advanced-settings-rfis",
      "Schedule links": "https://pl-pl.support.procore.com/products/online/user-guide/project-level/schedule/tutorials/add-a-related-item-to-a-scheduled-task",
    },
  },
  bluebeam: {
    name: "Bluebeam Max", basis: "Per user", perSeat: true,
    note: "Max includes Batch Slip Sheet. Smart Review and Smart Overlay are preview features. Revu can convert an IFC file to a 3D PDF. The Markups List tracks review items.",
    links: {
      Pricing: "https://www.bluebeam.com/pricing/", Features: "https://support.bluebeam.com/revu/subscription/subscription-features.html",
      "AI preview": "https://support.bluebeam.com/revu/resources/smart-overlay-review-faq.html",
      "Project permissions": "https://support.bluebeam.com/user-manual/menus/window/manage-projects-permissions.html",
    },
  },
  revizto: {
    name: "Revizto", basis: "Per user", perSeat: true,
    note: "The pricing chart uses the per-user option. Its project license also offers unlimited users. Direct point-cloud import includes LAS, LAZ and ReCap files. Clash groups can become tracked issues.",
    links: {
      Pricing: "https://revizto.com/pricing", "File formats": "https://help.revizto.com/hc/en-us/articles/4407083334671-Importing-models-from-files",
      "Scan comparison": "https://help.revizto.com/hc/en-us/articles/360003822836-Terrestrial-scans-to-Revizto",
      "2D to 3D": "https://help.revizto.com/hc/en-us/articles/15977815882127-3D-Overlays",
      "Sheet updates": "https://help.revizto.com/hc/en-us/articles/4415754782223-Importing-sheets",
      "Sheet comparison": "https://help.revizto.com/hc/en-us/articles/4415753094415-Comparing-sheets",
      "Clash grouping": "https://revizto.com/resources/blog/revizto-group-clashes-automatically",
      Permissions: "https://help.revizto.com/hc/en-us/articles/360004012216-Project-access-rights",
    },
  },
} as const;

export type Product = keyof typeof products;
export const productIds = Object.keys(products) as Product[];
export const peers = productIds.filter((id) => id !== "av");

type Status = "visual" | "yes" | "no" | "unknown" | "beta" | "preview" | "pro" | "integration" | "converted" | "conditional";
export const marks: Record<Status, { symbol: string; label: string }> = {
  yes: { symbol: "✓", label: "Supported" },
  no: { symbol: "×", label: "No in this workflow" },
  unknown: { symbol: "—", label: "Unverified" },
  beta: { symbol: "✓", label: "Internal beta" },
  visual: { symbol: "✓", label: "Visual review" },
  preview: { symbol: "✓", label: "Preview" },
  pro: { symbol: "✓", label: "Pro checks" },
  integration: { symbol: "✓", label: "Integration" },
  converted: { symbol: "✓", label: "Via 3D PDF" },
  conditional: { symbol: "✓", label: "Conditional" },
};

type Feature = { label: string; detail: string; status: Record<Product, Status> };
type Group = { title: string; rows: Feature[] };
const u = "unknown", y = "yes", n = "no";

export const groups: Group[] = [
  { title: "Drawings and revisions", rows: [
    { label: "Review PDF sheets", detail: "Open a drawing set for review or analysis.", status: { av:y, buildcheck:y, inspectmind:y, trunk:y, procore:y, bluebeam:y, revizto:y } },
    { label: "AI drawing analysis", detail: "Use AI to identify drawing issues or interpret changes across sheets.", status: { av:y, buildcheck:y, inspectmind:y, trunk:y, procore:y, bluebeam:"preview", revizto:u } },
    { label: "Check work against specifications", detail: "Use specifications to check drawings, requirements or submittals.", status: { av:y, buildcheck:y, inspectmind:y, trunk:y, procore:y, bluebeam:u, revizto:u } },
    { label: "Compare drawing revisions", detail: "Identify changes between issues of a sheet, visually or through a change record.", status: { av:y, buildcheck:y, inspectmind:u, trunk:y, procore:y, bluebeam:y, revizto:y } },
    { label: "Slip-sheet revised drawings", detail: "Match replacement sheets to an existing set and update the current version. Synthesis keeps the prior sheet history.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:y, revizto:y } },
  ] },
  { title: "Models and drawings", rows: [
    { label: "Review IFC models", detail: "Read IFC building data or view IFC geometry. Synthesis checks supported model data. Bluebeam converts to a 3D PDF.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:"converted", revizto:y } },
    { label: "Compare sheets with a model", detail: "Check a drawing against modeled conditions. Synthesis compares scheduled items to IFC. Procore and Revizto support visual overlays.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:y } },
    { label: "Check PDF schedules against IFC", detail: "Compare marks, types and counts in a drawing schedule with model elements in the confirmed scope.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Run 3D clash tests", detail: "Test model geometry for interference between trades. This excludes drawing coordination checks and imported clash lists.", status: { av:n, buildcheck:u, inspectmind:n, trunk:u, procore:u, bluebeam:u, revizto:y } },
  ] },
  { title: "Point clouds and field verification", rows: [
    { label: "Work with point clouds", detail: "Synthesis accepts scan versions and reads supported LAS, XYZ, PTS, PLY and PCD files within beta limits. Procore and Revizto support viewing point clouds in a model environment.", status: { av:"beta", buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:y } },
    { label: "Read E57 without conversion", detail: "Open E57 point data directly. Synthesis can store an E57 original and requires conversion before analysis.", status: { av:n, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:n } },
    { label: "Compare scan and model", detail: "Synthesis links reviewed field measurements to the design model and cited requirements. Procore and Revizto let teams view scans alongside model geometry.", status: { av:"beta", buildcheck:u, inspectmind:u, trunk:u, procore:"visual", bluebeam:u, revizto:"visual" } },
    { label: "Check installations against PDF requirements", detail: "Tie reviewed scan evidence to a drawing requirement. Check presence, count, dimensions and location after verifying coverage and registration.", status: { av:"beta", buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Flag deviations as trackable issues", detail: "Compare reviewed measurements with the allowed tolerance and uncertainty. A supported discrepancy can open a possible issue for the team to assign and verify.", status: { av:"beta", buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Check installed work against schedule targets", detail: "Compare reviewed installation progress at the scan date with an explicit target for a linked activity. The result covers only the reviewed scope.", status: { av:"beta", buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
  ] },
  { title: "Issues, RFIs and schedule", rows: [
    { label: "Track issues through resolution", detail: "Record an issue or markup and update its status as the team works through it.", status: { av:y, buildcheck:y, inspectmind:y, trunk:u, procore:y, bluebeam:y, revizto:y } },
    { label: "Group related findings", detail: "Consolidate repeated findings or group related clashes so the team can address the underlying condition.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:"integration", bluebeam:u, revizto:y } },
    { label: "Create an RFI draft", detail: "Turn a question or finding into a draft for review or export.", status: { av:y, buildcheck:"integration", inspectmind:y, trunk:y, procore:y, bluebeam:u, revizto:u } },
    { label: "Combine findings into one RFI", detail: "Group related findings into a single draft. InspectMind’s one-click export generates one RFI per issue.", status: { av:y, buildcheck:u, inspectmind:n, trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Assign RFIs and follow up", detail: "Assign a question to a person or team and track outstanding work. Synthesis tracks preparation and external references. Procore also manages formal issuance and official responses in its RFI register.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:u } },
    { label: "Track RFI due dates", detail: "Set a deadline for an RFI and identify overdue items that need follow-up.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:u } },
    { label: "Link open items to scheduled work", detail: "Associate issues or RFIs with construction activities so teams can see what needs an answer before work starts.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:y, bluebeam:u, revizto:u } },
  ] },
  { title: "Requirements and project controls", rows: [
    { label: "Extract scope requirements", detail: "Turn source documents into a list of requirements or deliverables for review. TrunkRegister extracts submittal requirements.", status: { av:y, buildcheck:u, inspectmind:u, trunk:y, procore:y, bluebeam:u, revizto:u } },
    { label: "Maintain an assumptions register", detail: "Keep assumptions separate from confirmed requirements and record the reviewer’s decision.", status: { av:y, buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Flag potential code conflicts", detail: "Identify items for a qualified reviewer to verify. Code screening cannot certify compliance.", status: { av:y, buildcheck:y, inspectmind:"pro", trunk:u, procore:u, bluebeam:u, revizto:u } },
    { label: "Restrict access to project information", detail: "Control who can see a project or individual records through invitations, permissions or private items.", status: { av:y, buildcheck:y, inspectmind:y, trunk:y, procore:y, bluebeam:y, revizto:y } },
    { label: "Screen confidential work before upload", detail: "Check whether the agreement permits cloud storage and external AI processing. Synthesis checks these separately and blocks regulated or classified material. Government documents must be publicly released and unrestricted.", status: { av:"conditional", buildcheck:u, inspectmind:u, trunk:u, procore:u, bluebeam:u, revizto:u } },
  ] },
];

export const metrics = {
  cost: { name: "Total quoted price", hint: "Same currency and term", less: "lower cost", more: "higher cost" },
  time: { name: "Review time", hint: "Minutes to reviewed output", less: "less time", more: "more time" },
  found: { name: "Known issues found", hint: "Unique, confirmed matches", less: "fewer found", more: "more found" },
} as const;
export type Metric = keyof typeof metrics;
export const metricIds = Object.keys(metrics) as Metric[];

// Normalize both starting quotes to the same index. Only an entirely
// per-user contract scales linearly with headcount in this scenario.
export function equalQuoteSavings(growth: number) {
  return 100 * growth / (100 + growth);
}

export function seatImpact(perSeat: boolean, growth: number) {
  return perSeat ? growth : 0;
}

// Both products use the same input set. For throughput, divide that fixed
// workload by elapsed time before comparing against the other product.
export function difference(metric: Metric | "speed", av: string, other: string) {
  const a = Number(av), b = Number(other);
  if (!av.trim() || !other.trim() || !Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b <= 0) return null;
  if ((metric === "time" || metric === "speed") && a === 0) return null;
  if (metric === "found" && (!Number.isSafeInteger(a) || !Number.isSafeInteger(b))) return null;
  const result = (metric === "speed" ? (b - a) / a : (a - b) / b) * 100;
  return Number.isFinite(result) ? result : null;
}

export function percent(value: number) {
  if (value !== 0 && Math.abs(value) < 0.1) return "<0.1%";
  return Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%";
}
