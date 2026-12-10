export const company = {
  name: "Prime Axis Solutions",
  tagline: "Empowering Efficiency, Driving Innovation.",
  location: "Edappally, Kochi, Kerala",
  consultingEmail: "info@primeaxisbiz.com",
  academyEmail: "academy@primeaxisbiz.com",
  hours: "Monday – Saturday, 10:00 AM – 7:30 PM",
  phone: null,
  mapUrl: null,
  registrationUrl: null,
} as const;

export const offers = { programme: 25000, webinar: 99, sessions: 30 } as const;
export const currency = (value: number) => `₹${value.toLocaleString("en-IN")}`;
export type EnquiryType = "consulting" | "academy" | "webinar";

export const services = [
  {
    id: "loans",
    name: "MSME & agricultural loans",
    short: "Capital that moves your business forward.",
    category: "PROJECT FINANCE",
    description:
      "We structure and facilitate MSME and agricultural project loans of ₹2 Crore and above, bringing financial clarity to proposals for banks and institutions.",
    deliverables: [
      "Loan structuring and capital-mix planning",
      "Bank and institutional coordination",
      "Collateral and credit-profile advisory",
      "Alignment with eligible government subsidies",
    ],
  },
  {
    id: "dpr",
    name: "DPRs & market studies",
    short: "Build your next move on a stronger foundation.",
    category: "RESEARCH & STRATEGY",
    description:
      "Custom-researched Detailed Project Reports and feasibility studies connect ground-level market intelligence with a clear financial narrative.",
    deliverables: [
      "Demand, supply and competitor analysis",
      "Machinery and plant capacity evaluation",
      "Cash flow, profitability and break-even projections",
      "Risk assessment and mitigation frameworks",
    ],
  },
  {
    id: "subsidies",
    name: "Government subsidy assistance",
    short: "Navigate the support available to your venture.",
    category: "SCHEME COORDINATION",
    description:
      "We help businesses explore relevant central and state support, including PMEGP, AIF and ESS, and coordinate the documentation needed for their project.",
    deliverables: [
      "Project and scheme fit assessment",
      "Documentation preparation guidance",
      "Coordination with relevant institutions",
      "Subsidy alignment within the overall project plan",
    ],
  },
  {
    id: "setup",
    name: "Business setup & scaling",
    short: "From a sanctioned project to a working enterprise.",
    category: "OPERATIONAL EXECUTION",
    description:
      "Turn a business plan into a practical sequence of decisions, from unit setup and machinery to workflows and expansion.",
    deliverables: [
      "Unit setup and launch roadmaps",
      "Machinery and vendor coordination guidance",
      "Workflow design and cost-control systems",
      "Expansion planning for new products and markets",
    ],
  },
  {
    id: "marketing",
    name: "Marketing & distribution",
    short: "Connect what you make with the right market.",
    category: "MARKET ACCESS",
    description:
      "Practical go-to-market strategies help your products move through retail and B2B channels, supported by relevant incubator ecosystems.",
    deliverables: [
      "Retail and B2B channel structuring",
      "Distributor onboarding frameworks",
      "Brand positioning strategy",
      "Business incubator coordination",
    ],
  },
  {
    id: "accounting",
    name: "Accounting & compliance",
    short: "Clarity in your numbers. Discipline in your operations.",
    category: "BUSINESS SYSTEMS",
    description:
      "Establish clean books, dependable financial tracking and repeatable statutory processes so your venture stays organised as it grows.",
    deliverables: [
      "Structured accounting workflows",
      "GST and FSSAI compliance checklists",
      "Working capital monitoring",
      "Periodic financial review systems",
    ],
  },
] as const;

export const curriculum = [
  {
    title: "Business formation & market selection",
    outcome: "Start with the right opportunity.",
    text: "Evaluate sustainable business models, validate customer willingness to pay, and choose the legal entity structure that fits your goals.",
  },
  {
    title: "Compliance, licensing & legal readiness",
    outcome: "Build a compliant foundation.",
    text: "Understand GST, FSSAI, local body approvals, vendor agreements and the essential documentation your enterprise needs.",
  },
  {
    title: "Capital planning, banking & subsidies",
    outcome: "Understand how funding works.",
    text: "Learn how banks evaluate projects, what goes into a bankable DPR, how working capital cycles operate and how to identify relevant subsidies.",
  },
  {
    title: "Loss reduction & financial discipline",
    outcome: "Protect the profit you earn.",
    text: "Apply practical costing, margin protection, inventory control, wastage reduction and daily financial tracking.",
  },
  {
    title: "Staff management & operational systems",
    outcome: "Build a business that runs on systems.",
    text: "Structure hiring, onboarding, roles, KPIs and professional boundaries so everyday operations do not depend entirely on you.",
  },
  {
    title: "Sales, retail & export operations",
    outcome: "Prepare for your next market.",
    text: "Explore distributor relationships, retail placement, pricing tiers, e-commerce positioning and the foundations of export compliance and logistics.",
  },
] as const;

export const chapters = [
  {
    label: "The idea",
    title: "Every enterprise starts with a possibility.",
    text: "We help you see the opportunity clearly: the market, the business model and what it will take to make it work.",
    detail: "Discovery & assessment",
  },
  {
    label: "The blueprint",
    title: "Give your ambition a solid foundation.",
    text: "A researched project report, a practical financial model and a clear compliance roadmap turn a possibility into a plan.",
    detail: "Structuring & documentation",
  },
  {
    label: "The capital",
    title: "Connect a strong plan to the right capital.",
    text: "Bring your project into focus for financial institutions, with coordinated loan facilitation and subsidy alignment.",
    detail: "Capital & setup execution",
  },
  {
    label: "The enterprise",
    title: "Build to operate. Structure to grow.",
    text: "From everyday operations to your next market, put accounting, distribution and management systems in place.",
    detail: "Scale & systematise",
  },
] as const;

export const faqs = [
  [
    "Are the classes live or pre-recorded?",
    "All 30 sessions are live, with dedicated Q&A so you can connect the concepts to your own business idea or existing venture.",
  ],
  [
    "Do I need an existing business to join?",
    "No. The programme is designed for aspiring founders as well as business owners looking to restructure and scale.",
  ],
  [
    "How does the EMI option work?",
    "The programme brief includes Bajaj Finserv EMI for eligible applicants. The admissions coordinator will explain verification and available options when live enrolment opens.",
  ],
  [
    "Will I receive practical formats and checklists?",
    "Yes. The programme includes compliance checklists, operational templates and financial planning frameworks.",
  ],
  [
    "When will I hear from the team?",
    "For the live service, the office responds during business hours, Monday to Saturday, 10:00 AM–7:30 PM. This website preview does not submit registrations.",
  ],
] as const;
