// Server-only. Payment links are supplied through environment variables.
export const paymentLinks = (): Record<string, string | undefined> => ({
  starter: process.env.PAYMENT_LINK_STARTER,
  pro: process.env.PAYMENT_LINK_PRO,
  team: process.env.PAYMENT_LINK_TEAM,
});
