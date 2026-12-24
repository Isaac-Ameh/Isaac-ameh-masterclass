import type { GuidedBuildWorkshop } from '../types/course';

export const BARBING_SALON_WORKSHOP: GuidedBuildWorkshop = {
  buildId: 'build-1-barbing-salon',
  buildOrder: 1,
  level: 'Beginner',
  heroImageUrl: '/src/assets/images/project_barbing_salon_1798072657440.jpg',
  defaultBrandName: 'Crown & Blade Grooming Studio',
  defaultLocation: 'Lekki Phase 1, Lagos',
  defaultSignatureOffer: 'Executive Skin Fade + Hot Towel Beard Sculpt (₦8,500)',
  defaultDesignMood: 'dark-luxury',
  clientBrief:
    'A busy luxury grooming studio is losing walk-in clients because customers hate waiting two hours without knowing when a chair is free. Your job is to ideate, design in Google Stitch, build and iterate in Google AI Studio, connect real Supabase booking storage + Resend email confirmation, and deploy a multi-page website that looks like a ₦600,000 agency build.',
  stages: [
    {
      stageNumber: 1,
      title: 'Full-Experience Ideation & Blueprint',
      tool: 'ChatGPT / Claude',
      goal: 'Produce a complete architecture and design-experience blueprint covering navbar, homepage, dedicated pages with matching hero backdrops, scroll-reveal choreography, and footer—before opening any design or coding tool.',
      whyThisStageMatters:
        'Amateurs tell AI "build a barbing salon website" and get a dull one-page template with fake text. Directors plan every page, every navigation link, every real-photo hero backdrop, scroll animation rhythm, and booking field up front so Stitch and Google AI Studio execute with agency-level precision.',
      designExperienceSpec: {
        navbarItems: ['Home', 'Services', 'Barbers', 'Gallery', 'Primary CTA: Book Chair'],
        dedicatedPages: [
          'Home (Full-bleed luxury studio hero + live signature cuts + barber preview + testimonials)',
          'Services & Pricing (Categorised Naira menu with durations + instant "Book This Service" triggers)',
          'Master Barbers (Dedicated team page with matching studio portrait backdrop, specialties & chair availability)',
          'Gallery & Lookbook (Masonry cut showcase with smooth scroll-up reveal)',
          'Book Appointment (Interactive 3-step booking flow with service, barber, date/time & confirmation)',
        ],
        heroImageryDirection:
          'Every dedicated page gets its own matching full-bleed grooming photograph (warm leather barber chairs, precision clippers, hot towel steam, studio mirrors) darkened cleanly behind a contrast gradient scrim so white headlines stay crisp.',
        scrollAnimations:
          'Cards, service price rows, and barber profiles reveal smoothly upward with subtle 80ms stagger as the visitor scrolls down, while respecting prefers-reduced-motion.',
        footerStructure:
          '3-column grounded footer: Studio story + exact address/opening hours + quick page links + WhatsApp/Instagram handles + clean copyright.',
        customizationNote:
          'These visual directions are your starting template—customize the mood preset or add your own client taste notes in the Customizer above so every prompt matches YOUR vision.',
      },
      stepByStepInstructions: [
        'Customize the Brand Name, Location, Signature Offer, and Visual Taste Preset in the Live Customizer panel above (or keep the defaults).',
        'Open ChatGPT (GPT-4o / o3) or Claude and start a brand-new conversation dedicated solely to this client.',
        'Click "Copy Customized Prompt" below, paste it into ChatGPT/Claude, and send it.',
        'Read the structured specification ChatGPT outputs and compare it against the Expected Output drawer below—ensure it includes exact navbar items, all 5 dedicated pages, matching hero photo descriptions, scroll animations, footer layout, and booking database fields.',
        'If anything feels generic (e.g., USD instead of Naira or vague copy), reply once asking ChatGPT to refine that exact section before moving to Stage 2.',
      ],
      promptTemplate: `Act as a Senior Website Strategist and UX Director. I am planning a client-ready website for "{{brandName}}" located in {{location}}.
Signature service: {{signatureOffer}}.
Chosen visual direction (customizable to taste): {{designMoodText}}. {{customTaste}}

Create an exhaustive, production-ready Website Blueprint covering ALL of the following sections in concrete detail (no placeholder Latin text):
1. NAVIGATION BAR: Specify exact 1-line top bar layout (brand wordmark left, 4 clean links center: Home, Services, Barbers, Gallery, and 1 high-contrast "Book Chair" button right) plus mobile slide-out drawer behaviour.
2. HOMEPAGE SECTION-BY-SECTION CHOREOGRAPHY:
   - Full-bleed hero section with matching luxury barbing studio background photography behind a dark contrast scrim, bold display headline, 1 primary booking CTA, and 1 quiet secondary link.
   - Signature services showcase with real Nigerian Naira (₦) prices and durations.
   - "Meet the Master Barbers" preview strip.
   - Real client social proof & studio location/hours section.
3. DEDICATED INNER PAGES (each with its own matching full-bleed hero background image concept):
   - /services (Full Haircuts, Beard Grooming, Executive Packages, Kids Cuts)
   - /barbers (3 realistic Nigerian master barbers with bios, specialties, and years of experience)
   - /gallery (Before/after fade & beard lookbook categories)
   - /book (Interactive appointment form: choose service -> choose barber -> pick date/time -> enter name, phone, email -> booking summary)
4. MOTION & SCROLL ANIMATIONS: Specify smooth scroll-up staggered reveals for service lists and gallery items, subtle hover transitions (under 200ms), and reduced-motion accessibility.
5. FOOTER ARCHITECTURE: Exact 3-column layout with studio bio, exact opening hours, quick links, contact details, and copyright.
6. DATA MODEL: List the exact Supabase table columns needed to store bookings permanently (id, customer_name, customer_email, customer_phone, service_name, price_ngn, barber_name, appointment_date, appointment_time, status, created_at).`,
      expectedAiOutput: `WHAT A GREAT CHATGPT / CLAUDE OUTPUT LOOKS LIKE:
• Navbar: Sticky frosted header | Left: "Crown & Blade" | Center: Home · Services · Barbers · Gallery | Right: "Book Chair" CTA.
• Homepage: Full-bleed warm obsidian barbershop hero with leather chairs & gold rim lighting -> 3-column Signature Cuts strip (Skin Fade ₦8,500, Beard Sculpt ₦4,500, Executive Package ₦15,000) -> Master Barbers showcase (Tunde, Chidi, Musa) -> Verified Lekki reviews -> Location & Hours band.
• Dedicated Pages: Each inner page opens with a tailored full-bleed 40vh editorial header photo (clippers close-up for Services, studio portraits for Barbers, warm towel detail for Booking).
• Motion: Staggered upward reveal (translateY 16px -> 0, opacity 0 -> 1, 80ms delay between rows) as service lists scroll into view.
• Footer: Brand bio | Mon–Sat 9am–8pm, Sun 1pm–7pm | Lekki Phase 1 address + WhatsApp + Instagram.
• Database Table: "bookings" table with 11 typed columns ready for Supabase PostgreSQL.`,
      actionChecklist: [
        'Customized brand name, location, and design taste in the panel above',
        'Sent the full-experience ideation prompt to ChatGPT or Claude',
        'Verified the output includes navbar, 5 dedicated pages with matching hero backdrops, scroll animations, and footer',
        'Confirmed all prices are in realistic Nigerian Naira (₦) with zero placeholder copy',
      ],
    },
    {
      stageNumber: 2,
      title: 'Design Direction in Google Stitch & Export to AI Studio',
      tool: 'Google Stitch',
      goal: 'Generate bespoke desktop and mobile visual screens in Google Stitch that match your chosen taste—avoiding generic AI clichés—then export the exact design code and visual tokens cleanly into Google AI Studio.',
      whyThisStageMatters:
        'Jumping straight into code often produces boring layouts. Google Stitch lets you see and critique typography, contrast, hero framing, and mobile responsiveness visually in 3 minutes—and exporting from Stitch gives Google AI Studio an unmistakable visual reference.',
      stepByStepInstructions: [
        'Visit stitch.withgoogle.com and sign in with your Google account.',
        'Start a new Web project in Google Stitch and select your preferred generation mode.',
        'Copy the bulky Google Stitch prompt below (which already carries your customized brand, taste, hero photography, navbar, and scroll-list layout) and paste it into Stitch.',
        'Generate the Homepage screen first, then use Stitch’s chat bar to generate the Services page and Mobile 375px view so both desktop and mobile share identical visual tokens.',
        'Critique the Stitch result: delete any clutter badges, confirm high text contrast on the hero photo, and ensure there is only 1 dominant CTA above the fold.',
        'Follow the exact "How to Export from Google Stitch to Google AI Studio" guide below so nothing gets lost during handoff.',
      ],
      promptTemplate: `Design a high-craft desktop (1440px) and mobile (375px) website UI for "{{brandName}}" in {{location}}.
Visual Mood & Taste (user-customizable): {{designMoodText}}. {{customTaste}}

LAYOUT & PREMIUM EXPERIENCE REQUIREMENTS:
- TOP BAR: Single-row frosted navigation bar. Left: "{{brandName}}" wordmark. Center: Home, Services, Barbers, Gallery. Right: 1 crisp "Book Chair" button. Zero extra badges or clutter.
- FULL-BLEED HERO (NO generic left-text / right-box split): Full-bleed atmospheric photograph of a luxury grooming studio with warm rim lighting, sculpted contrast gradient overlay, monumental display headline ("Precision Grooming, Zero Waiting Room"), concise 2-line subtitle mentioning {{signatureOffer}}, 1 primary "Book Chair" CTA, and a clean bottom strip showing Open Hours, Location ({{location}}), and Average Cut Time.
- SIGNATURE SERVICES SECTION: Clean editorial rows with service title, description, duration, and aligned Naira prices (₦8,500 / ₦15,000) styled for smooth upward scroll reveal.
- MASTER BARBERS SECTION: Asymmetric 3-column studio portrait layout with clean text metadata (no cluttered rounded pill tags).
- DEDICATED PAGE PREVIEW & FOOTER: Grounded 3-column architectural footer with studio address, hours, quick links, and social contact.
- ANTI-CLICHÉ RULES: Zero purple-blue neon gradients, zero stacked pill badges, generous whitespace, high WCAG contrast on all buttons and overlays.`,
      expectedAiOutput: `WHAT TO CHECK IN GOOGLE STITCH BEFORE EXPORTING:
• Does the hero fill the viewport cleanly with high-contrast text over photography (no awkward floating box)?
• Are navigation links all on one line with a single unmistakable primary CTA?
• Do service rows align Naira prices cleanly on the right edge?
• Does the 375px mobile preview stack cleanly with zero horizontal overflow?`,
      stitchExportSteps: [
        'Step 1 — Inspect & Lock Your Favorite Stitch Variant: Click the best generated Homepage and Services screens in Google Stitch.',
        'Step 2 — Export Code / HTML-Tailwind: Click "Export" (or the Code view tab) in Google Stitch and copy the generated HTML/Tailwind markup OR download the ZIP bundle.',
        'Step 3 — Capture High-Res Visual Screenshots: Take clean PNG screenshots of both the Desktop Hero/Services view and the Mobile 375px view in Stitch.',
        'Step 4 — Extract Your Exact 5 Design Tokens: Write down your exact Background Hex, Card Surface Hex, Accent Hex, Display Font Name, and Body Font Name from Stitch.',
        'Step 5 — Carry Into Google AI Studio: Open Google AI Studio, attach your Stitch screenshots (image attachment button) + paste the extracted HTML/tokens directly alongside your Stage 3 Build Prompt below so AI Studio recreates the EXACT aesthetic with real working React interactivity!',
      ],
      actionChecklist: [
        'Opened stitch.withgoogle.com and pasted the customized design prompt',
        'Generated both Desktop (1440px) and Mobile (375px) screens and critiqued contrast/spacing',
        'Exported HTML/Tailwind code or downloaded screenshots + exact hex/font tokens from Google Stitch',
        'Prepared the Stitch screenshots and tokens to attach inside Google AI Studio in Stage 3',
      ],
    },
    {
      stageNumber: 3,
      title: 'Initial Multi-Page Build in Google AI Studio',
      tool: 'Google AI Studio',
      goal: 'Translate your ChatGPT specification and Google Stitch export into a real, working, animated multi-page React + Express website inside Google AI Studio.',
      whyThisStageMatters:
        'A single well-structured kickoff prompt prevents messy spaghetti code. By explicitly defining every page route, matching hero backdrop, scroll-up animation class, and interactive booking state in one clean architectural pass, Google AI Studio builds a solid foundation you can easily iterate on.',
      stepByStepInstructions: [
        'Open Google AI Studio (aistudio.google.com -> Build) and create a new web app.',
        'Attach your exported Google Stitch screenshot(s) using the attachment button so AI Studio sees your exact layout taste.',
        'Copy the bulky Stage 3 Kickoff Prompt below and paste it into Google AI Studio (if you copied Stitch HTML/Tailwind tokens, paste them right below the prompt).',
        'Wait for the initial build to compile and click through every single page in the preview: Home, Services, Barbers, Gallery, and Book Chair.',
        'Open mobile preview (375px) immediately to note any spacing or wrapping items you will polish in Stage 4.',
      ],
      promptTemplate: `Build a complete, responsive, multi-page full-stack website for "{{brandName}}" located in {{location}} matching the attached Google Stitch visual design and these exact specifications.

DESIGN TASTE & VISUAL SYSTEM (Customizable):
- Mood: {{designMoodText}}. {{customTaste}}
- Typography: Expressive display heading font + clean readable body font + monospace tabular-nums for all Naira (₦) prices and booking times.
- Zero AI clichés: No purple gradients, no static pill boxes around metadata, no thick border-l-4 bars, no decorative pulsing dots.

NAVIGATION & DEDICATED PAGES:
1. Sticky 3-zone Top Navigation Bar: Left "{{brandName}}" wordmark, Center single-line links (Home, Services, Barbers, Gallery), Right 1 primary "Book Chair" button + clean mobile drawer menu.
2. HOME PAGE: Full-bleed grooming studio hero image with dark gradient scrim, display headline, 1 primary "Book Chair" button, quick-stats strip (Hours, Location, Rating), signature services list featuring {{signatureOffer}}, Master Barbers spotlight, and client testimonials.
3. SERVICES PAGE: Matching full-bleed grooming hero banner + category filter tabs (All, Haircuts, Beard & Hot Towel, Executive Packages) + every service row has a "Book This Service" button that pre-selects that service on the Booking page.
4. BARBERS PAGE: Matching studio hero banner + 3 Nigerian master barbers (photo, specialty, years experience, next open slot, direct "Book With [Name]" button).
5. GALLERY PAGE: Matching hero banner + category filterable lookbook grid with lightbox preview.
6. BOOKING PAGE: Interactive 3-step booking flow (Choose Service -> Choose Barber & Date/Time -> Customer Name, Email, Phone) posting to Express API route POST /api/bookings with instant confirmation receipt displaying booking code.
7. FOOTER: Clean 3-column footer with studio bio, opening hours, {{location}} address, quick links, and social links.

ANIMATIONS & REAL PHOTOGRAPHY:
- Generate or use crisp, high-resolution, domain-authentic grooming studio photography for each page's hero backdrop and service/barber visuals (with fallback styling and referrerPolicy="no-referrer").
- Add smooth IntersectionObserver scroll-up reveal animations with subtle stagger on service lists, barber cards, and gallery items (respecting prefers-reduced-motion).`,
      expectedAiOutput: `WHAT SHOULD WORK AFTER STAGE 3 COMPILES:
• All 5 navigation destinations render cleanly with zero blank screens or 404s.
• Every inner page opens with its own matching full-bleed grooming hero image + readable contrast overlay.
• Clicking "Book This Service" on Services pre-fills that exact cut on the Booking page.
• Submitting a booking hits POST /api/bookings and returns a real booking reference number.`,
      actionChecklist: [
        'Attached Google Stitch visual reference inside Google AI Studio',
        'Ran the Stage 3 Kickoff Prompt and confirmed the preview compiled cleanly',
        'Clicked every link in the Navbar (Home, Services, Barbers, Gallery, Book Chair)',
        'Tested the booking form end-to-end and verified the confirmation receipt appeared',
      ],
    },
    {
      stageNumber: 4,
      title: 'Iteration, Motion Polish & Surgical Debugging',
      tool: 'Google AI Studio',
      goal: 'Master the art of iterating professionally—upgrading mobile polish, refining scroll-up animations, adding realistic booking slot validation, and fixing errors surgically WITHOUT letting AI rewrite or break your finished layout.',
      whyThisStageMatters:
        'Beginners lose hours because they prompt vaguely ("fix the layout") and AI accidentally deletes half their working page. Learning surgical, scoped iteration prompts is the #1 skill that makes AI-built websites feel genuinely handcrafted.',
      stepByStepInstructions: [
        'Inspect your Stage 3 build on both desktop (1440px) and mobile (375px) width.',
        'Run Iteration Prompts 1 through 4 below ONE AT A TIME—always verifying the live preview after each single change before running the next.',
        'Notice how every iteration prompt starts by explicitly telling AI what NOT to change ("Keep the existing visual palette, navbar, and working pages intact").',
        'If any error appears in the console or build log, use Iteration Prompt 4 (Surgical Error Diagnosis) by pasting the exact error line rather than guessing.',
      ],
      promptTemplate: `SURGICAL ITERATION RULE — ALWAYS PREFIX YOUR FOLLOW-UP PROMPTS WITH THIS GUARDRAIL:
"Do NOT redesign the palette, navbar, or unrelated working pages. Modify ONLY the specific section described below and keep all existing booking logic intact."`,
      expectedAiOutput: `AFTER RUNNING THESE 4 TARGETED ITERATIONS:
• Mobile 375px screens have zero horizontal scroll, clean padding, and 44px+ tap targets.
• Service rows and gallery cards animate upward smoothly on scroll without jitter.
• Double-booking the same barber at the exact same date & time is blocked on the server with a clear inline message.
• Any console or TypeScript errors are resolved cleanly without breaking working UI.`,
      iterationPrompts: [
        {
          id: 'b1-iter-1',
          title: 'Iteration 1 — Mobile 375px Audit & Sticky CTA Polish',
          scenario: 'Use right after your first build to eliminate awkward wrapping on phones.',
          prompt: `Keep the current desktop design, palette, and booking flow untouched. Audit every page at 375px mobile width:
1. Ensure the top navbar never wraps onto two lines and the mobile menu drawer opens smoothly with large 44px touch targets.
2. Check that hero headlines use clamp() sizing so no word overflows horizontally.
3. On the Services page, stack service description above the Naira price cleanly on narrow phones with generous spacing.
4. Keep the sticky header height under 64px so it never crowds mobile content.`,
        },
        {
          id: 'b1-iter-2',
          title: 'Iteration 2 — Smooth Scroll-Up List Reveal & Micro-Interactions',
          scenario: 'Upgrade static lists so cards glide smoothly into view as the visitor scrolls.',
          prompt: `Keep all existing page content and colours unchanged. Add a lightweight reusable ScrollReveal wrapper component using IntersectionObserver:
- Animate only compositor properties (opacity and translateY from 18px to 0 over 450ms ease-out).
- Apply a 70ms stagger delay across service list rows, barber cards, and gallery items as they scroll upward into view.
- Disable movement automatically when prefers-reduced-motion is enabled so accessibility stays 100%.`,
        },
        {
          id: 'b1-iter-3',
          title: 'Iteration 3 — Prevent Double-Booking Same Barber Slot (Server Rule)',
          scenario: 'Turn a basic form into real business logic clients pay extra for.',
          prompt: `Keep the frontend UI styling intact. Upgrade POST /api/bookings and GET /api/bookings/availability on the Express server:
1. When a user selects a barber and date on the Booking page, fetch already-booked time slots from GET /api/bookings/availability?barber=...&date=... and visibly disable taken slots with a clear "Booked" label.
2. On POST /api/bookings, check on the server whether that barber + date + time is already taken; if so, return HTTP 409 with a friendly plain-English message asking the client to choose another slot.`,
        },
        {
          id: 'b1-iter-4',
          title: 'Iteration 4 — Surgical Bug-Fix Template (Whenever an Error Appears)',
          scenario: 'Use this exact formula whenever you see a red build error or broken click.',
          prompt: `I encountered this exact error when [describe exact click or action]:
[PASTE EXACT ERROR MESSAGE OR BROWSER CONSOLE LINE HERE]

Diagnose the root cause in 2 plain-English sentences first, then fix ONLY the affected file/handler without refactoring or restyling unrelated components.`,
        },
      ],
      actionChecklist: [
        'Ran Iteration 1 and verified zero horizontal overflow on 375px mobile width',
        'Ran Iteration 2 and saw service rows/cards glide smoothly upward on scroll',
        'Ran Iteration 3 and tested booking the same barber slot twice to confirm server 409 protection',
        'Practiced verifying the preview after every single change instead of bundling 5 unrelated requests',
      ],
    },
    {
      stageNumber: 5,
      title: 'Connecting Supabase Database & Resend Email Confirmations',
      tool: 'Supabase + Resend',
      goal: 'Upgrade bookings from temporary memory to permanent Supabase PostgreSQL storage and send real automated booking confirmation emails via Resend.',
      whyThisStageMatters:
        'A real barbershop owner cannot lose tomorrow’s appointments when the server restarts—and clients expect an instant email confirmation with their booking code and Lekki address.',
      stepByStepInstructions: [
        'Create a free project at supabase.com -> open SQL Editor -> run the PostgreSQL schema generated by your Stage 5 prompt below to create the "bookings" table with Row-Level Security (RLS) enabled.',
        'In Supabase Settings -> API, copy your Project URL (`SUPABASE_URL`) and Service Role Key (`SUPABASE_SERVICE_ROLE_KEY`) and save them strictly inside your server Environment Secrets (NEVER put the Service Role Key in frontend React code!).',
        'Create a free account at resend.com -> API Keys -> generate `RESEND_API_KEY` and add it to your server Environment Secrets.',
        'Paste the Stage 5 Integration Prompt below into Google AI Studio so your Express backend saves every booking to Supabase and dispatches a crisp HTML confirmation email via Resend.',
        'Test a real booking with your own email address and confirm: (a) the row appears inside Supabase Table Editor, and (b) the confirmation email lands in your inbox.',
      ],
      promptTemplate: `Keep all existing frontend UI, animations, and pages untouched. Upgrade the Express backend for "{{brandName}}" to connect Supabase PostgreSQL and Resend email confirmations securely on the server:

1. SUPABASE SQL SCHEMA: Create a ready-to-run file /supabase/bookings.sql defining table "bookings" (id uuid primary key default gen_random_uuid(), booking_code text unique not null, customer_name text not null, customer_email text not null, customer_phone text not null, service_name text not null, price_ngn integer not null, barber_name text not null, appointment_date text not null, appointment_time text not null, status text default 'confirmed', created_at timestamptz default now()) with Row-Level Security enabled.
2. SERVER-SIDE SUPABASE STORAGE: In Express, read process.env.SUPABASE_URL and process.env.SUPABASE_SERVICE_ROLE_KEY strictly on the server (never expose to client). Persist every POST /api/bookings row and query GET /api/bookings/availability from Supabase, with a graceful local fallback message if env keys are not yet configured.
3. RESEND EMAIL RECEIPT: Using process.env.RESEND_API_KEY on the server, send a branded HTML confirmation email to customer_email containing: {{brandName}}, Booking Code, Service, Barber, Date & Time, Total in ₦, and {{location}} address.
4. UPDATE .env.example: Document SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and RESEND_API_KEY clearly with empty values (no hardcoded secrets).`,
      expectedAiOutput: `SECURITY & FUNCTIONALITY CHECK AFTER STAGE 5:
• Bookings persist across server restarts inside Supabase Table Editor.
• Confirmation email arrives with real booking code, Naira price, barber name, and studio address.
• Browser DevTools Network/Sources tabs contain ZERO occurrences of SUPABASE_SERVICE_ROLE_KEY or RESEND_API_KEY.`,
      actionChecklist: [
        'Created the "bookings" table in Supabase SQL Editor with RLS enabled',
        'Added SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and RESEND_API_KEY strictly to server Secrets (never VITE_)',
        'Ran the Stage 5 integration prompt in Google AI Studio',
        'Submitted a real test booking and confirmed the saved row in Supabase + confirmation email delivery',
      ],
    },
    {
      stageNumber: 6,
      title: 'QA Audit, GitHub Checkpoint & Live Client Launch',
      tool: 'GitHub + Deployment',
      goal: 'Push clean versioned checkpoints to GitHub, verify every desktop/mobile/security requirement, and record your live deployed URL.',
      whyThisStageMatters:
        'A professional never hands a client an untested link. Running a structured QA checklist and backing up to GitHub guarantees you can roll back safely and hand over a dependable production URL.',
      stepByStepInstructions: [
        'Connect your Google AI Studio project to a GitHub repository and push your clean working commit ("v1.0 - Crown & Blade production booking site").',
        'Walk through every single checkbox in the Final QA Checklist below on both your laptop and your actual smartphone.',
        'Verify your live URL opens with HTTPS padlock, zero broken images, and working booking persistence.',
        'Paste your live deployed URL and any reflection notes into the "Save My Build Milestone" box below so it appears on your Student Dashboard!',
      ],
      promptTemplate: `Run a final pre-launch code and security audit across the entire "{{brandName}}" project:
1. Confirm zero secret keys appear in any client-side src/ file or .env.example.
2. Verify all <img> elements include descriptive alt text and referrerPolicy="no-referrer".
3. Verify the HTML <title> and OpenGraph meta tags match "{{brandName}} — {{location}}".
4. Summarize any remaining issues in a concise checklist and fix them cleanly.`,
      expectedAiOutput: `CLIENT HANDOVER DELIVERABLES READY:
• Live HTTPS production URL + GitHub repository backup.
• Working Supabase booking table + automated Resend confirmation emails.
• Mobile-verified 375px experience with smooth scroll animations and zero console errors.`,
      actionChecklist: [
        'Pushed clean working build to GitHub repository',
        'Tested full booking flow on a real mobile phone (375px–430px)',
        'Verified zero secret keys leaked to browser and HTTPS padlock is active',
        'Saved my Live Project URL below to log Build 1 completion on my Dashboard',
      ],
    },
  ],
};

export const RESTAURANT_WORKSHOP: GuidedBuildWorkshop = {
  buildId: 'build-2-restaurant',
  buildOrder: 2,
  level: 'Intermediate',
  heroImageUrl: '/src/assets/images/project_restaurant_bistro_1798072658303.jpg',
  defaultBrandName: 'Ember & Coast Lagos',
  defaultLocation: 'Victoria Island, Lagos',
  defaultSignatureOffer: 'Wood-Fired Smoky Jollof & Chargrilled Prawns (₦24,500)',
  defaultDesignMood: 'dark-luxury',
  clientBrief:
    'A contemporary coastal grill and fine-casual restaurant wants guests to browse real plated food photography, filter dietary options, reserve evening tables with guest counts, and book private dining—without calling a busy front desk phone. You will execute the entire 6-stage chain from full-experience ideation through Paystack deposit verification.',
  stages: [
    {
      stageNumber: 1,
      title: 'Full-Experience Culinary Ideation Blueprint',
      tool: 'ChatGPT / Claude',
      goal: 'Architect an editorial dining website—planning exact navbar items, homepage appetite appeal, dedicated pages with matching real-food hero photography, staggered menu scroll reveals, reservation flow, and footer.',
      whyThisStageMatters:
        'Restaurant websites sell with atmosphere and appetite. Specifying real plated dishes, authentic Nigerian & coastal flavours, dedicated pages (Menu, Reservations, Private Dining, Our Story), and exact table-deposit rules up front transforms a plain template into a reservation engine.',
      designExperienceSpec: {
        navbarItems: ['Home', 'Menu', 'Private Dining', 'Our Story', 'Primary CTA: Reserve Table'],
        dedicatedPages: [
          'Home (Full-bleed flame-grilled dining hero + Chef’s Signature Plates + Dining Atmosphere + Guest Reviews)',
          'Full Menu (Matching real plated dish hero banner + interactive category tabs: Starters, Open-Flame Grills, Coastal Rice & Mains, Cocktails & Mocktails, Desserts + dietary indicators)',
          'Reservations (Matching candlelit table hero + interactive party size, date, seating zone [Main Hall / Terrace / Chef’s Counter], time slots & optional VIP table deposit)',
          'Private Dining & Events (Matching banquet room hero + set menus for birthdays/corporate dinners + inquiry form)',
          'Our Story (Matching chef/kitchen hero + culinary philosophy, sourcing & Victoria Island location map/hours)',
        ],
        heroImageryDirection:
          'Every page opens with authentic, mouth-watering plated food and warm evening dining photography (chargrilled tiger prawns, smoky jollof, suya-glazed lamb chops, candlelit cocktails)—never sterile stock clip-art.',
        scrollAnimations:
          'Menu categories glide smoothly upward with staggered reveal on scroll; switching menu tabs crossfades cleanly; dish cards feature subtle 1.03x image zoom on hover.',
        footerStructure:
          'Editorial 3-column footer: Dining hours (Tue–Sun), Victoria Island address & valet parking note, quick links, private events email, Instagram link.',
        customizationNote:
          'Switch the Visual Taste Preset above (e.g., Dark Luxury vs. Warm Editorial Cream) or write your own culinary mood note to customize every prompt to your restaurant client’s personality.',
      },
      stepByStepInstructions: [
        'Customize the Restaurant Brand Name, City/District, Signature Dish & Price, and Visual Taste Preset in the Live Customizer panel above.',
        'Open ChatGPT or Claude and paste the customized Stage 1 prompt below.',
        'Verify the generated menu contains realistic dish names, mouth-watering 1-sentence descriptions, dietary labels (Spicy, Shellfish, Vegan, Chef’s Special), and Naira (₦) pricing.',
        'Confirm the specification defines all 5 dedicated pages with matching real-food hero imagery, staggered scroll animations, and Supabase tables (`reservations`, `private_event_inquiries`).',
      ],
      promptTemplate: `Act as a Hospitality Brand Director and Senior Web Architect. Plan an editorial, high-converting multi-page website for "{{brandName}}" in {{location}}.
Signature dish: {{signatureOffer}}.
Chosen visual direction (customizable to learner/client taste): {{designMoodText}}. {{customTaste}}

Deliver a comprehensive Website Specification covering:
1. TOP NAVBAR: Single-line sticky glass header with "{{brandName}}" wordmark left, 4 clean links center (Home, Menu, Private Dining, Our Story), and 1 primary "Reserve Table" button right + mobile drawer.
2. HOMEPAGE CHOREOGRAPHY:
   - Full-bleed real plated food & warm dining room hero behind a refined contrast scrim, evocative headline, single "Reserve a Table" primary CTA, quiet "Explore Menu" secondary link, and bottom strip (Opening Hours, Location, Dress Code).
   - 4 Chef’s Signature Plates spotlight with real food photography descriptions and Naira (₦) pricing.
   - Atmosphere & Open-Flame Kitchen story band.
   - Guest reviews & Private Dining invitation banner.
3. DEDICATED INNER PAGES (each with a matching full-bleed real culinary hero image):
   - /menu: Interactive tabbed menu (Starters, Flame Grills, Mains, Drinks, Desserts) + dietary filter buttons (All, Chef’s Special, Spicy, Vegetarian) + Naira prices.
   - /reservations: Party size (1–12 guests), seating area (Main Dining, Terrace, Chef’s Counter), date/time slot picker, special occasion note, and optional ₦10,000 refundable table deposit via Paystack for parties of 6+.
   - /private-dining: Group packages (10–40 guests) + event inquiry form.
   - /story: Culinary inspiration, local sourcing, and location/hours.
4. INTERACTIVE MOTION: Smooth upward scroll-reveal animations for menu lists & dish grids, smooth tab crossfade, subtle hover zoom on food photos, respecting prefers-reduced-motion.
5. FOOTER: 3-column layout with address, Tue–Sun hours, phone/WhatsApp, quick links, and copyright.
6. SUPABASE SCHEMA: Exact SQL columns for "reservations" and "event_inquiries" tables.`,
      expectedAiOutput: `VERIFIED CULINARY SPEC HIGHLIGHTS:
• 5 distinct pages, each paired with real food/dining hero photography rather than empty coloured banners.
• Interactive Menu with 18–24 realistic Nigerian/coastal dishes priced in Naira (₦4,500 – ₦38,000) and live dietary filters.
• Smart Reservation rule: Parties 1–5 confirm immediately; Parties 6+ prompt for a server-verified Paystack deposit so no-shows drop.
• Smooth staggered upward scroll animations defined cleanly for menu lists.`,
      actionChecklist: [
        'Set restaurant brand, location, signature dish, and visual taste preset above',
        'Generated the full 5-page culinary blueprint in ChatGPT or Claude',
        'Verified every page has a matching real-food hero image description and authentic Naira menu',
        'Reviewed the Supabase reservation table columns before moving to Google Stitch',
      ],
    },
    {
      stageNumber: 2,
      title: 'Design Real-Food Editorial UI in Google Stitch & Export',
      tool: 'Google Stitch',
      goal: 'Shape an appetizing, magazine-worthy visual direction in Google Stitch for both the Homepage and Tabbed Menu—then export clean HTML/Tailwind tokens and screenshots into Google AI Studio.',
      whyThisStageMatters:
        'Food websites live or die in the first 3 seconds. Testing typography, warm lighting scrims, and menu spacing visually in Google Stitch ensures your site evokes fine dining instead of a fast-food flyer.',
      stepByStepInstructions: [
        'Open stitch.withgoogle.com and create a new Web design workspace.',
        'Paste the customized Stage 2 Google Stitch prompt below to generate the Homepage hero and Signature Plates section.',
        'Generate a second screen in Stitch for the Tabbed Menu page (1440px desktop + 375px mobile) so dish photography and right-aligned Naira prices look balanced.',
        'Inspect contrast: ensure dish titles and Naira prices remain crisp and scannable with zero cluttered pill badges.',
        'Follow the 5 Stitch-to-AI-Studio Export steps below before opening Google AI Studio.',
      ],
      promptTemplate: `Design an editorial fine-casual restaurant website for "{{brandName}}" in {{location}} (1440px desktop + 375px mobile).
Visual Direction (customizable): {{designMoodText}}. {{customTaste}}

EXACT VISUAL COMPOSITION:
- TOP BAR: Minimal single-row sticky navigation. Left: "{{brandName}}". Center: Home, Menu, Private Dining, Our Story. Right: 1 crisp "Reserve Table" button.
- FULL-BLEED CULINARY HERO: Overhead/45-degree editorial food & candlelit table photography featuring {{signatureOffer}}, layered dark contrast scrim, display headline ("Coastal Flavours, Cooked Over Open Flame"), 1 primary "Reserve Table" CTA, quiet "View Evening Menu" link.
- TABBED MENU LAYOUT: Clean segmented category tabs (Starters, Flame Grills, Mains, Drinks, Desserts) above a 2-column editorial menu list with real dish thumbnails, 1-line descriptions, unboxed text dietary notes (e.g. "Chef’s Special · Spicy"), and right-aligned tabular Naira prices.
- RESERVATION BAND & FOOTER: Clean reservation summary card + grounded 3-column editorial footer with Tue–Sun hours and {{location}} address.
- ZERO GENERIC CLICHÉS: No cartoon food icons, no neon gradients, no rounded pill capsules around every tag.`,
      expectedAiOutput: `STITCH VISUAL CHECKLIST:
• Real food photography is the visual hero—never buried in tiny boxes.
• Menu tabs are crisp segmented controls; dish metadata uses unboxed inline text with "·" separators.
• Naira prices line up cleanly in a vertical column for effortless scanning.`,
      stitchExportSteps: [
        'Step 1 — Pick Your Strongest Hero & Menu Screens inside Google Stitch.',
        'Step 2 — Export HTML/Tailwind Markup from Stitch’s Code/Export view so layout structure and spacing proportions are preserved.',
        'Step 3 — Save PNG Screenshots of both the Desktop Hero/Menu and 375px Mobile Menu.',
        'Step 4 — Note the Exact Colour & Font Tokens (Canvas hex, Surface hex, Accent hex, Display font, Body font).',
        'Step 5 — Open Google AI Studio, attach your Stitch PNG screenshots, and paste your Stage 3 Build Prompt below with those exact tokens.',
      ],
      actionChecklist: [
        'Generated Desktop Hero and Tabbed Menu screens in Google Stitch',
        'Verified high readability on overlaid food photography and clean Naira price alignment',
        'Exported HTML/Tailwind code and screenshots from Google Stitch',
        'Captured exact colour hexes and font pairings for Google AI Studio handoff',
      ],
    },
    {
      stageNumber: 3,
      title: 'Multi-Page Restaurant Build in Google AI Studio',
      tool: 'Google AI Studio',
      goal: 'Build all 5 dedicated pages, interactive filterable Naira menu, real food photography, scroll-up animations, and Express reservation backend in Google AI Studio.',
      whyThisStageMatters:
        'Structuring routes, real menu data, and server endpoints cleanly in Stage 3 ensures every button works—from dietary filtering to party-size deposit logic—without dead links.',
      stepByStepInstructions: [
        'Open Google AI Studio -> Build, attach your Stitch screenshots, and paste the customized Stage 3 prompt below.',
        'After compilation, test every single page in the top nav: Home, Menu, Private Dining, Our Story, and Reserve Table.',
        'On the Menu page, switch across all 5 categories and toggle dietary filters ("Spicy", "Vegetarian", "Chef’s Special") to confirm instant filtering.',
        'On Reservations, test both a party of 2 (instant confirmation) and a party of 8 (triggers VIP deposit summary).',
      ],
      promptTemplate: `Build a complete, multi-page full-stack website for "{{brandName}}" in {{location}}, faithfully matching the attached Google Stitch screenshots and visual system.

VISUAL SYSTEM & EXPERIENCE:
- Mood (customizable): {{designMoodText}}. {{customTaste}}
- Typography: Editorial display serif/grotesque heading + readable body font + tabular-nums monospace for all Naira (₦) prices.
- Real Food Photography: Generate or render rich, authentic culinary photography for each page’s matching full-bleed hero banner and signature dishes (including {{signatureOffer}}) with referrerPolicy="no-referrer" and styled fallbacks.
- Motion: Implement staggered scroll-up reveal animations on menu lists, signature plate grids, and review cards (compositor-only opacity + transform, respecting prefers-reduced-motion).

5 DEDICATED PAGES + NAVIGATION + FOOTER:
1. Sticky 3-zone Navbar: "{{brandName}}" left | Home, Menu, Private Dining, Our Story center | "Reserve Table" CTA right + mobile menu.
2. Home: Full-bleed culinary hero, 4 Chef’s Signature Plates, open-flame kitchen story, guest reviews, and reservation CTA.
3. Menu: Matching plated-dish hero banner + interactive category tabs (Starters, Flame Grills, Mains, Drinks, Desserts) + dietary filter buttons + 20 realistic dishes with Naira prices and descriptions.
4. Reservations: Matching candlelit dining hero + interactive booking form (Party Size 1–12, Seating Area: Main Hall / Terrace / Chef’s Counter, Date, Evening Time Slots, Guest Details, Special Occasion). Parties of 6+ display a ₦10,000 refundable table deposit summary; submits to Express POST /api/reservations.
5. Private Dining: Matching banquet hero + 3 event packages + inquiry form posting to POST /api/private-events.
6. Our Story: Matching chef/kitchen hero + story + opening hours + {{location}} directions.
7. Footer: 3-column editorial footer with hours, location, links, and contact details.`,
      expectedAiOutput: `WORKING STAGE 3 CHECKPOINTS:
• All 5 pages navigate smoothly with matching real-food hero backdrops.
• Menu category tabs and dietary filters update dishes instantaneously.
• Reservations save through POST /api/reservations and return a formatted reservation confirmation code.`,
      actionChecklist: [
        'Attached Stitch visuals and ran Stage 3 kickoff prompt in Google AI Studio',
        'Verified all 5 pages open with matching culinary hero photography',
        'Tested Menu category switching and dietary filters live',
        'Submitted a test reservation and private dining inquiry cleanly',
      ],
    },
    {
      stageNumber: 4,
      title: 'Iteration Prompts: Menu Search, Mobile Polish & Error Fixes',
      tool: 'Google AI Studio',
      goal: 'Refine the restaurant site with live menu search, smooth scroll-up reveals, real table-capacity limits, and mobile thumb-friendly reservation inputs without breaking existing styling.',
      whyThisStageMatters:
        'Clients fall in love with small thoughtful details—like instantly filtering for "Jollof" or "Non-Alcoholic" on a phone while sitting in traffic on Victoria Island.',
      stepByStepInstructions: [
        'Apply the 4 scoped iteration prompts below one at a time inside Google AI Studio.',
        'Check your mobile preview (375px) after Iteration 1 to ensure category tabs scroll horizontally or wrap cleanly without breaking the viewport.',
        'Test live search + dietary filter combinations after Iteration 2.',
        'Verify seating-zone capacity validation on the server after Iteration 3.',
      ],
      promptTemplate: `ITERATION SAFETY GUARDRAIL:
"Preserve the existing restaurant aesthetic, hero imagery, navbar, and working pages. Apply ONLY the targeted improvement requested below."`,
      expectedAiOutput: `POLISHED CULINARY EXPERIENCE:
• Instant dish search + dietary filtering on the Menu page.
• Smooth staggered upward scroll animations as guests browse long menus.
• Server-side table slot capacity checking so the restaurant never overbooks the Terrace or Chef’s Counter.`,
      iterationPrompts: [
        {
          id: 'b2-iter-1',
          title: 'Iteration 1 — Instant Menu Search & Mobile Tab Overflow Fix',
          scenario: 'Make browsing 20+ dishes effortless on smartphones.',
          prompt: `Keep the visual palette and hero untouched. On the Menu page ONLY:
1. Add a clean search input above the menu list ("Search dishes, e.g. Prawns, Jollof, Cocktail...") that filters alongside the active category tab and dietary filter.
2. Add a friendly empty state with a "Reset Filters" button if no dish matches.
3. On 375px mobile, make the category tabs smoothly horizontally scrollable (overflow-x-auto whitespace-nowrap) so no tab wraps onto two lines.`,
        },
        {
          id: 'b2-iter-2',
          title: 'Iteration 2 — Staggered Scroll-Up Menu Reveal & Hover Polish',
          scenario: 'Give the menu and signature plates a tactile luxury restaurant feel.',
          prompt: `Keep all menu items and layout structure intact. Add smooth upward scroll-reveal animations (opacity 0->1, translateY 16px->0, 60ms stagger per visible card) to dish rows and Private Dining packages, plus a subtle 1.03x image scale hover on dish photos (respecting prefers-reduced-motion).`,
        },
        {
          id: 'b2-iter-3',
          title: 'Iteration 3 — Seating Capacity Guard & Smart Time Slots',
          scenario: 'Prevent overbooking specific seating areas on busy Friday/Saturday evenings.',
          prompt: `Keep the Reservations form styling intact. On the Express backend, enforce a maximum of 3 reservations per seating zone + date + time slot. Add GET /api/reservations/slots?date=...&zone=... so full slots show as "Waitlist / Full" and cannot be selected, while open slots remain clickable.`,
        },
        {
          id: 'b2-iter-4',
          title: 'Iteration 4 — Surgical Debugging Prompt',
          scenario: 'Use whenever an image, API call, or form validation behaves unexpectedly.',
          prompt: `When I tested [page/action], I observed this exact issue/error:
[PASTE EXACT ERROR OR SYMPTOM]

Explain the cause in plain English in 2 sentences, then patch ONLY the relevant code without changing unrelated pages or styles.`,
        },
      ],
      actionChecklist: [
        'Added instant Menu search and verified clean mobile horizontal tab scrolling',
        'Verified smooth scroll-up reveal animations across Menu and Signature Plates',
        'Tested seating-zone capacity validation on Reservations',
        'Confirmed zero broken images or console warnings across all 5 pages',
      ],
    },
    {
      stageNumber: 5,
      title: 'Connecting Supabase, Paystack VIP Deposit & Resend Emails',
      tool: 'Supabase + Paystack + Resend',
      goal: 'Persist all reservations and event inquiries in Supabase PostgreSQL, verify ₦10,000 large-party table deposits securely through Paystack on Express, and send branded reservation confirmation emails via Resend.',
      whyThisStageMatters:
        'Restaurants lose millions annually to large-table no-shows. Wiring server-verified Paystack deposits for parties of 6+ plus automatic Resend email confirmations makes your build immediately profitable for the client.',
      stepByStepInstructions: [
        'Run the generated SQL in Supabase SQL Editor to create "reservations" and "event_inquiries" tables with RLS enabled.',
        'Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY` (use Paystack Test Secret Key first!), and `RESEND_API_KEY` to server Environment Secrets.',
        'Paste the Stage 5 integration prompt below into Google AI Studio.',
        'Test a party of 2 (saves to Supabase + sends Resend email immediately) and test a party of 8 (initializes Paystack ₦10,000 checkout via Express server and verifies the reference server-side before marking deposit_paid = true).',
      ],
      promptTemplate: `Keep all existing restaurant UI and animations unchanged. Wire real production integrations strictly on the Express backend for "{{brandName}}":

1. SUPABASE TABLES (/supabase/restaurant.sql): Define "reservations" (id, reservation_code, guest_name, guest_email, guest_phone, party_size, seating_zone, reservation_date, reservation_time, occasion, deposit_required_ngn, deposit_status, paystack_reference, created_at) and "event_inquiries" (id, contact_name, contact_email, phone, event_date, guest_count, package_name, notes, created_at) with RLS enabled.
2. PAYSTACK SERVER-SIDE DEPOSIT FOR PARTIES OF 6+:
   - Compute depositRequiredNgn = partySize >= 6 ? 10000 : 0 STRICTLY on the Express server (never trust client-sent amounts).
   - For parties of 6+, initialize a Paystack transaction via https://api.paystack.co/transaction/initialize using process.env.PAYSTACK_SECRET_KEY (amount: 10000 * 100 kobo, currency: "NGN").
   - Add POST /api/reservations/verify-deposit to call Paystack’s verify endpoint, confirm status === "success" and amount >= 1000000 kobo, mark deposit_status = "paid" in Supabase, and send the confirmed receipt email.
3. RESEND EMAIL NOTIFICATIONS: Using process.env.RESEND_API_KEY on the server, email the guest their reservation code, date/time, seating zone, and {{location}} address, AND email the restaurant manager on private dining inquiries.`,
      expectedAiOutput: `PRODUCTION BACKEND VERIFIED:
• Parties of 1–5 save directly to Supabase and trigger instant Resend confirmation email.
• Parties of 6+ calculate ₦10,000 strictly on Express, redirect to Paystack test checkout, verify on server, and update Supabase deposit_status = "paid".
• Zero secret keys exist in frontend bundles.`,
      actionChecklist: [
        'Created "reservations" and "event_inquiries" tables in Supabase SQL Editor',
        'Configured SUPABASE, PAYSTACK_SECRET_KEY (test key), and RESEND_API_KEY strictly on server',
        'Tested party of 2 booking -> verified Supabase row + Resend email',
        'Tested party of 8 VIP deposit -> verified Paystack server calculation & verification flow',
      ],
    },
    {
      stageNumber: 6,
      title: 'Mobile Diner QA, GitHub Push & Live Launch',
      tool: 'GitHub + Deployment',
      goal: 'Complete a full diner-journey QA check on smartphone, push your verified repository to GitHub, and record your live Restaurant URL.',
      whyThisStageMatters:
        'Over 80% of Lagos diners check restaurant menus and book tables from Instagram links on their phones. Passing smartphone QA makes your build immediately portfolio-worthy.',
      stepByStepInstructions: [
        'Push your completed repository to GitHub with a clear release commit message.',
        'Open your deployed link on a mobile phone: browse Menu categories, test Search, check food photography load speed, and complete a test reservation.',
        'Verify your HTML title, OpenGraph description, and favicon reflect your restaurant brand.',
        'Save your Live Deployed URL and milestone notes below to log Build 2 on your Dashboard.',
      ],
      promptTemplate: `Perform a final pre-launch review for "{{brandName}}":
1. Verify all menu Naira prices use tabular-nums and zero placeholder text remains.
2. Confirm Paystack amount calculation happens solely on Express, never client-side.
3. Confirm <title>, meta description, and OpenGraph tags reflect "{{brandName}} — {{location}}".`,
      expectedAiOutput: `LAUNCH READY:
• Live HTTPS URL verified on mobile & desktop.
• Supabase + Paystack deposit + Resend emails working end-to-end.
• Clean GitHub backup ready for client handover.`,
      actionChecklist: [
        'Pushed completed restaurant project to GitHub',
        'Verified full menu browsing, search, and reservation flow on a real mobile phone',
        'Confirmed Paystack server verification and zero leaked secrets',
        'Saved my Live Restaurant URL below to track Build 2 completion',
      ],
    },
  ],
};

export const PRIVATE_SCHOOL_WORKSHOP: GuidedBuildWorkshop = {
  buildId: 'build-3-school-portal',
  buildOrder: 3,
  level: 'Intermediate–Advanced',
  heroImageUrl: '/src/assets/images/project_school_campus_1798072659147.jpg',
  defaultBrandName: 'Crestview International Academy',
  defaultLocation: 'Maitama, Abuja',
  defaultSignatureOffer: 'British–Nigerian Curriculum · Creche, Primary & Secondary Admissions',
  defaultDesignMood: 'warm-editorial',
  clientBrief:
    'A reputable private school wants an authoritative institutional website that reassures parents—with clear Academics, transparent Tuition/Admissions steps, Campus Life photography, an online Admissions Application workflow, AND a Clerk-protected Parent & Admissions Staff Portal.',
  stages: [
    {
      stageNumber: 1,
      title: 'Institutional Full-Experience Ideation Blueprint',
      tool: 'ChatGPT / Claude',
      goal: 'Design an authoritative multi-page school architecture covering navbar, homepage trust anchors, dedicated academic & admissions pages with matching campus hero photography, scroll animations, and role-based parent/staff portal structure.',
      whyThisStageMatters:
        'Parents choosing a school judge credibility within seconds. Planning dedicated pages for Academics, Admissions, Campus Life, and a gated Parent Portal—with calm institutional typography and authentic campus visuals—wins trust immediately.',
      designExperienceSpec: {
        navbarItems: ['Home', 'Academics', 'Admissions', 'Campus Life', 'Primary CTA: Apply / Portal'],
        dedicatedPages: [
          'Home (Full-bleed architectural campus hero + Key Accreditation Stats + Academic Pillars + Principal’s Welcome + Upcoming Open Day)',
          'Academics (Matching science lab/library hero + interactive tabs for Early Years, Primary, Junior Secondary, Senior Secondary & WAEC/IGCSE tracks)',
          'Admissions & Tuition (Matching welcoming campus entrance hero + 4-step Admissions timeline, downloadable/viewable Fee Schedule in Naira, and Multi-Step Online Application Form)',
          'Campus Life & News (Matching sports/arts campus hero + clubs, boarding/transport info & school calendar)',
          'Parent & Staff Portal (Clerk-authenticated workspace where parents track their child’s admission status & announcements, and Admissions Officers review applications)',
        ],
        heroImageryDirection:
          'Every dedicated page features warm, dignified campus architecture, bright classrooms, STEM laboratories, and library study spaces—never cluttered clipart or loud neon boxes.',
        scrollAnimations:
          'Academic pillar lists, admissions steps, and calendar rows animate smoothly upward with subtle stagger on scroll; accreditation metrics use clean tabular numerals.',
        footerStructure:
          'Institutional 4-column footer: School crest & motto, Abuja campus address & admissions hotline, Quick Links (Academics, Admissions, Calendar, Portal), Accreditation & Legal.',
        customizationNote:
          'Adjust the Visual Taste Preset above (Warm Editorial Light works beautifully for schools, or switch to Crisp Minimalist / Dark Luxury for elite boarding branding) to customize every prompt.',
      },
      stepByStepInstructions: [
        'Customize the School Name, City, Curriculum Focus, and Visual Taste Preset in the Live Customizer panel above.',
        'Paste the customized Stage 1 prompt into ChatGPT or Claude.',
        'Review the generated 5-page institutional blueprint to confirm clear academic divisions, realistic Nigerian/British term fee structure in Naira, online application fields, and Parent vs. Staff portal permissions.',
      ],
      promptTemplate: `Act as an Education Brand Strategist and Senior Web Architect. Create a detailed multi-page website and portal blueprint for "{{brandName}}" in {{location}}.
Curriculum & focus: {{signatureOffer}}.
Chosen visual direction (customizable to taste): {{designMoodText}}. {{customTaste}}

Specify ALL of the following thoroughly:
1. NAVIGATION BAR: Single-row institutional header—Left: "{{brandName}}" crest + wordmark | Center: Home, Academics, Admissions, Campus Life | Right: 1 primary "Apply Now" button (plus Portal Sign-In link inside Admissions/Header cleanly without cluttering).
2. HOMEPAGE FLOW:
   - Full-bleed campus architecture hero with measured contrast overlay, confident display headline, 1 primary "Start Admission Application" CTA, quiet "Book Campus Tour" secondary link, and accreditation metrics bar (99% WAEC/IGCSE Pass Rate, 14:1 Student-Teacher Ratio, Founded 2012, {{location}}).
   - Principal’s welcome statement + 4 Academic Stages overview.
   - Upcoming Open Day & Term Dates strip.
3. DEDICATED INNER PAGES (each with its own matching full-bleed campus/classroom hero image):
   - /academics: Tabbed curriculum breakdown (Early Years, Primary, Secondary, Co-Curricular STEM & Arts).
   - /admissions: 4-step admission process, clear termly Naira tuition overview table, FAQ accordion, and Multi-Step Online Application Form (Student Info -> Parent/Guardian Info -> Previous School & Class Applying For -> Review & Submit).
   - /campus-life: Boarding, school buses, clubs, sports, and upcoming school events.
   - /portal (Authenticated via Clerk): Role-based workspace—Parents see their submitted application status + school announcements; Admissions Admin sees all applications and can update status (Under Review -> Interview Scheduled -> Admitted).
4. MOTION & FOOTER: Smooth staggered upward scroll-reveal on academic lists and admissions steps; grounded institutional footer with address, phone, term hours, and quick links.
5. DATABASE SCHEMA: Exact Supabase PostgreSQL tables for "admission_applications" and "school_announcements" with Row-Level Security.`,
      expectedAiOutput: `INSTITUTIONAL SPEC HIGHLIGHTS:
• Clear trust-first homepage with real accreditation numbers in tabular-nums.
• 5 dedicated pages, each opening with matching campus/classroom/STEM hero photography.
• Multi-step Admissions Application generating a unique Admission Tracking Code (e.g. CIA-2026-041).
• Role-separated Clerk Portal distinguishing Parent view from Admissions Staff view.`,
      actionChecklist: [
        'Configured school name, city, curriculum, and visual taste above',
        'Generated the 5-page institutional + portal blueprint in ChatGPT/Claude',
        'Verified tuition table, multi-step application fields, and Parent vs. Staff portal roles',
      ],
    },
    {
      stageNumber: 2,
      title: 'Design Institutional Prestige in Google Stitch & Export',
      tool: 'Google Stitch',
      goal: 'Create a calm, prestigious academic layout in Google Stitch—avoiding flashy startup clichés—and export the visual design cleanly into Google AI Studio.',
      whyThisStageMatters:
        'Schools need timeless authority, generous whitespace, and crystal-clear tables that parents can read easily on any phone. Google Stitch helps lock in that calm academic poise before coding.',
      stepByStepInstructions: [
        'Open stitch.withgoogle.com and create a Web design workspace.',
        'Paste the customized Stage 2 Google Stitch prompt below to generate the Homepage and Admissions/Tuition screens.',
        'Check typography hierarchy: authoritative display serif/grotesque headlines paired with generous body legibility and clean tabular-nums tuition rows.',
        'Export HTML/Tailwind + screenshots + exact colour/font tokens following the 5-step export checklist below.',
      ],
      promptTemplate: `Design a prestigious, calm institutional website (1440px desktop + 375px mobile) for "{{brandName}}" in {{location}}.
Visual Direction (customizable): {{designMoodText}}. {{customTaste}}

DESIGN & LAYOUT STRUCTURE:
- TOP BAR: Crisp single-row header. Left: "{{brandName}}" crest & wordmark. Center: Home, Academics, Admissions, Campus Life. Right: 1 primary "Apply Now" button.
- FULL-BLEED CAMPUS HERO: Wide architectural campus photography with gentle contrast scrim, refined editorial headline ("Nurturing Confident Thinkers for a Global Future"), subtitle referencing {{signatureOffer}}, 1 primary "Start Application" CTA, and a clean 4-column accreditation strip along the bottom edge.
- ACADEMICS & TUITION TABLE: Clean interactive tabs (Early Years, Primary, Secondary) and a crisp hairline-divided Naira fee schedule table using tabular-nums alignment.
- ADMISSIONS TIMELINE & FOOTER: Clean numbered 01–04 horizontal admissions steps + structured institutional footer with {{location}} campus details.
- ZERO CLICHÉS: No neon colours, no bouncy cartoon graphics, no pill-badge clutter.`,
      expectedAiOutput: `STITCH INSTITUTIONAL REVIEW:
• Calm, authoritative typography and generous whitespace that parents immediately trust.
• Tuition numbers align vertically down the decimal/Naira column.
• Mobile 375px view keeps the Admissions CTA effortless to tap.`,
      stitchExportSteps: [
        'Step 1 — Select the cleanest Homepage and Admissions/Fee Table designs in Google Stitch.',
        'Step 2 — Export the HTML/Tailwind code from Stitch to capture spacing, typography scale, and table borders.',
        'Step 3 — Download Desktop + Mobile PNG screenshots from Google Stitch.',
        'Step 4 — Note exact Canvas, Surface, Primary Navy/Gold/Ink hex values and Font Names.',
        'Step 5 — Attach the Stitch PNGs inside Google AI Studio and paste your Stage 3 Build Prompt below.',
      ],
      actionChecklist: [
        'Generated Institutional Homepage and Admissions screens in Google Stitch',
        'Audited contrast, table legibility, and 375px mobile navigation',
        'Exported HTML/Tailwind code, screenshots, and visual tokens for Google AI Studio',
      ],
    },
    {
      stageNumber: 3,
      title: 'Build Multi-Page School Site & Application Flow in AI Studio',
      tool: 'Google AI Studio',
      goal: 'Build all 5 dedicated pages, interactive Academic tabs, Naira tuition calculator/schedule, 4-step Admissions Application, and Portal UI inside Google AI Studio.',
      whyThisStageMatters:
        'Combining clear public information with an interactive multi-step application form turns a brochure site into a real admissions tool for the school registrar.',
      stepByStepInstructions: [
        'Open Google AI Studio -> Build, attach your Stitch screenshots, and paste the customized Stage 3 prompt below.',
        'Navigate across Home, Academics, Admissions, Campus Life, and Portal to confirm matching hero photography and working links.',
        'Complete a full test Admissions Application from Step 1 to Step 4 and verify the generated Admission Tracking Code.',
      ],
      promptTemplate: `Build a complete, responsive, multi-page website and admissions platform for "{{brandName}}" in {{location}}, faithfully matching the attached Google Stitch reference.

DESIGN SYSTEM & EXPERIENCE:
- Visual Taste (customizable): {{designMoodText}}. {{customTaste}}
- Authentic Imagery: Matching full-bleed architectural campus, library, STEM lab, and sports field hero photography across dedicated pages (referrerPolicy="no-referrer" + styled fallback).
- Motion: Smooth staggered upward scroll-reveal on academic cards, admissions steps, and calendar events (compositor-only opacity + transform, respecting prefers-reduced-motion).

5 DEDICATED PAGES + NAVIGATION + FOOTER:
1. Sticky 3-zone Top Navbar: "{{brandName}}" left | Home, Academics, Admissions, Campus Life center | "Apply / Portal" CTA right + mobile menu.
2. Home: Full-bleed campus hero, 4-column accreditation strip (tabular-nums), Principal’s welcome, 4 academic division cards, and Open Day RSVP banner.
3. Academics: Matching STEM/library hero + interactive division tabs (Early Years, Primary, Junior Secondary, Senior Secondary) with subjects, exams (WAEC/IGCSE), and learning outcomes.
4. Admissions: Matching entrance hero + 4-step process + hairline-divided Naira Tuition Schedule table + Multi-Step Online Application Form (Step 1 Student -> Step 2 Parent/Guardian -> Step 3 Class & Previous School -> Step 4 Review & Submit to Express POST /api/admissions returning a unique Tracking Code).
5. Campus Life: Matching campus hero + Clubs, Boarding & Transport, and interactive Term Calendar list.
6. Portal: Protected Parent & Admissions Officer dashboard showing submitted applications, status badges (text + icon, never hue-only), and school announcements.
7. Footer: Institutional 4-column footer with {{location}} campus address, admissions phone, hours, and links.`,
      expectedAiOutput: `WORKING STAGE 3 CHECKPOINTS:
• All 5 dedicated school pages render with matching hero visuals and smooth scroll-up lists.
• Multi-step Admissions Application validates required fields at every step and returns a real Tracking Code.
• Portal lists submitted applications and allows status tracking.`,
      actionChecklist: [
        'Attached Stitch visuals and compiled the full 5-page school app in Google AI Studio',
        'Verified Academics tabs and Naira Tuition Schedule table align cleanly',
        'Completed a full 4-step Admissions Application and received a Tracking Code',
      ],
    },
    {
      stageNumber: 4,
      title: 'Iteration Prompts: Fee Estimator, Application Tracker & Mobile Tables',
      tool: 'Google AI Studio',
      goal: 'Add an interactive Naira Tuition Fee Estimator for parents, public Admission Status Lookup by Tracking Code, mobile-friendly tuition cards, and surgical error fixes.',
      whyThisStageMatters:
        'Parents love estimating exact term costs (tuition + optional bus/boarding + sibling discount) before applying—this interactive utility makes your school website stand miles above competitors.',
      stepByStepInstructions: [
        'Run the 4 targeted iteration prompts below one at a time inside Google AI Studio.',
        'Test the interactive Tuition Fee Estimator across Primary vs. Secondary with Sibling Discount and School Bus toggled.',
        'Verify the Admissions table stacks cleanly into readable cards on 375px phones.',
      ],
      promptTemplate: `ITERATION SAFETY GUARDRAIL:
"Do not alter the school’s visual aesthetic, hero photography, or existing application routes. Implement ONLY the scoped enhancement below."`,
      expectedAiOutput: `HIGH-UTILITY PARENT FEATURES LIVE:
• Live Naira Term Fee Estimator with sibling discount & optional bus/boarding toggles.
• Instant Admission Status Tracker using the student’s Tracking Code.
• Zero horizontal overflow on 375px phones even for dense tuition tables.`,
      iterationPrompts: [
        {
          id: 'b3-iter-1',
          title: 'Iteration 1 — Interactive Naira Tuition & Sibling Discount Estimator',
          scenario: 'Help parents calculate exact termly fees transparently.',
          prompt: `Keep the existing Admissions page layout intact. Right below the Tuition Schedule table, add a clean interactive "Termly Fee Estimator" card:
- Let parents choose Class Level (Early Years, Primary, Junior Secondary, Senior Secondary), number of children (1, 2, 3+ with automatic 10% sibling discount on additional children), and checkboxes for School Bus and Boarding.
- Display the itemized Naira breakdown and total in monospace tabular-nums updating live with zero page reload.`,
        },
        {
          id: 'b3-iter-2',
          title: 'Iteration 2 — Application Status Tracker & Step Progress Bar',
          scenario: 'Give parents peace of mind after submitting their child’s application.',
          prompt: `Keep all form inputs working. Add a "Check Application Status" lookup bar on the Admissions page calling GET /api/admissions/track/:trackingCode:
- Display a clean 4-stage horizontal timeline (Submitted -> Under Review -> Entrance Assessment -> Admitted) with explicit text + icons (never color alone).
- Return a polite plain-English message if an unknown code is entered.`,
        },
        {
          id: 'b3-iter-3',
          title: 'Iteration 3 — Mobile 375px Tuition Table & Scroll Choreography Polish',
          scenario: 'Ensure wide tables and multi-step forms feel effortless on smartphones.',
          prompt: `Audit the Admissions and Academics pages at 375px mobile width:
1. Convert wide tuition table rows into clean stacked key-value cards on mobile while keeping the tabular layout on desktop.
2. Add smooth 70ms staggered scroll-up reveal animations to Academic division cards and Term Calendar rows (respecting prefers-reduced-motion).`,
        },
        {
          id: 'b3-iter-4',
          title: 'Iteration 4 — Surgical Bug-Fix Template',
          scenario: 'Resolve any form validation or API mismatch without breaking working screens.',
          prompt: `While testing [page/step], this exact issue occurred:
[PASTE EXACT ERROR OR BEHAVIOUR]

Explain the root cause in 2 sentences, then fix ONLY the affected handler/component without restyling unrelated pages.`,
        },
      ],
      actionChecklist: [
        'Added and tested the live Naira Term Fee Estimator with sibling discounts',
        'Tested looking up a submitted Tracking Code on the Admissions page',
        'Verified Tuition tables and multi-step forms fit cleanly on 375px mobile screens',
      ],
    },
    {
      stageNumber: 5,
      title: 'Connecting Clerk Auth, Supabase Database & Paystack Form Fee',
      tool: 'Clerk + Supabase + Paystack + Resend',
      goal: 'Gate the Parent & Admissions Staff Portal with Clerk authentication, store all applications permanently in Supabase PostgreSQL with RLS, verify the ₦15,000 Admission Form Fee via Paystack on Express, and send automated Resend receipts.',
      whyThisStageMatters:
        'School admission records contain children’s personal data. Using Clerk for real authentication, Supabase RLS for row protection, and server-side Paystack verification protects both families and the school.',
      stepByStepInstructions: [
        'Create a Clerk application at clerk.com -> copy `VITE_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` into your environment secrets.',
        'Run the generated `/supabase/school.sql` in Supabase SQL Editor to create `admission_applications` and `school_announcements` with RLS enabled.',
        'Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY`, and `RESEND_API_KEY` to server secrets.',
        'Run the Stage 5 integration prompt below in Google AI Studio so Admissions Officers (verified by email/role on server) can review and update statuses while Parents only see their own child’s application.',
      ],
      promptTemplate: `Keep all existing school UI and animations untouched. Connect production-grade Clerk auth, Supabase persistence, Paystack admission form payment, and Resend notifications on the Express server for "{{brandName}}":

1. SUPABASE SCHEMA (/supabase/school.sql): Create "admission_applications" (id, tracking_code unique, parent_clerk_id, student_name, class_level, parent_name, parent_email, parent_phone, status default 'submitted', form_fee_paid boolean default false, paystack_reference, created_at) and "school_announcements" (id, title, body, published_at) with Row-Level Security enabled.
2. CLERK ROLE-PROTECTED PORTAL: Support Clerk JWT verification on Express middleware (with graceful fallback for local preview when CLERK_SECRET_KEY is not yet set). Parents only read applications matching their own authenticated email/userId; only designated Admissions Staff emails can call PATCH /api/admissions/:id/status (otherwise return HTTP 403).
3. PAYSTACK ₦15,000 ADMISSION FORM FEE: Initialize and verify the ₦15,000 form fee strictly on Express using process.env.PAYSTACK_SECRET_KEY, marking form_fee_paid = true in Supabase only after Paystack confirms success and exact Naira amount.
4. RESEND EMAILS: Send the parent an official Admission Tracking Receipt email when submitted AND an automated status-update email whenever Admissions Staff schedules an interview or grants admission.`,
      expectedAiOutput: `SECURITY & ROLE BOUNDARIES VERIFIED:
• Signed-out visitors receive HTTP 401 on Portal endpoints.
• Signed-in Parents see ONLY their own submitted child application (cannot access other families’ records).
• Admissions Staff can update status and automatically trigger Resend parent email notifications.`,
      actionChecklist: [
        'Created Supabase tables for admissions and announcements with RLS enabled',
        'Wired Clerk authentication and server-side role verification (401/403 tested)',
        'Verified Paystack ₦15,000 admission form checkout & server verification',
        'Confirmed Resend emails fire on submission and status updates',
      ],
    },
    {
      stageNumber: 6,
      title: 'Parent & Registrar QA, GitHub Push & Live Deployment',
      tool: 'GitHub + Deployment',
      goal: 'Test both the Parent journey and Admissions Officer journey end-to-end, back up cleanly to GitHub, and log your live deployed School Portal URL.',
      whyThisStageMatters:
        'Testing both user roles guarantees no parent ever sees another child’s private records and the registrar can manage applications smoothly from day one.',
      stepByStepInstructions: [
        'Push your verified school build to GitHub with a descriptive commit message.',
        'Test the public site on mobile (375px), submit a fresh application, look up the Tracking Code, and test the role-protected Portal.',
        'Record your live School Portal URL and milestone notes in the submission form below.',
      ],
      promptTemplate: `Run a final institutional launch audit for "{{brandName}}":
1. Confirm every /api/admissions admin route enforces server-side staff role checks (401/403).
2. Confirm zero private keys exist in client code or .env.example.
3. Confirm HTML <title>, meta description, and all campus hero images render cleanly without broken frames.`,
      expectedAiOutput: `LAUNCH DELIVERABLES READY:
• Live multi-page institutional website + role-gated Parent & Staff Portal.
• Working Supabase persistence, Paystack admission fee verification, and Resend parent notifications.
• Clean GitHub backup ready to showcase in your portfolio.`,
      actionChecklist: [
        'Pushed completed School Portal project to GitHub',
        'Verified Parent vs. Staff role separation (401/403 checks)',
        'Tested Fee Estimator, Tracking Code lookup, and mobile 375px layout',
        'Saved my Live School Portal URL below to log Build 3 completion',
      ],
    },
  ],
};

export const CLIENT_MANAGEMENT_APP_WORKSHOP: GuidedBuildWorkshop = {
  buildId: 'build-4-client-management-app',
  buildOrder: 4,
  level: 'Advanced',
  heroImageUrl: '/src/assets/images/project_management_workspace_1798072659391.jpg',
  defaultBrandName: 'PulseDesk Agency OS',
  defaultLocation: 'Lagos · Remote-First Teams',
  defaultSignatureOffer: 'All-in-One Client Projects, Naira Invoicing & Automated Payment Portal',
  defaultDesignMood: 'dark-luxury',
  clientBrief:
    'Your flagship advanced web application: a full-stack Agency & Freelancer Client Management SaaS (inspired by Linear and Bonsai) with a public marketing landing page, Clerk Sign-In Gate, live Client & Project Workspace, Naira Invoice generator with Paystack client payment links, Resend invoice emails, and Supabase PostgreSQL + RLS.',
  stages: [
    {
      stageNumber: 1,
      title: 'Full-Stack Web Application Ideation Blueprint',
      tool: 'ChatGPT / Claude',
      goal: 'Architect BOTH the public SaaS showcase (navbar, full-bleed product hero, pricing, FAQ, footer) AND the authenticated multi-view Web Application (Clients, Projects, Milestones, Invoices, Settings) with relational Supabase tables.',
      whyThisStageMatters:
        'A web application is far deeper than a marketing website—it has authenticated sessions, relational tables (users -> clients -> projects -> invoices), role permissions, and financial state transitions. Planning every table and screen before coding prevents structural chaos.',
      designExperienceSpec: {
        navbarItems: ['Features', 'Workflow', 'Pricing', 'FAQ', 'Primary CTA: Sign In / Open Workspace'],
        dedicatedPages: [
          'Public Product Landing (Full-bleed dark studio SaaS hero + Interactive Feature Preview + Naira Plan Comparison + Footer)',
          'Sign-In Gate (Clerk-ready smoked-glass auth screen blocking workspace access until authenticated)',
          'Workspace Overview (KPI summary cards in tabular-nums: Active Projects, Pending Naira Invoices, Paid Revenue This Month, Overdue Milestones)',
          'Clients & Projects Board (Create/edit clients, track project status columns: Discovery -> Design -> Build -> QA -> Launched, toggle milestone checkboxes)',
          'Naira Invoices & Paystack Links (Generate itemized Naira invoices, send via Resend email, allow clients to pay online via Paystack with automatic status flip to "Paid")',
        ],
        heroImageryDirection:
          'Public landing opens with a moody, executive architectural workspace photograph behind a dark obsidian scrim; inner SaaS workspace shifts to ultra-crisp, distraction-free dark slate panels with hairline borders and tabular numeric alignment.',
        scrollAnimations:
          'Public landing sections glide upward on scroll; inside the authenticated workspace, interactions are instant (under 150ms) with crisp optimistic feedback and zero sluggish animations.',
        footerStructure:
          'Clean SaaS footer on public pages: Product links, Security & Privacy note, Naira billing badge, copyright.',
        customizationNote:
          'Choose your preferred SaaS aesthetic preset above (Dark Obsidian Executive or Crisp Minimalist Light) and tailor the brand/niche (e.g., Creative Agency, Real Estate CRM, or Consulting Portal).',
      },
      stepByStepInstructions: [
        'Set your SaaS Brand Name, Target Market, Value Proposition, and Visual Taste Preset in the Live Customizer panel above.',
        'Paste the customized Stage 1 prompt into ChatGPT or Claude.',
        'Inspect the relational database schema carefully: ensure every record (`clients`, `projects`, `milestones`, `invoices`) includes an `owner_user_id` column so one agency owner can NEVER read another owner’s data.',
      ],
      promptTemplate: `Act as a Principal SaaS Product Architect. Design a complete full-stack Web Application specification for "{{brandName}}" ({{location}}): {{signatureOffer}}.
Chosen visual direction (customizable to taste): {{designMoodText}}. {{customTaste}}

Provide an exhaustive specification covering:
1. PUBLIC MARKETING EXPERIENCE:
   - Sticky 3-zone Navbar: "{{brandName}}" left | Features, Workflow, Pricing, FAQ center | "Open Workspace" CTA right.
   - Full-bleed atmospheric workspace hero with dark contrast scrim, display headline, 1 primary CTA, quiet secondary link, and product capability preview.
   - Transparent Naira pricing plans + clean SaaS footer.
2. AUTHENTICATED WORKSPACE (Strictly gated—401 on backend when signed out):
   - Left persistent sidebar: Overview, Clients, Projects, Invoices, Settings.
   - Overview KPIs (strictly tabular-nums): Active Clients, Projects In Progress, Paid Revenue (₦), Unpaid Invoices (₦).
   - Clients CRM: Add/edit/search clients (company, contact person, email, phone, active projects count).
   - Projects & Milestones: Create projects linked to a client, move status (Discovery -> Stitch Design -> AI Studio Build -> Live), check off deliverables.
   - Naira Invoicing + Paystack: Create itemized ₦ invoice linked to a project, generate unique invoice number (INV-2026-001), email client via Resend, and provide a server-verified Paystack "Pay Invoice" button that flips invoice status to "Paid" automatically.
3. RELATIONAL SUPABASE POSTGRESQL SCHEMA:
   - Exact SQL definitions + Foreign Keys + Row-Level Security policies for "clients", "projects", "milestones", and "invoices" scoped strictly by owner_user_id.
4. MOTION & UX: Smooth scroll-up reveals on public landing pages; snappy <150ms UI transitions inside the authenticated workspace.`,
      expectedAiOutput: `FULL-STACK SAAS ARCHITECTURE VERIFIED:
• Clean separation between Public Showcase and Authenticated Workspace.
• 4 linked relational PostgreSQL tables with strict owner_user_id isolation.
• Real financial flow: Create Naira Invoice -> Email via Resend -> Paystack Checkout -> Server Verify -> Paid Revenue KPI increments automatically.`,
      actionChecklist: [
        'Configured SaaS brand name, niche, and visual taste above',
        'Generated the full public + authenticated SaaS architecture in ChatGPT/Claude',
        'Verified all 4 relational tables include owner_user_id and foreign keys',
      ],
    },
    {
      stageNumber: 2,
      title: 'Design Executive SaaS UI in Google Stitch & Export',
      tool: 'Google Stitch',
      goal: 'Design both the Public Product Hero and the Authenticated Workspace Dashboard/Invoices UI in Google Stitch with Linear-grade clarity—then export cleanly into Google AI Studio.',
      whyThisStageMatters:
        'Dashboards quickly become cluttered nightmares if you skip visual planning. Google Stitch ensures clean 60-30-10 dark contrast, single-level card elevation, and razor-sharp tabular numbers before writing a single React component.',
      stepByStepInstructions: [
        'Open stitch.withgoogle.com and generate two matching screens: (1) Public SaaS Landing Hero, and (2) Authenticated Workspace Dashboard + Invoices Table.',
        'Audit the Stitch Dashboard for clutter: delete any decorative glowing dots, fake analytics charts, or nested cards-inside-cards.',
        'Export HTML/Tailwind markup, PNG screenshots, and exact hex/font tokens following the 5-step Stitch-to-AI-Studio export workflow below.',
      ],
      promptTemplate: `Design a precision executive SaaS web application for "{{brandName}}" (1440px desktop + 375px mobile).
Visual Direction (customizable): {{designMoodText}}. {{customTaste}}

GENERATE TWO MATCHING SCREENS:
SCREEN 1 — PUBLIC LANDING HERO:
- 3-zone sticky navbar ("{{brandName}}" | Features, Workflow, Pricing, FAQ | "Open Workspace" button).
- Full-bleed dark studio desk background image with sculpted contrast scrim, crisp headline ("Manage Client Projects & Get Paid in Naira Without Chaos"), 1 primary CTA, and a clean product metrics strip below.

SCREEN 2 — AUTHENTICATED WORKSPACE DASHBOARD:
- Clean 240px left sidebar (Overview, Clients, Projects, Invoices, Settings).
- Top KPI strip: 4 clean hairline-bordered cards with monospace tabular-nums (Active Projects, Paid Revenue ₦, Pending Invoices ₦, Due This Week).
- Main panel: Clean hairline-divided Projects & Naira Invoices table with right-aligned numeric amounts and explicit text+icon statuses (Paid / Pending / Overdue — never color-only dots).
- ANTI-SLOP: Zero purple neon glow, zero stacked pill badges, zero nested boxes inside boxes.`,
      expectedAiOutput: `STITCH SAAS QUALITY CHECK:
• KPI figures and invoice totals line up vertically in crisp tabular-nums.
• Sidebar and main workspace feel spacious and high-contrast at 1440px, collapsing cleanly to a slide-out menu on 375px phones.`,
      stitchExportSteps: [
        'Step 1 — Approve both Screen 1 (Public Landing) and Screen 2 (Workspace Dashboard) in Google Stitch.',
        'Step 2 — Export HTML/Tailwind code from Stitch to preserve exact sidebar widths, table row heights, and header geometry.',
        'Step 3 — Save high-resolution PNG screenshots of both screens.',
        'Step 4 — Record exact Canvas, Sidebar, Card, Hairline Border, and Accent hex tokens.',
        'Step 5 — Attach both Stitch screenshots inside Google AI Studio and paste your Stage 3 Build Prompt below.',
      ],
      actionChecklist: [
        'Generated Public Landing and Authenticated Dashboard screens in Google Stitch',
        'Verified crisp tabular numeric alignment and zero visual clutter',
        'Exported Stitch HTML/Tailwind tokens and PNG screenshots for Google AI Studio',
      ],
    },
    {
      stageNumber: 3,
      title: 'Build Full-Stack Workspace & APIs in Google AI Studio',
      tool: 'Google AI Studio',
      goal: 'Generate the complete React frontend + Express REST APIs for Clients, Projects, Milestones, and Naira Invoices inside Google AI Studio with full authentication gating.',
      whyThisStageMatters:
        'Building real CRUD endpoints (Create, Read, Update, Delete) wired to clean React state teaches you how real production web apps actually operate under the hood.',
      stepByStepInstructions: [
        'Open Google AI Studio -> Build, attach both Stitch PNGs, and paste the customized Stage 3 prompt below.',
        'Once compiled, create a test agency account, sign in, and test the complete lifecycle: Add Client -> Create Project linked to that Client -> Check off 2 Milestones -> Create a ₦150,000 Invoice -> Confirm Overview KPIs update live.',
      ],
      promptTemplate: `Build the full-stack SaaS web application "{{brandName}}" ({{location}}) faithfully matching the attached Google Stitch designs for both the Public Landing and Authenticated Workspace.

VISUAL SYSTEM:
- Aesthetic (customizable): {{designMoodText}}. {{customTaste}}
- Typography: Expressive display headings + clean body font + IBM Plex Mono tabular-nums for all Naira (₦) figures, invoice IDs, and dates.
- Public Landing uses full-bleed workspace photography + smooth scroll-up staggered reveals; Workspace uses crisp <150ms state transitions.

CORE FULL-STACK FEATURES:
1. PUBLIC LANDING + STRICT AUTH GATE: Visitors see the Public Landing (Navbar, Hero, Features, Pricing, FAQ, Footer). Clicking "Open Workspace" requires sign-in (Express routes /api/clients, /api/projects, /api/invoices strictly return HTTP 401 when unauthenticated).
2. CLIENTS CRUD (/api/clients): Create, search, edit, and delete client records scoped strictly to the signed-in user.
3. PROJECTS & MILESTONES (/api/projects): Create projects assigned to an existing client, update stage (Discovery, Design, Build, QA, Launched), and toggle milestone deliverables with live progress bars.
4. NAIRA INVOICES (/api/invoices): Generate numbered invoices (INV-2026-001) with multiple line items, automatic subtotal/total calculation on the server, printable/viewable client invoice link, and status tracking (Draft, Sent, Paid).
5. LIVE KPI OVERVIEW: Dynamically aggregate Paid Revenue (₦), Pending Naira Invoices, Active Projects, and Client Count straight from server data.`,
      expectedAiOutput: `WORKING STAGE 3 CHECKPOINTS:
• Signed-out API calls to /api/clients or /api/invoices strictly return HTTP 401.
• Adding a client -> project -> ₦150,000 invoice immediately updates Overview KPI cards with accurate tabular-nums.
• Every CRUD action persists cleanly across page refreshes.`,
      actionChecklist: [
        'Attached both Stitch screens and ran Stage 3 build prompt in Google AI Studio',
        'Verified unauthenticated workspace access triggers the Sign-In Gate',
        'Created a Client -> Project -> Milestones -> Naira Invoice and saw KPIs update live',
      ],
    },
    {
      stageNumber: 4,
      title: 'Iteration Prompts: Live Search, Shareable Invoice View & Security Polish',
      tool: 'Google AI Studio',
      goal: 'Level up the SaaS app with global search/filtering, a clean shareable public Client Invoice page (so clients pay without needing an account), CSV export, and surgical debugging.',
      whyThisStageMatters:
        'Real clients hate creating accounts just to pay an invoice. Adding a clean tokenized invoice payment page + CSV accounting export transforms your app into a commercial SaaS product.',
      stepByStepInstructions: [
        'Run Iteration Prompts 1 through 4 below one at a time in Google AI Studio.',
        'After Iteration 1, test filtering Invoices by "Pending" vs "Paid" and searching by client name.',
        'After Iteration 2, open a generated shareable invoice view and verify the client sees itemized Naira line items and a "Pay with Paystack" button.',
      ],
      promptTemplate: `ITERATION SAFETY GUARDRAIL:
"Preserve all existing database shapes, auth guards, and dashboard styling. Apply ONLY the single feature enhancement described below."`,
      expectedAiOutput: `COMMERCIAL SAAS UPGRADES COMPLETE:
• Instant search + status filtering on Clients, Projects, and Invoices.
• Clean tokenized Shareable Invoice View for clients with itemized Naira totals.
• One-click CSV export of Paid & Pending Naira invoices for accounting.`,
      iterationPrompts: [
        {
          id: 'b4-iter-1',
          title: 'Iteration 1 — Instant Search, Status Filters & CSV Export',
          scenario: 'Make managing 50+ clients and invoices effortless.',
          prompt: `Keep existing styling intact. Add:
1. Live search input + status filter tabs (All, Draft, Sent, Paid) on the Invoices view and Projects view.
2. An "Export Invoices CSV" button that downloads a clean CSV file (Invoice No, Client, Project, Amount NGN, Status, Date) directly from the currently filtered invoices.`,
        },
        {
          id: 'b4-iter-2',
          title: 'Iteration 2 — Shareable Client Invoice Page (No Login Needed for Client)',
          scenario: 'Let agency clients open a clean branded invoice link and pay immediately.',
          prompt: `Keep the protected Agency Workspace unchanged. Add a read-only public client invoice route (/invoice/:publicToken) backed by GET /api/public/invoices/:publicToken (returning ONLY that invoice’s itemized line items, agency brand name, total in ₦, and payment status—never exposing other clients or private notes). Include a "Copy Client Invoice Link" button inside the Agency Invoices list.`,
        },
        {
          id: 'b4-iter-3',
          title: 'Iteration 3 — Mobile 375px Workspace Drawer & Responsive Tables',
          scenario: 'Ensure agency owners can check paid invoices and toggle milestones from their phone.',
          prompt: `Audit the authenticated Workspace at 375px mobile width:
1. Collapse the left 240px sidebar into a clean slide-over drawer triggered by a compact menu icon.
2. Display KPI cards in a balanced 2x2 grid with readable tabular-nums.
3. Convert wide Invoice and Project tables into scannable mobile cards with clear status text and action buttons.`,
        },
        {
          id: 'b4-iter-4',
          title: 'Iteration 4 — Surgical Bug-Fix Template',
          scenario: 'Debug any API 400/401/500 error cleanly without side effects.',
          prompt: `While testing [route/feature], I received this exact error:
[PASTE EXACT BROWSER CONSOLE OR SERVER LOG LINE]

Explain the root cause in 2 plain-English sentences first, then fix ONLY the broken line/handler without touching unrelated components.`,
        },
      ],
      actionChecklist: [
        'Added live search, status filter tabs, and CSV invoice export',
        'Generated and opened a Shareable Client Invoice link cleanly',
        'Verified responsive 375px mobile sidebar drawer and invoice cards',
      ],
    },
    {
      stageNumber: 5,
      title: 'Full Production Stack: Supabase + Clerk + Paystack + Resend',
      tool: 'Supabase + Clerk + Paystack + Resend',
      goal: 'Connect all four production pillars cleanly on the Express backend: Supabase PostgreSQL with strict owner RLS, Clerk session verification, server-verified Paystack invoice payments, and Resend invoice delivery emails.',
      whyThisStageMatters:
        'This is the exact production architecture used by real startups. Mastering this single integration stage gives you the confidence to build virtually any business web app on earth.',
      stepByStepInstructions: [
        'Run the generated `/supabase/saas_schema.sql` in Supabase SQL Editor to create `clients`, `projects`, `milestones`, and `invoices` with foreign keys and RLS.',
        'Configure `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CLERK_SECRET_KEY`, `VITE_CLERK_PUBLISHABLE_KEY`, `PAYSTACK_SECRET_KEY`, and `RESEND_API_KEY` inside your server Secrets.',
        'Run the Stage 5 integration prompt below inside Google AI Studio.',
        'Test the complete money loop: Create a ₦50,000 invoice -> Click "Email Invoice via Resend" -> Open the Shareable Client Link -> Pay via Paystack Test Card -> Watch Express verify the payment and flip the invoice to "Paid" in Supabase AND email a Paid Receipt!',
      ],
      promptTemplate: `Keep all existing UI and workflows intact. Wire the complete production backend stack for "{{brandName}}" strictly on the Express server:

1. SUPABASE RELATIONAL SCHEMA (/supabase/saas_schema.sql): Create tables "clients", "projects", "milestones", and "invoices" with foreign keys, owner_user_id text not null, and Row-Level Security policies enabled. Persist all Express CRUD handlers to Supabase using process.env.SUPABASE_URL and process.env.SUPABASE_SERVICE_ROLE_KEY (never exposed to browser).
2. CLERK AUTHENTICATION: Verify Clerk Bearer session tokens on Express middleware for all workspace routes (/api/clients, /api/projects, /api/invoices), ensuring every query filters strictly by req.user.id so Account A can never view or edit Account B’s records.
3. PAYSTACK INVOICE PAYMENTS:
   - Add POST /api/public/invoices/:publicToken/pay to look up the invoice’s authoritative total_ngn directly from Supabase (never trust client amount) and initialize Paystack checkout via process.env.PAYSTACK_SECRET_KEY.
   - Add POST /api/public/invoices/:publicToken/verify to verify status === "success", currency === "NGN", and paid kobo >= total_ngn * 100 before flipping status = "paid" in Supabase.
4. RESEND TRANSACTIONAL EMAILS:
   - Add POST /api/invoices/:id/send-email to dispatch a crisp HTML invoice email with the Shareable Payment Link via process.env.RESEND_API_KEY.
   - Automatically email both the client and agency owner a "Payment Confirmed" receipt once Paystack verification succeeds.`,
      expectedAiOutput: `FULL-STACK PRODUCTION VERIFICATION:
• Two different user accounts see completely isolated clients, projects, and invoices (zero cross-account leak).
• Clicking "Send Invoice" delivers a real Resend email with the client payment link.
• Completing Paystack test checkout flips invoice status to "Paid" in Supabase and updates Dashboard Paid Revenue automatically.`,
      actionChecklist: [
        'Ran relational SQL schema with foreign keys & RLS inside Supabase SQL Editor',
        'Configured Clerk, Supabase, Paystack, and Resend keys strictly in server Secrets',
        'Verified Account A cannot access Account B’s clients or invoices (403/isolation)',
        'Completed end-to-end Invoice Email -> Paystack Checkout -> Server Verify -> Paid Revenue update',
      ],
    },
    {
      stageNumber: 6,
      title: 'Security Audit, GitHub Release & Flagship Launch',
      tool: 'GitHub + Deployment',
      goal: 'Run a complete OWASP-minded launch audit (secrets, auth boundaries, payment amounts), push your flagship SaaS repository to GitHub, and record your live deployed URL.',
      whyThisStageMatters:
        'Completing and auditing Build 4 proves you can ship genuine full-stack web software—not just static landing pages—which dramatically raises what clients will pay you.',
      stepByStepInstructions: [
        'Run the final security audit prompt below inside Google AI Studio.',
        'Push your clean verified repository to GitHub ("v1.0 - Full-stack Client Management SaaS").',
        'Verify your live HTTPS deployment end-to-end on both desktop and smartphone.',
        'Save your Live Flagship App URL below to unlock 100% completion across all 4 Guided Builds!',
      ],
      promptTemplate: `Run a thorough security & production readiness audit on "{{brandName}}":
1. Confirm EVERY /api/clients, /api/projects, and /api/invoices route verifies authentication AND owner_user_id ownership.
2. Confirm Paystack invoice amounts are calculated strictly on the server from stored invoice line items.
3. Confirm zero secrets appear in client files, git history, or .env.example.
4. Confirm clean loading, empty, and error states across every view.`,
      expectedAiOutput: `FLAGSHIP BUILD VERIFIED:
• Production-ready full-stack SaaS live on HTTPS with GitHub version control.
• Full isolation, server-verified Naira payments, Supabase persistence, and Resend receipts.
• Ready to headline your Personal Portfolio Assignment in Module 9!`,
      actionChecklist: [
        'Completed server ownership & secret security audit',
        'Pushed flagship Build 4 repository to GitHub',
        'Verified live HTTPS deployment on desktop and mobile',
        'Saved my Live Build 4 URL below to complete all 4 Guided Builds',
      ],
    },
  ],
};

export const PORTFOLIO_ASSIGNMENT_WORKSHOP: GuidedBuildWorkshop = {
  buildId: 'assignment-5-personal-portfolio',
  buildOrder: 5,
  level: 'Capstone Assignment',
  isStudentAssignment: true,
  heroImageUrl: '/src/assets/images/backdrop_portfolio_cinema_1798074833063.jpg',
  defaultBrandName: 'Your Name — AI Web Developer & Digital Studio',
  defaultLocation: 'Lagos, Nigeria · Serving Clients Worldwide',
  defaultSignatureOffer: 'Fast, Client-Ready Business Websites & Full-Stack Web Apps Built With Modern AI Architecture',
  defaultDesignMood: 'dark-luxury',
  clientBrief:
    'YOUR INDEPENDENT CAPSTONE ASSIGNMENT: You have built 4 guided client projects step by step. Now prove your mastery independently by designing, building, wiring, and deploying YOUR OWN Personal Portfolio Website showcasing all 4 builds as rich case studies—customized 100% to your own visual taste, equipped with a working Resend contact form, and audited against the 8-Point Masterclass Rubric below.',
  stages: [
    {
      stageNumber: 1,
      title: 'Assignment Brief & Personal Brand Ideation',
      tool: 'ChatGPT / Claude',
      goal: 'Define your unique positioning, target client niche, navbar structure, dedicated portfolio pages with matching studio hero imagery, case-study format for your 4 builds, and footer.',
      whyThisStageMatters:
        'Clients do not hire certificates—they hire proof. A sharp portfolio presenting your Barbing Salon, Restaurant, Private School Portal, and Client Management App as concrete business solutions wins your first paying clients.',
      designExperienceSpec: {
        navbarItems: ['Home', 'Work', 'Services', 'About', 'Primary CTA: Start a Project'],
        dedicatedPages: [
          'Home (Full-bleed personal studio hero + 4 Featured Case Studies + How I Work process + Client Inquiry CTA)',
          'Work / Case Studies (Matching creative desk hero + deep breakdown of all 4 builds: Problem -> Architecture -> Live Link -> Result)',
          'Services & Pricing Guide (Clear packages for Landing Pages, Business Sites, and Full-Stack Web Apps with transparent timelines)',
          'About & Stack (Your story, honest AI + human quality philosophy, and modern tool stack: Stitch, AI Studio, Supabase, Clerk, Paystack, Resend, GitHub)',
          'Contact / Project Brief (Interactive client brief form sending directly to your inbox via Resend + WhatsApp quick link)',
        ],
        heroImageryDirection:
          'Choose a visual identity that genuinely reflects YOU—dark architectural studio, warm sunlit editorial desk, or crisp minimalist typography—with matching hero photography on every inner page.',
        scrollAnimations:
          'Case study cards and process steps reveal smoothly upward on scroll with crisp hover elevation and zero sluggish gimmicks.',
        footerStructure:
          'Personal sign-off, availability status ("Available for Select Client Projects"), email, WhatsApp/LinkedIn/GitHub links, and copyright.',
        customizationNote:
          'This is YOUR personal brand! Pick any Visual Taste Preset above and write your exact personal style notes so your portfolio looks unmistakably yours.',
      },
      stepByStepInstructions: [
        'Enter YOUR real name/studio brand, your city, your signature service offer, and YOUR favorite Visual Taste Preset in the Customizer above.',
        'Run your customized Stage 1 Portfolio Strategy Prompt in ChatGPT or Claude.',
        'Write down the live URLs of your 4 builds from Module 8 so you embed real clickable case studies—never fake placeholder links!',
      ],
      promptTemplate: `Act as a Creative Director helping me launch my own professional portfolio website as an AI-Assisted Website Developer.
My Brand / Name: "{{brandName}}"
Location: {{location}}
Core Positioning: {{signatureOffer}}
My Chosen Visual Taste (100% customizable to my personality): {{designMoodText}}. {{customTaste}}

Create a complete Portfolio Blueprint covering:
1. NAVBAR: Single-line 3-zone header (My Wordmark left | Home, Work, Services, About center | "Start a Project" primary CTA right).
2. HOMEPAGE: Full-bleed hero with matching studio imagery + clear client-focused headline (no robotic jargon), 4 Featured Case Studies (Barbing Salon Booking Site, Fine-Casual Restaurant & Paystack Deposits, Private School Admissions Portal, Full-Stack Agency Management App), 3-step client delivery process, and conversion CTA.
3. DEDICATED PAGES (each with a matching atmospheric hero image): /work (deep case study drawer/pages), /services (3 clear packages with typical timelines & starting Naira investment), /about (my story + honest quality/security engineering standard), and /contact (interactive Client Project Brief form capturing name, email, business type, budget range, timeline, and goals).
4. MOTION & FOOTER: Smooth staggered scroll-up reveals for case studies and service tiers; clean personal footer with GitHub, LinkedIn, WhatsApp, and email.`,
      expectedAiOutput: `STRONG PORTFOLIO STRATEGY:
• Speaks directly to business owners ("Book more clients, accept Naira payments, look credible online") rather than bragging about coding buzzwords.
• Showcases all 4 real live builds with Problem -> Solution -> Tech Stack -> Live Link.
• Makes contacting you effortless with a structured Client Brief form.`,
      actionChecklist: [
        'Entered my real brand name, city, offer, and personal Visual Taste above',
        'Generated my full 5-page Personal Portfolio blueprint in ChatGPT/Claude',
        'Gathered live URLs & screenshots from my 4 Module 8 builds to feature as real case studies',
      ],
    },
    {
      stageNumber: 2,
      title: 'Design Your Signature Look in Google Stitch & Export',
      tool: 'Google Stitch',
      goal: 'Craft a distinct, memorable personal portfolio design in Google Stitch that stands apart from generic developer templates, then export tokens and screenshots into Google AI Studio.',
      whyThisStageMatters:
        'Your portfolio is your #1 sales pitch. Investing 10 minutes in Google Stitch ensures your first impression screams "senior studio taste."',
      stepByStepInstructions: [
        'Open stitch.withgoogle.com and paste your customized Stage 2 Portfolio Design Prompt.',
        'Generate your Homepage Hero + Featured Case Studies grid and critique it ruthlessly: delete redundant pills, check contrast, and ensure your headline is punchy.',
        'Export HTML/Tailwind code, screenshots, and colour/font tokens cleanly for Google AI Studio.',
      ],
      promptTemplate: `Design a bespoke personal portfolio website (1440px desktop + 375px mobile) for "{{brandName}}" ({{location}}).
Visual Taste: {{designMoodText}}. {{customTaste}}

COMPOSITION:
- 3-zone single-line top bar ("{{brandName}}" | Home, Work, Services, About | "Start a Project" CTA).
- Full-bleed atmospheric studio hero (no generic left-text / right-box split), bold display headline focused on client business outcomes, concise positioning line ({{signatureOffer}}), 1 primary CTA, quiet "View My Work" link.
- Asymmetric editorial Case Studies showcase featuring 4 distinct real client projects with crisp photography, concise outcome captions, and live-link triggers.
- Clean 3-tier Services section + grounded personal footer.
- Zero generic clichés: no fake "99% HTML skill bars", no neon glow, no cluttered pill tags.`,
      expectedAiOutput: `PORTFOLIO STITCH CHECK:
• Zero amateur "HTML 95% / CSS 90%" progress bars—leads directly with real client work and business outcomes.
• Clean typography hierarchy and unforgettable hero framing.`,
      stitchExportSteps: [
        'Step 1 — Lock your favorite Desktop + Mobile portfolio layout in Google Stitch.',
        'Step 2 — Export HTML/Tailwind code and download PNG screenshots.',
        'Step 3 — Extract your exact 5 visual tokens (Canvas, Surface, Accent, Display Font, Body Font).',
        'Step 4 — Attach your Stitch screenshots in Google AI Studio and move to Stage 3.',
      ],
      actionChecklist: [
        'Designed my bespoke personal portfolio look in Google Stitch',
        'Removed any amateur skill-percentage bars or cluttered badges',
        'Exported HTML/Tailwind tokens & screenshots for Google AI Studio',
      ],
    },
    {
      stageNumber: 3,
      title: 'Build Your Portfolio & Case Studies in Google AI Studio',
      tool: 'Google AI Studio',
      goal: 'Build all 5 portfolio pages independently in Google AI Studio, embedding your 4 real client projects, scroll-up reveals, and Client Brief intake form.',
      whyThisStageMatters:
        'Applying the exact workflow independently locks in everything you learned across Modules 0–8.',
      stepByStepInstructions: [
        'Open Google AI Studio -> Build, attach your Stitch reference, and paste your customized Stage 3 prompt below.',
        'Replace placeholder case-study URLs with your real deployed URLs from Builds 1–4.',
        'Check every page (Home, Work, Services, About, Contact) on both desktop and mobile.',
      ],
      promptTemplate: `Build my complete personal portfolio website for "{{brandName}}" ({{location}}) faithfully following my attached Google Stitch screenshots.

VISUAL SYSTEM:
- Aesthetic: {{designMoodText}}. {{customTaste}}
- Matching full-bleed hero backdrops across inner pages, smooth staggered upward scroll-reveal on case study cards and service tiers (respecting prefers-reduced-motion), zero broken images.

PAGES & FEATURES:
1. Sticky 3-zone Navbar + mobile drawer.
2. Home: Full-bleed studio hero, 4 Featured Case Studies (Barbing Salon, Restaurant, Private School Portal, Client Management App), 3-step delivery process, CTA band.
3. Work: Detailed case study modal/page view for each project (Client Challenge, Architecture, Tech Stack, Live Preview Link).
4. Services: 3 transparent packages (Business Landing Page, Multi-Page Booking/Company Site, Full-Stack Web App with Supabase/Clerk/Paystack) with clear timelines.
5. About: My philosophy, tool stack logos, and honest engineering boundaries.
6. Contact: Interactive Client Project Brief form posting to Express POST /api/contact with inline validation and instant confirmation message.`,
      expectedAiOutput: `PORTFOLIO BUILD READY:
• All 5 pages render cleanly with matching photography and smooth scroll animations.
• All 4 case studies open with complete breakdowns and working external links.
• Contact Brief form validates fields cleanly.`,
      actionChecklist: [
        'Built my 5-page portfolio in Google AI Studio matching my Stitch design',
        'Embedded real descriptions and live links for my 4 client builds',
        'Tested all navigation links and case study detail views',
      ],
    },
    {
      stageNumber: 4,
      title: 'Self-Guided Polish & Mobile Optimization',
      tool: 'Google AI Studio',
      goal: 'Run your own independent 375px mobile audit, tighten headline copy, polish scroll-up transitions, and resolve any layout imperfections.',
      whyThisStageMatters:
        'Hiring managers and business owners almost always open portfolio links from WhatsApp or LinkedIn on their phone first.',
      stepByStepInstructions: [
        'Open your portfolio preview at 375px width and inspect every single section from top to bottom.',
        'Use the scoped polish prompt below to tighten any awkward line wraps, tap targets, or slow image loads.',
      ],
      promptTemplate: `Keep my portfolio’s visual palette and layout intact. Polish the following details independently:
1. Audit all 5 pages at 375px mobile width—zero horizontal overflow, 44px+ buttons, clean single-line header.
2. Add subtle scroll-up reveal choreography (opacity + translateY, 70ms stagger) to case studies and service packages with prefers-reduced-motion support.
3. Ensure every external case study link opens cleanly in a new tab with rel="noopener noreferrer".`,
      expectedAiOutput: `PORTFOLIO POLISHED:
• Opens cleanly on iPhone/Android WhatsApp browsers with zero clipping or slow layout shifts.`,
      actionChecklist: [
        'Audited every portfolio page at 375px smartphone width',
        'Polished scroll-up animations and verified external case-study links open safely',
      ],
    },
    {
      stageNumber: 5,
      title: 'Wire Live Resend Client Inquiries & Supabase Lead Storage',
      tool: 'Resend + Supabase',
      goal: 'Connect your Contact Brief form so every prospective client inquiry is saved in Supabase AND lands instantly in your personal email inbox via Resend.',
      whyThisStageMatters:
        'You never want to miss a paying client lead because a contact form was fake or disconnected.',
      stepByStepInstructions: [
        'Create a `portfolio_inquiries` table in Supabase SQL Editor with RLS enabled.',
        'Configure `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` strictly in server Secrets.',
        'Run the Stage 5 prompt below and send yourself a real test inquiry to verify inbox delivery!',
      ],
      promptTemplate: `Keep my portfolio frontend untouched. Wire POST /api/contact on the Express server:
1. Validate name, email, businessType, budgetRange, and projectSummary cleanly (returning HTTP 400 with clear messages on invalid input).
2. Store every inquiry in Supabase table "portfolio_inquiries" using server-side env vars.
3. Send an immediate formatted notification email to process.env.CONTACT_RECEIVER_EMAIL AND a polite auto-acknowledgement email to the client via Resend (process.env.RESEND_API_KEY).`,
      expectedAiOutput: `REAL CLIENT LEAD PIPELINE LIVE:
• Test inquiry appears in Supabase AND arrives in your inbox within seconds.`,
      actionChecklist: [
        'Connected Supabase lead storage and Resend email notifications on Express',
        'Sent a real test inquiry from my Contact page and confirmed inbox arrival',
      ],
    },
    {
      stageNumber: 6,
      title: 'Self-Audit Grading Rubric & Final Portfolio Submission',
      tool: 'GitHub + Custom Domain',
      goal: 'Grade your finished portfolio honestly against the 8-Point Masterclass Rubric below, deploy to GitHub + HTTPS domain, and submit your Live Portfolio URL to complete the course!',
      whyThisStageMatters:
        'Finishing and shipping your live portfolio turns everything you learned in Isaac Ameh Masterclass into a real career asset you can share with clients today.',
      stepByStepInstructions: [
        'Push your portfolio repository to GitHub and connect your live HTTPS URL (or custom domain).',
        'Honest self-audit: tick every single item in the 8-Point Portfolio Grading Rubric below ONLY after verifying it live.',
        'Paste your Live Portfolio URL into the Capstone Submission box below and click Save—your completed portfolio badge and live link will appear proudly on your Student Dashboard!',
      ],
      promptTemplate: `Run a final SEO, OpenGraph, and security check on my personal portfolio "{{brandName}}":
1. Set <title>, meta description, og:title, and og:description so sharing my link on WhatsApp, LinkedIn, or X displays a sharp preview card.
2. Confirm zero server secrets exist in frontend files.
3. Confirm all 4 case study links and the Contact form respond cleanly.`,
      expectedAiOutput: `GRADUATION READY:
• Live HTTPS Personal Portfolio showcasing all 4 builds + working Resend client intake + verified WhatsApp/LinkedIn social preview card!`,
      actionChecklist: [
        'Pushed my Personal Portfolio repository to GitHub',
        'Verified WhatsApp/LinkedIn OpenGraph preview and live HTTPS padlock',
        'Completed all 8 items in the Portfolio Grading Rubric below',
        'Submitted my Live Personal Portfolio URL to graduate from Isaac Ameh Masterclass!',
      ],
    },
  ],
  assignmentRubric: [
    'Visual Craft: Distinct personal aesthetic (zero generic purple AI slop, zero cluttered static pill boxes)',
    'Navigation & Footer: Clean 3-zone single-line header + grounded footer with real contact links',
    'Dedicated Pages & Matching Imagery: Home, Work, Services, About, and Contact each feature authentic, non-broken hero photography',
    'Smooth Motion: Staggered scroll-up reveals work smoothly and respect prefers-reduced-motion',
    '4 Real Case Studies: Barbing Salon, Restaurant, Private School Portal, and Client Management App are showcased with real live links',
    '375px Mobile QA: Tested on a real smartphone with zero horizontal overflow and comfortable tap targets',
    'Working Lead Pipeline: Contact Brief form validates input, saves to Supabase, and delivers real Resend emails',
    'Clean Deployment & Security: Backed up on GitHub, live on HTTPS, zero secrets exposed in browser code',
  ],
};
