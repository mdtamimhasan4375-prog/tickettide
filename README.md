# TicketTide — Event Ticketing Platform

A complete event-ticketing website: discover concerts, sports, theatre, festivals, comedy,
conferences, exhibitions, film and workshops across Bangladesh; pick exact seats on a live
seat map; check out with promo codes and a seat-hold timer; manage e-tickets with QR codes,
transfers and refunds from a personal dashboard; and publish your own event as an organizer.

## Pages
- `index.html` — hero search, categories, trending & upcoming events, venues, testimonials
- `events.html` — search, category chips, city filter, price slider, sorting
- `event.html` — event detail, line-up, interactive seat map (VIP/Premium/Standard zones)
- `checkout.html` — cart, 10-minute seat hold, promo codes (TIDE10, FIRST15, STUDENT20), payment form
- `dashboard.html` — my tickets with QR codes, transfer/cancel, wishlist, profile settings
- `venues.html` — partner venues with search and city filter
- `organizers.html` — pricing, payout calculator, create-and-publish event form with live preview
- `about.html`, `contact.html`, `faq.html` — company, support form, accordion FAQ
- `login.html`, `signup.html`, `forgot.html` — full account system

## Notes
- Static HTML/CSS/JS, no build step. Open `index.html` or serve the folder.
- Accounts, cart, orders, wishlist and organizer events persist in `localStorage`.
- Passwords are stored only as salted hashes in the browser; card details are never stored.
- All photography is from Pexels under the Pexels License — see `images/SOURCES.md`.
