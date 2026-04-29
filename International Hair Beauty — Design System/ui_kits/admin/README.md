# Admin Dashboard UI Kit

Owner-facing admin GUI for managing the salon. Three core screens included as live previews:

- **Dashboard** — Stat cards (today's bookings, pending, monthly, revenue), recent appointments table, today's schedule sidebar, active-offers panel.
- **Appointments** — Filterable + exportable bookings table with status pills, gender pills, and inline WhatsApp links.
- **Services** — Catalog grid with featured flag, active toggle, price + duration, color-coded by audience.

Other modules (Offers, Staff, Gallery, Testimonials, Blog, Messages, Settings) follow the same layout pattern and reuse `Sidebar`, `Topbar`, `StatCard`, and the table/card primitives.

## Files
- `index.html` — entry with view switcher
- `AdminComponents.jsx` — Sidebar, Topbar, StatCard, Dashboard, AppointmentsTable, ServicesAdmin

## Design notes
- Sidebar is dark (`--ihb-black`) with gold accent for the active item; counts shown as deep-pink badges.
- Tables use cream header, soft 1px borders, status pills with leading dot. Mono font for reference numbers.
- Stat cards have a 2px top border in a category accent — gold for revenue/bookings, warning for pending, deep pink for ladies-volume.
- Service cards in admin are colour-coded by audience via the left 3px border (pink-deep = Ladies, charcoal = Gents).
