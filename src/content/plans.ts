export const plans = [
  { id: "free", name: "Free", monthly: 0, annual: 0, credits: 1000, blurb: "To try MeetingMint before you commit.",
    features: ["1,000 one-time credits", "Customer profile builder", "Research briefs and drafting", "Built-in CRM, tasks and call queue", "CSV import and export", "No card required"] },
  { id: "pro", name: "Pro", monthly: 49, annual: 41, credits: 5000, blurb: "For one person building their own pipeline.",
    features: ["Everything in Free", "5,000 credits every month", "Call queue and outcome logging", "Save 17% paying annually"] },
  { id: "team", name: "Team", monthly: 150, annual: 125, credits: 15000, blurb: "For two or more people selling together.",
    features: ["Everything in Pro, per seat", "15,000 credits per seat monthly", "One shared credit pool", "Shared contacts, tasks and drafts", "Two-seat minimum"] },
] as const;

export const creditCosts = { profile: 20, research: 10, email: 5, script: 5 } as const;
export type AiTask = keyof typeof creditCosts;
