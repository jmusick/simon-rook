/**
 * Values shared by the Contact form (src/pages/contact.astro) and the Pages
 * Function behind it (functions/api/contact.ts), so the two can't drift.
 *
 * Plain constants only: the Function imports this file directly, so it must
 * not pull in anything Astro- or Workers-specific.
 */

/**
 * Per-field length caps. The form renders them as `maxlength` / `minlength`
 * and the Function enforces them. Lengths are JS string lengths (UTF-16 code
 * units), which is what `maxlength` counts too.
 */
export const CONTACT_LIMITS = {
	name: 100,
	/** RFC 5321 path limit. */
	email: 254,
	subject: 150,
	messageMin: 10,
	messageMax: 4000,
	/** Cloudflare's documented maximum Turnstile token length. */
	captchaToken: 2048,
} as const;

/**
 * The inbox contact-form mail is delivered to, unless the Function's
 * CONTACT_TO_EMAIL environment variable overrides it.
 *
 * Not published on the site: the Contact page routes everything through the
 * form, and shows this address only as a fallback when the form can't be
 * rendered (no Turnstile key configured).
 *
 * This mailbox is live. Keep it on the simonrook.com domain — don't substitute
 * a personal address, which would break the author-identity separation.
 */
export const CONTACT_INBOX = "hello@simonrook.com";
