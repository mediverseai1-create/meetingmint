// Server-only. Payment links are supplied through environment variables.
export const paymentLinks = (): Record<string, string | undefined> => ({
  pro_monthly: process.env.PAYMENT_LINK_PRO_MONTHLY,
  pro_annual: process.env.PAYMENT_LINK_PRO_ANNUAL,
  team_monthly: process.env.PAYMENT_LINK_TEAM_MONTHLY,
  team_annual: process.env.PAYMENT_LINK_TEAM_ANNUAL,
});
