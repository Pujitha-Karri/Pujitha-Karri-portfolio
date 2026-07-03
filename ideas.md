# Design Philosophy: Karri Pujitha Portfolio

## Chosen Approach: Premium Developer Minimalism

**Design Movement**: Modern developer-focused design inspired by Vercel, Linear, and Stripe. Clean, purposeful, and recruiter-friendly.

**Core Principles**:
1. **Clarity Over Decoration** — Every element serves a purpose. No visual noise.
2. **Subtle Depth** — Glassmorphism cards, soft borders, and gentle glow effects create dimension without distraction.
3. **Professional Restraint** — Dark theme with blue/cyan accents conveys technical sophistication without cyberpunk excess.
4. **Spacious Hierarchy** — Generous whitespace and strong visual hierarchy guide the recruiter's eye to key information.

**Color Philosophy**:
- **Background**: Deep navy (`oklch(0.141 0.005 285.823)`) and black — professional, focused, reduces eye strain
- **Accents**: Blue (`#3b82f6`) and cyan (`#06b6d4`) — technical, modern, trustworthy
- **Cards**: Subtle elevation with `bg-card` and soft borders — glassmorphism aesthetic
- **Text**: Light gray/white for contrast and readability

**Layout Paradigm**:
- Single-page with smooth scroll navigation
- Sticky navbar with active section indicator
- Asymmetric section layouts (not centered grids)
- Hero section with animated rotating text
- Project cards in a responsive grid
- Masonry-style gallery for photos

**Signature Elements**:
1. **Animated Rotating Text** — Hero section with smooth text rotation (Software Developer → Full Stack → Flutter → Problem Solver)
2. **Glassmorphism Cards** — Subtle blur, soft borders, gentle glow on hover
3. **Active Navigation Indicator** — Smooth underline animation on navbar

**Interaction Philosophy**:
- Smooth scroll behavior
- Gentle hover effects on interactive elements
- Fade-in animations on scroll (respect `prefers-reduced-motion`)
- Card elevation on hover
- Restrained, purposeful motion

**Animation Guidelines**:
- Fade-in on scroll (100-200ms)
- Hover effects: scale 1.02, shadow increase (150ms ease-out)
- Navigation indicator: smooth width/position transition (300ms)
- Rotating text: smooth fade between items (400ms)
- Respect `prefers-reduced-motion` for all animations

**Typography System**:
- **Display Font**: Bold, modern sans-serif for headings (Poppins or similar)
- **Body Font**: Clean, readable sans-serif (Inter or similar)
- **Hierarchy**: 
  - H1: 3.5rem (hero name)
  - H2: 2.25rem (section titles)
  - H3: 1.5rem (subsection titles)
  - Body: 1rem (default text)
  - Small: 0.875rem (metadata, captions)

**Brand Essence**:
*A skilled Computer Science student building practical software solutions through thoughtful engineering and continuous learning.*

**Personality**: Technical, Approachable, Growth-Focused

**Brand Voice**:
- Headlines: Direct, action-oriented, no hype
- CTAs: Clear, purposeful ("View Projects", "Download Resume", "Contact Me")
- Microcopy: Professional but warm, no generic filler

Example lines:
- "Building practical software solutions through continuous learning, thoughtful engineering, and hands-on development."
- "Computer Science and Engineering student exploring full stack development, mobile applications, and AI-powered solutions."

**Logo/Wordmark**:
- Minimalist mark: Bold geometric symbol (perhaps stylized initials "KP" or a code bracket symbol)
- Transparent background, works at any size
- Primary color: Blue (`#3b82f6`)

**Signature Brand Color**: Blue (`#3b82f6`) — technical, modern, trustworthy

---

## Content Structure

- **Hero**: Name, rotating titles, tagline, CTA buttons, social links
- **About**: Bio, profile chips (B.Tech CSE, CMR University, Class of 2026, Bengaluru)
- **Skills**: 7 expandable skill categories (Programming, Frontend, Backend, Mobile, AI/ML, Databases, Tools)
- **Projects**: 5 featured projects + other projects (with verified tech stacks only)
- **Experience**: 3 internships with verified details
- **Achievements**: Chancellor's List, NPTEL, IEEE Publication, Project Expo, Hackathons
- **Certifications**: NPTEL, internship certificates, technical certifications
- **Gallery**: "Journey in Frames" — masonry grid of real photos with filters
- **Contact**: Email, LinkedIn, GitHub with direct action buttons
- **Footer**: Minimal footer with social links

---

## Implementation Notes

- **No invented details** — All content is verified from provided documents
- **Placeholder system** — For missing assets/details, use clean data placeholders in `portfolio.ts`
- **Responsive design** — Mobile-first approach, tested on desktop and mobile
- **Performance** — Lazy-loaded images, minimal dependencies, semantic HTML
- **Accessibility** — Keyboard navigation, semantic HTML, alt text for images, respects `prefers-reduced-motion`
