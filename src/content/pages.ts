export type Block = [title: string, text: string];
export type Mock = "app" | "buyers" | "research" | "call";
export type Page = {
  title: string; eyebrow: string; h1: string; intro: string; mock?: Mock;
  pains?: { title: string; items: Block[] };
  sections: { title: string; text: string; points: string[]; mock?: Exclude<Mock, "app"> }[];
  table?: { title: string; head: string[]; rows: string[][] };
  faqs: [string, string][]; cta: [string, string];
};

const std: [string, string][] = [
  ["Do I need a credit card?", "No. The free plan starts with 1,000 credits and no card."],
  ["Does anything send automatically?", "No. You review each draft and send it yourself."],
  ["Can my team use it?", "Yes. On the Team plan, invited colleagues share contacts, tasks, drafts and one credit pool."],
];

export const pages: Record<string, Page> = {
  "platform/prospecting": { title: "Prospecting", eyebrow: "Prospecting", h1: "Know your buyer before you build the list.", mock: "buyers",
    intro: "MeetingMint drafts an ideal customer profile from what you tell it about your business, then keeps your contacts organised around it.",
    pains: { title: "From a rough idea to a list worth calling.", items: [["Describe it plainly", "Say who buys from you. The profile turns it into industries, sizes and titles."], ["Bring your names", "Import a CSV from any source with names, titles and companies."], ["Narrow it down", "Search by name, company or title and decide who goes first."]] },
    sections: [{ title: "A profile you can argue with", text: "Treat the first draft as a colleague's opinion and regenerate it with better notes.", points: ["Industries and company size", "Buying roles and likely pains", "Signals worth watching for"], mock: "buyers" },
      { title: "Then work the list", text: "Each person gets a stage and notes so nothing is picked up twice.", points: ["New, contacted, replied and booked stages", "Follow-up tasks", "Export whenever you like"], mock: "call" }], faqs: std, cta: ["Build your first focused list.", "Start with your pitch and a handful of names."] },
  "platform/enrichment": { title: "Contact Data", eyebrow: "Contact data", h1: "Clean records make better conversations.", mock: "buyers",
    intro: "Import the contacts you already have, spot gaps, and keep one record per person. Automated lookup from a data provider is not connected yet.",
    pains: { title: "Your list, in order.", items: [["Import", "Upload a CSV with names, titles, companies, emails and phones."], ["Check", "Use the free phone validator to catch badly formed numbers."], ["Maintain", "Search, stage and export from one table."]] },
    sections: [{ title: "Bring what you own", text: "Use exports from your CRM, event lists or your own research.", points: ["CSV import", "CSV export", "Search by name, company or title"] }], faqs: [["Do you sell contact data?", "No. MeetingMint does not currently supply emails or phone numbers."], ...std], cta: ["Bring a list.", "See what is complete and what is missing."] },
  "platform/research": { title: "Research & Messaging", eyebrow: "Research and messaging", h1: "Every note starts with a real reason.", mock: "research",
    intro: "Add what you know about an account. MeetingMint turns it into a brief, an angle and a draft, and tells you what it does not know.",
    pains: { title: "Have a reason. Know what to say.", items: [["Brief", "A short summary of the account and why it might care."], ["Angle", "The one problem worth raising first."], ["Draft", "An email or call script built on your pitch."]] },
    sections: [{ title: "Honest about what it knows", text: "The AI works from your notes and profile. It does not browse the web, so you stay in charge of facts.", points: ["Your pitch reused each time", "Saved history for every draft", "Copy into any mail app"], mock: "research" }], faqs: std, cta: ["Stop starting from a blank page.", "Draft your first message in minutes."] },
  "platform/crm": { title: "Built-in CRM", eyebrow: "CRM", h1: "A CRM is included, right where you already work.", mock: "app",
    intro: "People, stages and tasks live next to the research and drafts that move them.",
    pains: { title: "Nothing to set up first.", items: [["People", "One record each, with stage and notes."], ["Tasks", "Follow-ups with due dates."], ["History", "AI drafts saved in your workspace."]] },
    sections: [{ title: "Built for the seller", text: "No admin certification needed.", points: ["Pipeline stages", "Search", "Export at any time"], mock: "call" }], faqs: std, cta: ["Start with the CRM that is already there.", "It is on every plan."] },
  "dialer": { title: "Call Workspace", eyebrow: "Calling", h1: "Spend call time talking, not searching.", mock: "call",
    intro: "Keep the number, notes and a generated script together. You place calls with your own phone or softphone.",
    pains: { title: "The cost of switching tabs.", items: [["Finding the number", "It is a tap-to-dial link on the record."], ["Remembering context", "Your notes are beside it."], ["Writing it up", "Set the stage and add the follow-up task."]] },
    sections: [{ title: "How a call block works", text: "Pick the people, generate a script, start calling.", points: ["Tap-to-dial links", "Pipeline stages", "Follow-up tasks"], mock: "call" }], faqs: [["Is this a parallel dialer?", "No. It does not place calls or dial multiple lines."], ...std], cta: ["Work your next call block with context.", "Queue up ten names and go."] },
  "integrations": { title: "Integrations", eyebrow: "Integrations", h1: "Fits around the tools you have.", intro: "Here is exactly what connects today.",
    sections: [{ title: "Available now", text: "These work on every plan.", points: ["CSV import and export", "Email links that open your mail app", "Tap-to-call through your softphone"] }, { title: "Planned", text: "Not live yet.", points: ["Direct Gmail and Outlook sending", "HubSpot and Salesforce sync", "Calendar sync"] }], faqs: std, cta: ["Start with a spreadsheet.", "You can connect more later."] },
  "prospecting-reps": { title: "For Sales Reps", eyebrow: "For AEs and SDRs", h1: "Prospect without the admin.", mock: "app", intro: "Less list-wrangling, more conversations that go somewhere.",
    sections: [{ title: "Take the grind out of the day", text: "Open to a queue instead of a blank screen.", points: ["Open tasks first", "Notes beside each name"] }, { title: "Say something worth answering", text: "Drafts start from the buyer's situation.", points: ["Your pitch", "Your proof points"], mock: "research" }, { title: "Keep every thread warm", text: "Outcomes become follow-ups.", points: ["Stages", "Due dates"], mock: "call" }], faqs: std, cta: ["Give yourself a better morning.", "Try it on your own list."] },
  "founders": { title: "For Founders", eyebrow: "For founders", h1: "Founder-led selling, without the busywork.", mock: "app", intro: "You know the product. MeetingMint helps you turn that into a repeatable outreach habit.",
    sections: [{ title: "Stop doing it all by hand", text: "Write your pitch once.", points: ["Customer profile", "Reusable offer"], mock: "buyers" }, { title: "Sound like you", text: "Short, direct drafts you can edit.", points: ["No filler", "You approve everything"], mock: "research" }, { title: "A back office for your pipeline", text: "Tasks and stages without a second tool.", points: ["Built-in CRM", "CSV export when you hire"], mock: "call" }], faqs: std, cta: ["Sell between everything else.", "Thirty focused minutes a day goes a long way."] },
  "use-cases/outbound": { title: "Cold Outbound", eyebrow: "Cold outbound", h1: "Outbound without a six-week setup.", mock: "buyers", intro: "Define, list, research, write and follow up in one place.",
    pains: { title: "Good outbound is hard to repeat.", items: [["Research takes ages", "Briefs shorten it."], ["Messages blur together", "Angles keep them specific."], ["Follow-ups slip", "Tasks keep them visible."]] },
    sections: [{ title: "From pitch to target profile", text: "Start from your own positioning.", points: ["Roles", "Industries"], mock: "buyers" }, { title: "Build one email, step by step", text: "Notes in, draft out, edits yours.", points: ["Brief", "Draft"], mock: "research" }], faqs: std, cta: ["Go from zero to outbound today.", "Free to start."] },
  "use-cases/inbound": { title: "Inbound Follow-up", eyebrow: "Inbound", h1: "Answer new leads while they still remember you.", mock: "call", intro: "Add inbound leads, draft a reply with their context, and book the next step.",
    sections: [{ title: "Context on arrival", text: "Record what they asked for in the notes.", points: ["Source", "Request"] }, { title: "A reply already drafted", text: "Edit and send.", points: ["Fast", "Personal"], mock: "research" }, { title: "Slow leads keep moving", text: "Set the next task before you close the tab.", points: ["Due dates", "Stages"], mock: "call" }], faqs: std, cta: ["Reply faster.", "Keep every lead in view."] },
  "use-cases/website-retargeting": { title: "Website Visitors", eyebrow: "Website visitors", h1: "Follow up on the interest your site creates.", mock: "app", intro: "Visitor identification is not built in. If your analytics tool names visiting companies, bring that list here and work it.",
    sections: [{ title: "Import the visiting accounts", text: "Use a CSV from your analytics provider.", points: ["Company", "Page viewed, in notes"] }, { title: "Match the message to the page", text: "Draft around what they looked at.", points: ["Pricing page", "Product page"], mock: "research" }], faqs: std, cta: ["Act while interest is fresh.", "Bring your visitor list."] },
  "use-cases/named-account-signals": { title: "Named Accounts", eyebrow: "Strategic accounts", h1: "Open more than one door into key accounts.", mock: "buyers", intro: "Track several contacts per company and give each a message that fits their role.",
    pains: { title: "Deep on a few, quiet on the rest.", items: [["One contact", "Add the whole buying group."], ["Scattered notes", "Search by company."], ["Same message", "Draft per role."]] },
    sections: [{ title: "Multithread on purpose", text: "Finance, operations and the daily user each hear what matters to them.", points: ["Role-based drafts", "Stage per person"], mock: "research" }], faqs: std, cta: ["Put your account list to work.", "Start with your top ten."] },
  "use-cases/run-your-day": { title: "Run Your Day", eyebrow: "Daily workflow", h1: "Make follow-through the default.", mock: "app", intro: "A single queue of what is due, so the important work does not depend on memory.",
    pains: { title: "The easiest job to skip.", items: [["Capture", "Write the task as you think of it."], ["Order", "Due dates sort the day."], ["Clear", "Tick off and move on."]] },
    sections: [{ title: "Open to a plan", text: "My Day shows what is next.", points: ["Open tasks", "Recent drafts", "Pipeline stages"], mock: "call" }], faqs: std, cta: ["Stop negotiating with your to-do list.", "Let the queue decide."] },
  "about": { title: "About Us", eyebrow: "About", h1: "Sellers should spend the day selling.", intro: "MeetingMint is a prospecting workspace built to cut the preparation between a seller and a conversation.",
    sections: [{ title: "What we build", text: "Tools for the work around the conversation.", points: ["Targeting", "Research", "Drafting", "Follow-up"] }, { title: "What we promise", text: "We aim to describe only what the product does.", points: ["You approve every message", "Your contacts export at any time", "Workspaces are isolated from each other"] }], faqs: std, cta: ["See it with your own list.", "Free to try."] },
  "why-meetingmint": { title: "Why MeetingMint", eyebrow: "Why MeetingMint", h1: "Too many tasks, too few conversations.", mock: "app", intro: "One record from target to meeting, so you are not copying context between tools.",
    sections: [{ title: "Tell it once", text: "Your profile and pitch feed every draft.", points: ["Consistent", "Editable"], mock: "buyers" }, { title: "Written for you to send", text: "From your own address.", points: ["Review first", "Your pitch"], mock: "research" }, { title: "One workspace", text: "Contacts, drafts and follow-ups together.", points: ["Tasks", "Stages"], mock: "call" }], faqs: std, cta: ["Start with 1,000 free credits.", "No card."] },
  "careers": { title: "Careers", eyebrow: "Careers", h1: "No open roles right now.", intro: "We are not hiring at the moment. Check back later.",
    sections: [{ title: "How we like to work", text: "Habits we intend to keep.", points: ["Write things down", "Ship small", "Talk to users"] }], faqs: [], cta: ["Try the product.", "It tells you more about us than a careers page."] },
};

const legal = (title: string, intro: string, sections: [string, string, string[]][]): Page => ({ title, eyebrow: "Draft: needs legal review before launch", h1: title, intro, sections: sections.map(([t, text, points]) => ({ title: t, text, points })), faqs: [], cta: ["Questions about your data?", "Use the demo form to reach us."] });

Object.assign(pages, {
  privacy: legal("Privacy Policy", "How MeetingMint handles information.", [["What we collect", "Information you give us.", ["Account email", "Workspace profile and pitch", "Contacts, tasks and drafts you create", "Demo requests"]], ["Who processes it", "Service providers that run the product.", ["Supabase for accounts and database", "Google Gemini for AI drafts you request", "Hostinger for hosting", "Your payment provider for billing"]], ["Your choices", "You stay in control.", ["Export contacts as CSV", "Ask us to delete your account"]]]),
  terms: legal("Terms of Service", "The rules for using MeetingMint.", [["Your account", "Keep your login secure.", ["You are responsible for activity in your workspace"]], ["Acceptable use", "Contact people lawfully.", ["Follow email and calling laws", "Honour opt-outs", "Only import data you may use"]], ["AI output", "Drafts can be wrong.", ["Review everything before sending"]]]),
  "do-not-sell": legal("Do Not Sell or Share My Information", "MeetingMint does not sell personal information.", [["Making a request", "Contact us to access or delete data.", ["Use the demo form and say it is a privacy request"]]]),
  "cookie-preferences": legal("Cookie Preferences", "We use only the cookies needed to keep you signed in.", [["Essential cookies", "Required for accounts. No advertising or analytics cookies are set.", ["Sign-in session"]]]),
});

export const useCaseSlugs = Object.keys(pages).filter((k) => k.startsWith("use-cases/"));

pages["compare"] = {
  title: "Compare", eyebrow: "Compare", h1: "One workspace, or a stack of tabs?", mock: "app",
  intro: "Many sellers combine a spreadsheet, a chat assistant, a CRM and a notes app. Here is an honest look at when that is fine and when MeetingMint helps.",
  sections: [
    { title: "Where the stack works", text: "If you contact a handful of people a month, the tools you have may be enough.", points: ["No new tool to learn", "Nothing to migrate"] },
    { title: "Where it breaks down", text: "As the list grows, context gets lost between tools.", points: ["Pitch pasted into every prompt", "Follow-ups held in memory", "Notes separated from drafts"], mock: "research" },
    { title: "What MeetingMint does not do", text: "Choose a different product if you need these today.", points: ["Parallel dialing", "Supplied emails and phone numbers", "Automatic sending and CRM sync"] },
  ],
  table: { title: "Side by side", head: ["Task", "Stitched-together tools", "MeetingMint"], rows: [
    ["Customer profile", "A document you maintain", "Generated from your pitch, kept with your data"],
    ["Contacts", "Spreadsheet", "Built-in CRM with stages"],
    ["Drafting", "Copy context into a chat window", "Profile and notes added automatically"],
    ["Call blocks", "Several tabs", "One queue with script and outcome buttons"],
    ["Follow-up", "Calendar or memory", "Dated tasks"],
  ] },
  faqs: [["Can I move my data out?", "Yes. Contacts export to CSV."], ["Is there a free plan?", "Yes, with 1,000 credits."]],
  cta: ["Try both and keep what works.", "The free plan costs nothing to test."],
};

for (const [key, [title, text, points]] of Object.entries<[string, string, string[]]>({"platform/prospecting":["Who prospecting is for","Anyone who has to create their own conversations.",["Founders finding first customers","Reps with a territory","Consultants and agencies"]],"platform/enrichment":["What good data looks like","A record is useful when you can act on it.",["A real name and current role","At least one way to reach them","A note on why they are listed"]],"platform/research":["Four kinds of draft","Pick what the moment needs.",["Customer profile","Account research brief","Cold email","Call script"]],"platform/crm":["Stages that mean something","Five stages, no setup meeting.",["New: not yet contacted","Contacted: waiting","Replied: in conversation","Booked: meeting set","Closed: finished either way"]],"dialer":["Calling responsibly","You are the caller, so the rules are yours to follow.",["Check local time","Respect do-not-call lists","Identify yourself","Honour opt-outs"]],"integrations":["Moving data in and out","Plain files that every tool understands.",["Export from your CRM, import here","Export from here whenever you like"]],"prospecting-reps":["A sample morning","One way to use the first hour.",["Review My Day","Generate scripts for the call list","Call, then log","Draft emails for non-answers"]],"founders":["When you hire your first rep","Hand over more than a spreadsheet.",["Customer profile","Pitch","Contact history and stages"]]})) pages[key].sections.push({ title, text, points });
