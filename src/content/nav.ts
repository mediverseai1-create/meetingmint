export type NavItem = { label: string; href: string; note?: string };

export const platform: NavItem[] = [
  { label: "Prospecting", href: "/platform/prospecting", note: "Define your buyer and build focused lists" },
  { label: "Contact Data", href: "/platform/enrichment", note: "Import, clean and complete your contacts" },
  { label: "Research & Messaging", href: "/platform/research", note: "Account briefs and drafts that sound like you" },
  { label: "Call Workspace", href: "/dialer", note: "A call queue with your notes on screen" },
  { label: "Built-in CRM", href: "/platform/crm", note: "People, accounts and history in one place" },
  { label: "Integrations", href: "/integrations", note: "What connects today and what is planned" },
];

export const byRole: NavItem[] = [
  { label: "For Sales Reps", href: "/prospecting-reps", note: "AEs, SDRs and first sales hires" },
  { label: "For Founders", href: "/founders", note: "Selling while building the company" },
];
export const byUseCase: NavItem[] = [
  { label: "Cold Outbound", href: "/use-cases/outbound", note: "Start conversations from a standing start" },
  { label: "Run Your Day", href: "/use-cases/run-your-day", note: "A clear queue every morning" },
];

export const tools: NavItem[] = [
  { label: "Email Spam Checker", href: "/tools/spam-checker", note: "Catch risky wording before you send" },
  { label: "Subject Line Tester", href: "/tools/subject-line-tester", note: "Grade length, tone and clarity" },
  { label: "Phone Number Validator", href: "/tools/phone-number-validator", note: "Check format and local time" },
  { label: "MEDDPICC Scorecard", href: "/tools/meddpicc-scorecard", note: "Find the gaps in a deal" },
  { label: "Mutual Action Plan", href: "/tools/mutual-action-plan", note: "Date the path to signature" },
  { label: "Credit Calculator", href: "/credits-calculator", note: "Estimate your monthly usage" },
];

export const footer: { title: string; links: NavItem[] }[] = [
  { title: "Platform", links: [...platform, { label: "Pricing", href: "/pricing" }] },
  { title: "Solutions", links: [...byRole, ...byUseCase,
    { label: "Inbound Follow-up", href: "/use-cases/inbound" },
    { label: "Website Visitors", href: "/use-cases/website-retargeting" },
    { label: "Named Accounts", href: "/use-cases/named-account-signals" },
    { label: "All Use Cases", href: "/use-cases" }] },
  { title: "Free Tools", links: [...tools, { label: "All Free Tools", href: "/tools" }] },
  { title: "Company", links: [
    { label: "About Us", href: "/about" }, { label: "Why MeetingMint", href: "/why-meetingmint" },
    { label: "Compare", href: "/compare" }, { label: "Book a Demo", href: "/demo" }, { label: "Careers", href: "/careers" }, { label: "Log in", href: "/login" }] },
  { title: "Resources", links: [
    { label: "Blog", href: "/blog" }, { label: "Guides", href: "/guides" }, { label: "Feature Tips", href: "/value-corner" },
    { label: "Example Scenarios", href: "/customers" }, { label: "Outbound Playbook", href: "/playbook" }, { label: "AI Prompt Library", href: "/resources/prompt-library" },
    { label: "All Resources", href: "/resources" }] },
];
