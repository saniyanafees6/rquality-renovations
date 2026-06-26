# R Quality Renovations — React SPA

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── main.jsx                   # App entry point
├── App.jsx                    # Router setup
├── styles/
│   └── globals.css            # CSS variables, reset, shared styles
├── data/
│   ├── services.js            # Service content
│   ├── portfolio.js           # Portfolio items + categories
│   └── testimonials.js        # Client testimonials
├── components/
│   ├── layout/
│   │   ├── Layout.jsx         # Wraps Navbar + Footer around pages
│   │   ├── Navbar.jsx         # Sticky nav with mobile menu
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   └── ui/
│       ├── Button.jsx         # Reusable button (link/anchor/button)
│       ├── Button.css
│       ├── SectionHeader.jsx  # Label + Title + Subtitle block
│       └── SectionHeader.css
└── pages/
    ├── Home/
    │   ├── Home.jsx           # Landing page with section previews
    │   ├── Home.css
    │   ├── Hero.jsx           # Full-screen hero with stats bar
    │   └── Hero.css
    ├── Services/
    │   ├── Services.jsx       # Full services page with why-us section
    │   ├── Services.css
    │   ├── ServiceCard.jsx    # Individual service card with detail list
    │   └── ServiceCard.css
    ├── Portfolio/
    │   ├── Portfolio.jsx      # Filterable photo gallery
    │   ├── Portfolio.css
    │   ├── PortfolioItem.jsx  # Single gallery item with hover overlay
    │   └── PortfolioItem.css
    ├── Testimonials/
    │   ├── Testimonials.jsx   # Reviews grid with stats bar
    │   ├── Testimonials.css
    │   ├── TestimonialCard.jsx
    │   └── TestimonialCard.css
    └── Contact/
        ├── Contact.jsx        # Phone, email, hours, service area
        └── Contact.css
```

## Customising Content

All content is in `src/data/` — edit those files to update services, portfolio images, and testimonials without touching any component code.

Update the phone number and email by searching for `416) 555-0198` and `rqualityrenovations@gmail.com` and replacing with the real details.
