# Product

<!-- impeccable:product-schema 1 -->

This is a public repository. Everything below is already public on the live
site or in this repo's README and AGENTS.md. Editorial context (audience
research, voice briefs, unannounced work) lives in the private workspace named
in [AGENTS.md](AGENTS.md) and must not be copied here.

## Platform

web

## Users

Primary: adults who are conscientious and analytical, take things seriously,
and have noticed that taking things seriously has started to cost them
decisions. They overthink conversations, choices, work and relationships, and
often mistake repeated thought for responsible preparation. No prior knowledge
of philosophy is assumed. They typically arrive wanting to judge whether the
book addresses their problem and whether the author can be trusted with it.

Secondary: press, rights enquiries, and readers writing in after reading, all
of whom use the Contact form.

## Product Purpose

The author site for Simon Rook, who writes practical philosophy (Stoicism
first) for people who think too much. Its main job is to let a reader
understand the current book well enough to decide, then send them to the
retailer: a click-through to the book's retailer page is the success measure.
Establishing the author and method as credible supports that job and serves
press and rights enquiries second.

The site is a growing author home, not a single-book page: more titles are
expected, and design work should plan for a catalogue. Don't name or hint at
any title that isn't listed in `src/data/books.ts`.

## Positioning

Philosophy applied to one specific problem: what a thoughtful person should do
when careful thinking stops producing answers. Every book starts from a
recognisable modern situation rather than an ancient quotation, introduces one
idea at a time in plain language, says what that idea does *not* mean, and ends
each chapter with something to do the same day. Sources are checked against
named editions, and modern applications are labelled as adaptations rather
than presented as what a Stoic said.

## Operating Context

- Current title: *The Stoic Mind for Overthinkers*, a Kindle ebook (published
  August 14, 2026), sold on Amazon. Amazon Kindle is the one retailer and the
  primary call to action.
- The author's live social profiles (X, Facebook, Instagram, TikTok) and the
  Amazon listing link to the site; search and shared links are the other
  likely entry points (traffic sources aren't recorded here).
- Routes: Home, Books, one detail page per book, About, Contact, Privacy
  policy, 404.

## Capabilities and Constraints

- Static Astro site on Cloudflare Pages; the only server code is the Contact
  form's Function. No other server runtime, API routes or client-side data
  fetching.
- Book facts come from `src/data/books.ts` and must match the book sources;
  adding a title is appending a `Book`, so every page must work for one title
  and for many.
- The reader note is quoted verbatim and appears on any page or card that
  describes book content. The topic is health-adjacent: philosophical benefits
  are never phrased as treatment promises.
- Analytics consent is opt-in and strict. Any new third-party script, embed,
  font or newsletter means updating the privacy policy and CSP in the same
  change. Fonts are self-hosted.
- No email address is published; Contact routes everything through the form.
- Retailer links are plain links, not affiliate links.
- Not built, deliberately: an email list (the privacy policy says none
  exists). The current scope is a lean author site.

## Brand Commitments

- Name: Simon Rook. Tagline: "Practical philosophy for people who think too
  much."
- Voice, as published: calm, warm and precise; plain language and clean
  distinctions; serious without being academic or inspirational.
- The About page is about the work (method, audience, boundaries), not
  biography. No invented life details, credentials, anecdotes or testimonials.
- Published boundaries: no Stoicism-as-suppression, no medical or therapeutic
  promises, calm is not the point, no politics, no religious framing, no
  inspirational quote collecting.
- The site and the current book are meant to read as one object; the book
  cover is the existing visual reference (see the Design section of
  [README.md](README.md)).

## Evidence on Hand

- Book cover: `src/assets/stoic-mind-cover.png`; share card
  `src/assets/stoic-mind-og.png`; site share image `public/og.png`.
- Book copy: description, eight reader promises, the "What's inside" intro,
  full part and chapter structure, a pull quote from the introduction, word
  count and the reader note, all in `src/data/books.ts`.
- About-page copy on method, audience and boundaries.
- Stand-ins, not designed assets: the favicon and apple-touch icon (a
  generated "SR" monogram) and the share images (composited from the cover).
- Absent, and must not be fabricated: reviews, ratings, testimonials, press
  quotes, sales figures, awards, author photograph, biography, credentials, an
  Amazon author page, and Goodreads or BookBub profiles (the slots in
  `src/config/site.ts` are placeholders).

## Product Principles

1. The reader's problem comes first. Pages open on the situation the reader is
   in, not on the author or on ancient philosophy.
2. Earn the click with substance. Real contents, real promises and the
   method do the persuading; nothing is inflated or invented.
3. Honest about limits. The reader note and the "what these books won't do"
   boundaries are part of the product, not fine print.
4. Ready for more titles. Every surface works for one book today and a
   catalogue tomorrow.
5. Quiet about the reader's data. No tracking before consent, no third parties
   beyond what the privacy policy names.

## Accessibility & Inclusion

The October 12, 2026 technical audit (`docs/audits/2026-10-12.md`) checks the
site against WCAG 2.2 AA, and its findings are tracked as GitHub issues. Hold
new work to the same standard, including text contrast, not relying on color
alone, and reflow at 320 CSS pixels. The readership is anxious and
over-careful by definition, so copy and interaction should be calm,
predictable and free of pressure tactics.
