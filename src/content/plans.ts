export const plans = [
  { id: "free", name: "Free", price: 0, credits: 1000, seats: 1, blurb: "To try MeetingMint before you commit.",
    features: ["1,000 one-time credits", "Customer profile builder", "Research briefs and drafting", "Built-in CRM, tasks and call queue", "CSV import and export", "No card required"] },
  { id: "starter", name: "Starter", price: 47, credits: 3000, seats: 1, blurb: "For one person starting regular outreach.",
    features: ["Everything in Free", "3,000 credits per paid month", "One seat"] },
  { id: "pro", name: "Pro", price: 57, credits: 6000, seats: 1, blurb: "For one person with a bigger list.",
    features: ["Everything in Starter", "6,000 credits per paid month", "One seat"] },
  { id: "team", name: "Team", price: 97, credits: 15000, seats: 3, blurb: "For a small team selling together.",
    features: ["Everything in Pro", "15,000 shared credits per paid month", "Up to 3 seats", "Shared contacts, tasks and drafts"] },
] as const;

export type PlanId = (typeof plans)[number]["id"];
export const creditCosts = { profile: 20, research: 10, email: 5, script: 5 } as const;
export type AiTask = keyof typeof creditCosts;
