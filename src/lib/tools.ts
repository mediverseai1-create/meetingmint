// Deterministic scoring used by the free tools.
export const spamWords = ["free", "guarantee", "act now", "urgent", "risk-free", "winner", "cash", "click here", "limited time", "100%", "no obligation", "buy now", "cheap", "congratulations", "offer expires"];

export function checkSpam(text: string) {
  const t = text.toLowerCase();
  const hits = spamWords.filter((w) => t.includes(w));
  const links = (text.match(/https?:\/\//g) ?? []).length;
  const shouting = (text.match(/\b[A-Z]{4,}\b/g) ?? []).length;
  const bangs = (text.match(/!/g) ?? []).length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const notes = [
    ...hits.map((h) => `Risky phrase: “${h}”`),
    links > 1 ? `${links} links. Keep to one at most.` : "",
    shouting ? `${shouting} word(s) in all capitals.` : "",
    bangs > 1 ? "Too many exclamation marks." : "",
    words > 150 ? "Over 150 words. Cold email works better short." : "",
  ].filter(Boolean);
  const score = Math.max(0, 100 - hits.length * 10 - Math.max(0, links - 1) * 8 - shouting * 6 - Math.max(0, bangs - 1) * 5 - (words > 150 ? 10 : 0));
  return { score, notes };
}

export function checkSubject(s: string) {
  const words = s.trim() ? s.trim().split(/\s+/).length : 0;
  if (!words) return { score: 0, notes: ["Enter a subject line."] };
  const base = checkSpam(s);
  const notes = [...base.notes];
  let score = base.score;
  if (s.length > 50) { score -= 15; notes.push("Over 50 characters; phones may cut it off."); }
  if (words > 7) { score -= 10; notes.push("Aim for seven words or fewer."); }
  if (words < 2) { score -= 10; notes.push("One word rarely says enough."); }
  if (/^(re|fwd):/i.test(s)) { score -= 20; notes.push("Fake reply or forward prefixes cost trust."); }
  return { score: Math.max(0, score), notes };
}

const zones: Record<string, string> = { "212": "America/New_York", "305": "America/New_York", "404": "America/New_York", "617": "America/New_York", "312": "America/Chicago", "214": "America/Chicago", "512": "America/Chicago", "303": "America/Denver", "602": "America/Phoenix", "213": "America/Los_Angeles", "415": "America/Los_Angeles", "206": "America/Los_Angeles", "416": "America/Toronto", "604": "America/Vancouver" };

export function checkPhone(raw: string): { valid: boolean; e164?: string; zone?: string } {
  const digits = raw.replace(/\D/g, "");
  const plus = raw.trim().startsWith("+");
  if (plus && !digits.startsWith("1")) return /^[1-9]\d{7,14}$/.test(digits) ? { valid: true, e164: `+${digits}` } : { valid: false };
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(national)) return { valid: false };
  return { valid: true, e164: `+1${national}`, zone: zones[national.slice(0, 3)] };
}

export const meddpicc = ["Metrics", "Economic buyer", "Decision criteria", "Decision process", "Paper process", "Identified pain", "Champion", "Competition"];
export const toolSlugs = ["spam-checker", "subject-line-tester", "phone-number-validator", "meddpicc-scorecard", "mutual-action-plan"] as const;
export type ToolSlug = (typeof toolSlugs)[number];
