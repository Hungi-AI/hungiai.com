/**
 * Facts about the company behind Hungi that every page shows the same way (startup programs check that the site,
 * the legal pages and the application name the same operator, founder and contact).
 *
 * The operator is xDev, as on the terms and privacy pages ("Hungi by xDev").
 */
export const OPERATOR = "xDev";

/** The public contact address. It must receive mail (iCloud+ custom domain) before the site goes live with it. */
export const CONTACT_EMAIL = "hello@hungiai.com";

/**
 * The founder shown in the About section. An empty name renders a visible placeholder and fails the output check
 * (scripts/check-out.mjs), so the site cannot be deployed without it.
 */
export const FOUNDER: { name: string; linkedin: string; photo?: string } = { name: "", linkedin: "" };
