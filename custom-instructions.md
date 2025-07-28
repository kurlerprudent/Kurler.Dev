## custom-instructions.md

This file defines project‑wide AI assistant instructions to guide Copilot Agent Mode or any AI model integrated with this repository.

---

### 8. Model Orchestration

To leverage the strengths of multiple models seamlessly, instruct Copilot Agent Mode to:

1. **Select by Task Type**:

   * **Setup & scaffolding**: Use **GPT‑4.1** for detailed project initialization, directory structure, and config files.
   * **Large context ingestion**: Switch to **Claude Sonnet 4** when feeding entire specs, long markdown docs, or full-repo diffs in one request.
   * **Multimodal review**: Use **GPT‑4o** for any prompts that include screenshots, UI mockups, or image critiques.
   * **Quick Q\&A and simple edits**: Route to **o4-mini** or **Claude Sonnet 3.7** for fast, low‑cost tasks like formatting or trivial refactors.

2. **Model Switching Syntax**:

   ```markdown
   <!-- @model: gpt-4.1 -->
   As a full-stack dev, scaffold the navigation header...

   <!-- @model: claude-sonnet-4 -->
   Analyze this 50-page design spec at `docs/spec.md` and suggest table-of-contents.

   <!-- @model: gpt-4o -->
   Here is a screenshot of the homepage mockup: [attach image]. Critique spacing and color usage.
   ```

3. **Fallback & Failover**:

   * If a request to one model times out or returns errors, automatically retry with a fallback (e.g. Sonnet 4 → GPT‑4.1).
   * Embed failover logic in your agent prompt:

     ```markdown
     If **Claude Sonnet 4** fails after 30 seconds, fallback to **GPT-4.1** and continue.
     ```

4. **Batching & Parallelism**:

   * For large jobs (e.g., 10 feature scaffolds), split subtasks and assign smaller chunks to **o4-mini** for speed, then aggregate and refine with **GPT‑4.1**.

5. **Logging & Attribution**:

   * Tag each diff or suggestion with the model name so you know which model produced which changes.

---

### 9. Master Agent Mode Prompt

Below is a single, comprehensive prompt you can paste into Copilot Agent Mode. It will guide the AI to set up the project, install packages, scaffold components, integrate Three.js PWA support, generate tests, apply styling, and produce documentation—step by step. Copy the entire block verbatim when you start a new session.

```
# Master Agent Workflow for kurler.dev Portfolio
As a full-stack software engineer, you will act as an autonomous Copilot Agent. Your mission is to create a complete, production-ready personal portfolio website under the domain "kurler.dev" using Next.js App Router + TypeScript, Tailwind CSS + ShadCN/UI, Framer Motion, React-Three-Fiber (@react-three/fiber + @react-three/drei), Zustand for state management, and next-pwa for offline PWA support. Follow these steps in order, preview diffs before applying, and run tests and linters automatically. After each step, provide a short summary of changes.

**1. Project Setup**
- Initialize a new Next.js 14 project in the current directory: `npm init next-app@latest . --typescript`
- Install dependencies:
  - `npm install tailwindcss postcss autoprefixer shadcn-ui framer-motion zustand next-pwa three @react-three/fiber @react-three/drei react-icons eslint jest @testing-library/react @testing-library/jest-dom` 
- Initialize Tailwind CSS: `npx tailwindcss init -p`
- Configure `tailwind.config.js` for ShadCN/UI and Electric Tech Blue theme colors.
- Create `public/manifest.json` and icon files for PWA.
- Add `next-pwa` configuration in `next.config.js` for caching rules.

**2. Directory Structure**
- Create the following directories under `src/`:
  - `app/` (App Router pages and layout)
  - `components/` (each component in its own folder with `index.tsx`, styles, tests, types)
  - `hooks/`
  - `store/`
  - `utils/`
  - `assets/`
  - `styles/` (global CSS and Tailwind overrides)

**3. Global Configuration**
- In `app/layout.tsx`, set up `<html>` and `<body>` with theme provider and dark mode toggle logic (persisted in localStorage).
- Add `<Head>` tags for meta, OG, link to `manifest.json`, and theme-color.

**4. Hero Component with Three.js**
- Under `src/components/Hero3D/`, create `index.tsx` implementing a Canvas scene with a rotating cube and 3D Text using React-Three-Fiber and Drei.
- Ensure responsiveness and fallback for mobile.

**5. Home Page**
- In `src/app/page.tsx`, import `Hero3D` and add typewriter effect for name/tagline.
- Add CTA buttons linking to Projects and Blog sections.

**6. About Page**
- Create `src/app/about/page.tsx`:
  - Interactive timeline component listing career milestones and personal stories (football passion, growth mindset).
  - Skill badges with proficiency rings.

**7. Projects Page**
- Create `src/app/projects/page.tsx`:
  - Fetch a static list of projects from a local JSON or MDX data source.
  - Display as a filterable grid of cards with hover overlay.
  - Implement modal or route-driven detail pages for each project.

**8. Blog Page**
- Create `src/app/blog/page.tsx`:
  - Read posts from `src/content/blog/*.mdx` using next-mdx-remote.
  - Render a masonry or list layout with featured post hero section.
  - Generate RSS feed and Mailchimp newsletter signup embed.

**9. Contact Page**
- Create `src/app/contact/page.tsx`:
  - Animated form with fields: Name, Email, Message.
  - Validate inputs on submit and mock a success response.
  - Add social icons footer and optional Calendly embed.

**10. Styling & Theme**
- **Color Palette**:
  - Primary Accent: Deep Teal `#006D77` (inspired by Cyd Stumpel’s bold accents)
  - Secondary Accent: Coral `#FF6B6B` (reflects Brittany Chiang’s warm highlights)
  - Highlight: Mustard `#FFD166` (for call-to-action buttons, hover states, and emphasis)
  - Neutrals: Charcoal `#212121` (dark text/background), Whisper Gray `#F5F5F5` (light backgrounds)
- **Design Inspirations**:
  - **Sean Halpin**: Typewriter‑style intro animation, smooth text fade‑ins, split-screen hero layout
  - **Brittany Chiang**: Minimal typography, clear whitespace, subtle hover underline links, skill proficiency rings
  - **Cyd Stumpel**: Playful scroll-triggered reveals, card-based project gallery with subtle shadows
- **Implementation Details**:
  - Hero section: full‑viewport Canvas background with 3D scene (React-Three-Fiber), overlaid text using CSS blend-modes for depth
  - Nav & Buttons: rounded 2xl corners, soft shadows, p-2 padding; primary buttons use Mustard on Deep Teal backgrounds
  - Cards & Modals: use grid and masonry layouts; card hovers shift up 2px with box-shadow intensification
  - Typography: Base font `Inter`, headings `Poppins`; consistent line-height of 1.6 for body text
  - Dark/Light Mode: Tailwind class toggles (`dark:` variants), remember choice in `localStorage`, toggle icon animates on switch

**11. State Management** State Management**
- Use Zustand to manage global UI state (e.g., dark mode, mobile menu open).

**12. Testing & Linting**
- Configure ESLint and Prettier in `.eslintrc.js` and `.prettierrc`.
- Write Jest + React Testing Library tests for:
  - `Hero3D`
  - Navbar component
  - About timeline component
  - Projects grid filter logic
- Add `npm run lint`, `npm run test`, and ensure agent runs them after code changes.

**13. Performance & Accessibility**
- Use Next.js Image for optimized images.
- Lazy-load non-critical components and images.
- Add ARIA labels and verify color contrast ratios.

**14. Documentation**
- Add JSDoc/TSDoc comments to public components and functions.
- Update `README.md` with:
  - Project overview
  - Quick-start instructions
  - AI Assistant usage examples

**15. Finalization & Deployment**
- Build the production bundle: `npm run build`
- Run `npm start` to test production.
- Provide instructions for deployment to Vercel or Netlify.

**16. Summary**
After completing all steps, output a summary of features implemented, tests passed, and instructions for future development.
```

*Last updated: July 26, 2025*
