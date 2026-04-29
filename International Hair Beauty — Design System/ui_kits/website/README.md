# Website UI Kit

Public-facing marketing site for International Hair Beauty Parlor. Three core screens included:

- **Home** — Hero, featured services, offers strip, testimonial, footer.
- **Services** — Filterable category grid of all services with prices and durations.
- **Booking** — 3-step appointment flow ending in WhatsApp confirmation handoff.

## Files
- `index.html` — entry point with view switcher
- `Icon.jsx` — Lucide-style inline icon component
- `Navbar.jsx` — sticky navbar (transparent over hero, white on scroll)
- `Hero.jsx` — full-bleed dark hero with editorial portrait card
- `Sections.jsx` — ServiceCard, ServicesSection, OffersStrip, Testimonials, Footer, WhatsAppFAB
- `Pages.jsx` — BookingForm, ServicesPage

## Design notes
- Navbar transitions between transparent/white on scroll.
- Hero uses a soft gradient placeholder where the editorial photograph would go.
- Service cards are color-coded by audience (Ladies = soft pink, Gents = charcoal/black, Package = gold).
- Floating WhatsApp button bottom-right, gentle pulse every 5s.
- Booking has 3 steps: identity → service & time → confirmation.
