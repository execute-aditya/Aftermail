# ✉ Aftermail

**Send a letter to the future.**

Aftermail is a concept landing page for a time-capsule letter service that lets you write a message today and have it delivered years into the future — to yourself or someone you love.

![Status](https://img.shields.io/badge/status-landing%20page-gold)
![Tech](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-blueviolet)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🌙 Preview

A dark, moody, atmospheric landing page with:

- Floating golden particle system
- Animated 3D envelope with rotating time rings
- Scroll-triggered reveal animations
- Auto-rotating testimonial carousel
- Animated stat counters
- Fully responsive design (mobile → desktop)

---

## 🗂 Project Structure

```
aftermail/
├── index.html      # Page structure & semantic markup
├── style.css       # Design system, layout, animations
├── script.js       # Particles, counters, carousel, interactions
└── README.md
```

No build tools. No frameworks. No dependencies. Just open `index.html` in a browser.

---

## 🚀 Getting Started

1. **Clone or download** the project
2. **Open** `index.html` in any modern browser

```bash
# or serve locally if you prefer
npx serve .
```

That's it.

---

## 🎨 Design System

### Color Palette

| Token                | Value                          | Usage                    |
| -------------------- | ------------------------------ | ------------------------ |
| `--color-bg-deep`    | `#07060b`                      | Page background          |
| `--color-bg-card`    | `#16132a`                      | Card surfaces            |
| `--color-accent-primary` | `#c8a254`                  | Gold accent, CTAs        |
| `--color-text-primary` | `#f0ece4`                    | Headings, body text      |
| `--color-text-secondary` | `#a09baf`                  | Descriptions, subtitles  |
| `--color-text-muted` | `#6b6580`                      | Metadata, labels         |

### Typography

| Role    | Font                  | Weight    |
| ------- | --------------------- | --------- |
| Display | Cormorant Garamond    | 300–700   |
| Body    | Inter                 | 300–600   |

Both loaded from Google Fonts.

### Spacing Scale

Uses CSS custom properties: `--space-xs` (0.25rem) through `--space-5xl` (8rem).

---

## 📐 Page Sections

| #  | Section         | Description                                                                 |
| -- | --------------- | --------------------------------------------------------------------------- |
| 1  | **Navigation**  | Fixed navbar with scroll-triggered backdrop blur                            |
| 2  | **Hero**        | Headline, subtitle, CTA buttons, animated stats, floating envelope scene   |
| 3  | **How It Works**| Three-step flow with connector lines: Write → Choose → Delivered            |
| 4  | **Features**    | 6 cards — Vault, Delivery, Media, Guardian, Legacy, Milestones             |
| 5  | **Stories**     | Auto-rotating testimonial carousel (3 stories, 5s interval)                |
| 6  | **Pricing**     | 3 tiers — Spark (Free), Keeper ($9), Legacy ($29)                          |
| 7  | **CTA**         | Email signup with animated submit feedback                                 |
| 8  | **Footer**      | Links, brand, closing tagline                                              |

---

## ✨ Interactions & Animations

| Feature                | Implementation                                                |
| ---------------------- | ------------------------------------------------------------- |
| **Particle system**    | Canvas-based, ~80 amber particles with drift & fade           |
| **Stat counters**      | IntersectionObserver triggers eased count-up animation         |
| **Scroll reveal**      | Elements fade in with staggered delays on viewport entry       |
| **Stories carousel**   | Auto-advances every 5s, manual nav resets the timer            |
| **Envelope float**     | CSS keyframe with gentle rotation and vertical bob             |
| **Time rings**         | 3 concentric rings rotating at different speeds                |
| **Stamp year**         | JS cycles through future years (2030–2089) every 3s            |
| **Form feedback**      | Submit triggers "Letter incoming..." → "Check your inbox" flow |
| **Navbar**             | Gains backdrop-blur and border after 50px scroll               |

---

## 📱 Responsive Breakpoints

| Breakpoint   | Changes                                                        |
| ------------ | -------------------------------------------------------------- |
| `≤ 1024px`   | Hero stacks vertically, pricing goes single-column             |
| `≤ 768px`    | Nav collapses to hamburger, steps stack, features single-col   |
| `≤ 480px`    | Tighter spacing, smaller hero text                             |

---

## 🛠 Customization

### Change the accent color

Update `--color-accent-primary` in `:root` inside `style.css`. All gold tones, glows, and borders derive from this single token.

### Add more stories

Duplicate a `.story-card` block in the HTML and add a matching `.story-nav-btn`. The JS auto-detects the count.

### Adjust particle density

In `script.js`, modify the count formula inside `initParticles()`:

```js
const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
```

Lower the divisor for more particles, raise it for fewer.

---

## 📄 License

MIT — use it however you like.

---

<p align="center">
  <em>"Some messages are worth waiting for."</em>
</p>
