export const posts = [
  { slug: "write-a-profile-you-can-use", category: "Prospecting", title: "Write a customer profile you will actually use", summary: "Four questions that turn a vague market into a short list.",
    body: [["Start with who paid", "Look at your last wins. Note the industry, size, the person who signed and what pushed them to act. Patterns in real deals beat guesses about the market."], ["Name the trigger", "A profile without timing is a directory. Write down what changes at a company shortly before it needs you: a new leader, a hiring burst, a new market."], ["Say who is out", "Exclusions save more time than inclusions. List the company types that stall or churn."], ["Revisit monthly", "Replies tell you where you were wrong. Edit the profile and your next list improves."]] },
  { slug: "cold-email-under-100-words", category: "Email", title: "A cold email that fits on one phone screen", summary: "Reason, problem, question. Then stop.",
    body: [["Open with their situation", "One true observation about their company or role. If you cannot find one, say why you picked their segment."], ["Name one problem", "Choose the problem most likely to matter to this person and leave the others for later."], ["Ask a small question", "An easy yes or no beats a calendar link in a first message."], ["Check before sending", "Read it aloud. Cut every sentence that is about you and does not help them decide."]] },
  { slug: "a-call-block-that-finishes", category: "Cold calling", title: "How to run a call block you will finish", summary: "Prepare once, dial in order, write up as you go.",
    body: [["Prepare the queue first", "Separate research from dialling. Switching between them is what makes calling feel slow."], ["Use a short opener", "Say who you are, why you are calling and ask for a moment. Honesty travels further than a trick."], ["Log immediately", "Mark the outcome before the next dial so follow-ups are never reconstructed from memory."], ["Respect the clock", "Check the prospect's local time and the calling rules that apply to them."]] },
];

export const prompts: [string, string][] = [
  ["Cold introduction email", "Write an email under 100 words to [role] at [company type]. Our offer: [offer]. Their likely problem: [problem]. End with one yes/no question. Do not invent facts."],
  ["Follow-up after silence", "Write a 50-word follow-up to my earlier note about [topic]. Add one useful idea. No guilt or pressure."],
  ["Follow-up after a call", "Summarise these call notes into a short recap with agreed next steps: [notes]."],
  ["Referral request", "Ask [contact] for an introduction to [name or role] at [company]. Make saying no easy."],
  ["Connection request", "Write a connection note under 200 characters to [name] mentioning [shared context]."],
  ["Direct message", "Write a three-sentence message to [role] about [problem], ending in a question."],
  ["Inbound reply", "Reply to this enquiry, answer what you can from [facts], and propose two times: [enquiry]."],
  ["Warm re-engagement", "Write to a past contact. Last spoke about [topic]. What changed since: [change]."],
  ["Cold call script", "Write an opener, reason for calling, one discovery question and a close for [role]. Offer: [offer]."],
];
