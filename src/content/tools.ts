import type { ToolSlug } from "@/lib/tools";
type Info = { title: string; intro: string; guide: [string, string][]; faqs: [string, string][] };
export const toolInfo: Record<ToolSlug, Info> = {
  "spam-checker": { title: "Cold email spam checker", intro: "Paste a draft and see which wording and formatting could work against it.",
    guide: [["How the score works", "You start at 100. Points come off for pushy phrases, extra links, all-caps words, repeated exclamation marks and length."], ["Why mail lands in spam", "Sender reputation, authentication (SPF, DKIM, DMARC) and complaint rates matter more than any single word. Fix those first."], ["How much to send", "Raise volume slowly on a new domain and watch bounces and replies before adding more."]],
    faqs: [["Does a high score guarantee inboxing?", "No. It only reviews the text."], ["Is my text stored?", "No. It is checked in your browser."]] },
  "subject-line-tester": { title: "Cold email subject line tester", intro: "Grade a subject line for length, tone and honesty.",
    guide: [["What is graded", "Character count, word count, risky phrases, capitals, punctuation and fake reply prefixes."], ["How long is right", "Short enough to read on a phone: under 50 characters is a safe aim."], ["Patterns worth trying", "Name the problem, name their situation, or ask a narrow question."]],
    faqs: [["Does this predict open rates?", "No. Test with your own audience."], ["Is my text stored?", "No."]] },
  "phone-number-validator": { title: "Free phone number validator", intro: "Check a number's format and, for some US and Canadian area codes, the local time.",
    guide: [["What it checks", "Length and North American numbering rules, or basic international format."], ["What E.164 means", "A plus sign, country code and number with no spaces."], ["Calling hours", "Rules vary by country and state. Check the law that applies before you dial."]],
    faqs: [["Does it call the number?", "No."], ["Can it spot disconnected lines?", "No, that needs a carrier lookup."]] },
  "meddpicc-scorecard": { title: "MEDDPICC deal scorecard", intro: "Rate eight parts of a deal and see where the gaps are.",
    guide: [["What MEDDPICC is", "A qualification checklist covering metrics, buyer, criteria, process, paperwork, pain, champion and competition."], ["How to score", "Only mark Confirmed when the buyer has said or shown it."], ["Using the result", "Turn each gap into a question for your next meeting."]],
    faqs: [["Is a low score a lost deal?", "No. It shows what you have not learned yet."], ["Is my data saved?", "No."]] },
  "mutual-action-plan": { title: "Mutual action plan builder", intro: "Pick a signature date and work backwards to dated steps.",
    guide: [["What it is", "A shared timeline of what each side does before signing."], ["When to share it", "Once the buyer agrees the problem is worth solving."], ["Making it stick", "Give every step an owner and adjust dates together."]],
    faqs: [["Can I export it?", "Use print and save as PDF."], ["Are the gaps fixed?", "They are typical defaults. Adjust to your cycle."]] },
};
