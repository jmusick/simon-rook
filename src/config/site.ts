import pkg from "../../package.json";
import { FEATURED_BOOK, primaryRetailer } from "../data/books";

/** Sourced from package.json — bump the version there (and tag the release to match) to update this everywhere. */
export const SITE_VERSION: string = pkg.version;

/**
 * Single source of truth for the public origin. `site` in astro.config.mjs and
 * the `Sitemap:` line in public/robots.txt must match this — nothing else in
 * the codebase hardcodes a URL.
 */
export const SITE_URL = "https://simonrook.com";
export const SITE_NAME = "Simon Rook";
export const SITE_ROLE = "Author";
export const SITE_TAGLINE = "Practical philosophy for people who think too much.";

/**
 * Google Analytics 4 measurement ID.
 *
 * Set to null to remove analytics from the site entirely — Layout.astro then
 * renders no consent banner and the footer drops its "Cookie choices" link.
 * The tag itself is loaded only by CookieConsent.astro after Accept, and never
 * in `astro dev` (see ANALYTICS_ID below).
 *
 * This is third-party tracking, so src/pages/privacy-policy.astro describes it.
 * Changing or removing it means updating that page in the same commit.
 */
export const GA_MEASUREMENT_ID: string | null = "G-44NBWJRNW2";

/**
 * The ID actually handed to the loader. Null in `astro dev` so local page views
 * never reach the property — the consent banner still renders there so it can be
 * worked on, it just has nothing to load when accepted.
 */
export const ANALYTICS_ID: string | null = import.meta.env.PROD ? GA_MEASUREMENT_ID : null;

/**
 * Cloudflare Turnstile site key for the contact form.
 *
 * Committed rather than build-variable-only, deliberately. It is public by
 * definition — it ships in the page HTML — so there is nothing to protect, and
 * relying on a build-time environment variable proved fragile: the first
 * production deploy silently rendered no form because the Pages build container
 * didn't see it. A committed default cannot fail that way.
 *
 * PUBLIC_TURNSTILE_SITE_KEY still overrides it, so another deployment can point
 * at a different widget without a code change. The matching *secret* is a Pages
 * secret and must never appear here.
 */
export const TURNSTILE_SITE_KEY: string =
	import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAER2-SZgdP9MmAij";

export const SITE_DESCRIPTION =
	"Simon Rook writes practical philosophy for thoughtful people who overthink. " +
	"Author of The Stoic Mind for Overthinkers.";

/**
 * Social, retailer, and reader-platform profiles.
 *
 * Entries with `href: null` are skipped everywhere (header, footer, About), so
 * the site renders clean today and lights up the moment a URL is pasted in.
 * Don't special-case a missing link elsewhere — just fill in the `href`.
 *
 * Order is deliberate and shared by every surface that renders these: the links
 * that lead to a book come first, then social by where posting actually happens,
 * then the rest. The row is icon-only, so attention falls off fast after the
 * first few — put a dead account last rather than in an early slot.
 *
 * PLACEHOLDER: the Goodreads and BookBub slots are listed so they're ready, not
 * because those profiles have been claimed. Claim the handles before filling
 * these in. There is no Amazon *author* page link yet either — the Amazon entry
 * below points at the featured book instead (see its comment).
 */
export interface SocialLink {
	label: string;
	href: string | null;
	icon: string;
	/**
	 * Whether this URL is a page *about the author*, and so belongs in the
	 * homepage Person JSON-LD's `sameAs`. Defaults to true; set false for links
	 * that are about a book instead. Doesn't affect rendering — the icon shows
	 * either way.
	 */
	isProfile?: boolean;
}

export const SOCIALS: SocialLink[] = [
	/**
	 * Derived from the featured book's primary retailer rather than hardcoded, so
	 * this can't drift from src/data/books.ts. Note this is a book product page,
	 * not an Amazon author page — swap in the author page once one exists, which
	 * is also when this should stop reading from the book data.
	 */
	{
		label: `${FEATURED_BOOK.title} on Amazon`,
		href: primaryRetailer(FEATURED_BOOK)?.href ?? null,
		icon: "simple-icons:amazon",
		isProfile: false,
	},
	{ label: "Goodreads", href: null, icon: "simple-icons:goodreads" },
	{
		label: "Instagram",
		href: "https://www.instagram.com/simonrookauthor/",
		icon: "simple-icons:instagram",
	},
	{
		label: "TikTok",
		href: "https://www.tiktok.com/@simon.rook.author",
		icon: "simple-icons:tiktok",
	},
	{
		label: "Facebook",
		href: "https://www.facebook.com/people/Simon-Rook/61593557754535/",
		icon: "simple-icons:facebook",
	},
	{ label: "X", href: "https://x.com/SimonRookAuthor", icon: "simple-icons:x" },
	{ label: "BookBub", href: null, icon: "simple-icons:bookbub" },
];

export const ACTIVE_SOCIALS = SOCIALS.filter(
	(s): s is SocialLink & { href: string } => s.href !== null,
);

/** The subset of ACTIVE_SOCIALS valid as schema.org `Person.sameAs`. */
export const PROFILE_URLS = ACTIVE_SOCIALS.filter((s) => s.isProfile !== false).map(
	(s) => s.href,
);

/**
 * The author's X handle ("@SimonRookAuthor") for `twitter:site` /
 * `twitter:creator`, read off the X entry in SOCIALS so the two can't drift.
 * Null (and the tags omitted) while that entry has no URL.
 */
const xHref = ACTIVE_SOCIALS.find((s) => s.icon === "simple-icons:x")?.href;
export const X_HANDLE: string | null = xHref
	? `@${new URL(xHref).pathname.replace(/^\/+|\/+$/g, "")}`
	: null;

/**
 * Stable JSON-LD node IDs. Every page that mentions the author or the site
 * points at these, so search engines see one Person and one WebSite rather than
 * a separate, unlinked node per page.
 */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** The author as a schema.org Person — the full node, emitted on Home and About. */
export const PERSON_SCHEMA = {
	"@type": "Person",
	"@id": PERSON_ID,
	name: SITE_NAME,
	url: `${SITE_URL}/`,
	jobTitle: SITE_ROLE,
	description: SITE_DESCRIPTION,
	// Only emitted once at least one profile URL is filled in above.
	...(PROFILE_URLS.length > 0 && { sameAs: PROFILE_URLS }),
};

/** A reference to PERSON_SCHEMA for use elsewhere (a book's `author`, etc.). */
export const PERSON_REF = { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME };
