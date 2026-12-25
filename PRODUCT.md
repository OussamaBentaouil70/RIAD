# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The primary visitor is the person proposing, often a traveller planning from abroad, who wants to surprise their partner with a marriage proposal in Marrakech. They are usually comparing planners and deciding whether they can trust a local team with a secret, once-in-a-lifetime moment they cannot rehearse or supervise in person.

## Product Purpose
Marrakech Proposal is a luxury proposal and romantic-event planning service in Marrakech, led by Erica. The site exists to turn that visitor into an inquiry. Success is a submitted reservation request or a WhatsApp conversation. Both are equal primary actions.

## Positioning
A Marrakech-based planner with more than 10 years in luxury events and a local team, who handles the venue, suppliers, timing and surprise logistics on the ground. Locations a generic planner can't offer, such as Agafay Desert sunsets, private riads, rooftops, poolside villas, hot-air balloons at sunrise, and beaches in Agadir or Essaouira. Every proposal is bespoke and built around the couple's story.

## Operating Context
- Visitors often browse on a phone, from abroad, weeks ahead of the date. They then move to WhatsApp or email to plan.
- The service follows a 4-step process: Consultation, Design (a detailed itinerary), Secure (the date is confirmed by a 50% non-refundable deposit, and dates are not held without one), and The Proposal (the team sets up on the day).
- Inquiries arrive in a shared Gmail. The customer gets a confirmation email sent from marrakech@proposal-packages.com.

## Capabilities and Constraints
- Proposal types are Desert, Rooftop, Poolside, Hot Air Balloon, Beach and Custom. Each opens a detail view and can prefill the reservation form.
- Beyond proposals, the service also plans intimate elopements, destination weddings and other romantic celebrations, as a secondary offer.
- The reservation form requires name, email and phone, plus a message. It posts to /api/contact, a Cloudflare Pages Function, and redirects to /thankyou on success. WhatsApp is +212 715 083 758.
- The stack is React 18, Vite, Tailwind 3 and framer-motion, as a static site on Cloudflare Pages. The same codebase also runs the Barcelona site on another branch, so content stays city-specific.
- Google Tag Manager (GTM-NDXJVJNM) is on every page.
- Pricing is not published, because every package is bespoke.

## Brand Commitments
- The name is "Marrakech Proposal", and Erica is the named face of the service.
- The logo is in assets/logos/ (a full-colour version and a transparent one).
- The tone is warm, romantic, refined and personal ("I'm Erica…"), never pushy.

## Evidence on Hand
- Real client testimonials (3, in src/App.tsx). They are genuine and should be featured.
- Real photos of their own proposal setups: assets/Beyond Celebrations/Proposal subpage, assets/Featured Work, and the Elopement and Wedding subpages.
- Photos of Erica: assets/Who We Are/ (About me.png, Erica image.png).
- An FAQ with 6 questions: booking lead time, what's included, planning from abroad, photography, weather backup, and celebrations beyond proposals.
- There is no published pricing, press or awards. Do not invent any.

## Product Principles
1. Trust before romance. A visitor planning from abroad needs proof (real photos, real reviews, a named person, a clear process) before they will hand over the secret.
2. Two equal doors. The reservation form and WhatsApp are always within reach, and both are first-class.
3. Bespoke, not catalogue. The proposal types are starting points for the couple's own story, not fixed packages with prices.
4. Marrakech is the differentiator. Places and moments only this city offers carry the pitch.
