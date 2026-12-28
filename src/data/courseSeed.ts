import type {
  Coupon,
  CoursePricing,
  FaqItem,
  Module,
  PracticalProject,
  PromptTemplate,
} from '../types/course.ts';
import {
  BARBING_SALON_WORKSHOP,
  CLIENT_MANAGEMENT_APP_WORKSHOP,
  PORTFOLIO_ASSIGNMENT_WORKSHOP,
  PRIVATE_SCHOOL_WORKSHOP,
  RESTAURANT_WORKSHOP,
} from './workshopsData.ts';

export const INSTRUCTOR_ADMIN_EMAIL = 'mularn622@gmail.com';
export const MASTERCLASS_NAME = 'Isaac Ameh Masterclass';

export const DEFAULT_PRICING: CoursePricing = {
  currency: 'NGN',
  standardPriceNgn: 15000,
  introductoryPriceNgn: 10000,
  introductoryOfferLabel: 'Special Offer',
  introductoryOfferActive: true,
  paystackEnabled: true,
};

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cpn-jerryfx-10k',
    code: 'JERRYFX',
    description: 'JERRYFX promo code — reduces the ₦10,000 fee to ₦5,000 final price (unlimited until paused in Admin).',
    discountType: 'fixed_price',
    value: 5000,
    maxUses: 0,
    usedCount: 0,
    active: true,
    createdAt: '2026-12-24T00:00:00.000Z',
  },
];

export const INITIAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Quality & Viability',
    question: 'Are AI-generated websites actually good, fast, and usable for real paying clients?',
    answer:
      'Yes—when directed by someone who understands website architecture, visual hierarchy, and testing. Most "bad AI websites" happen because someone typed a vague one-line prompt and shipped the first draft without checking mobile layout, forms, or security. In this masterclass, you learn to plan real client specifications, craft visual direction in Google Stitch, build cleanly in Google AI Studio, and verify every flow so the final website is indistinguishable from an agency build.',
  },
  {
    id: 'faq-2',
    category: 'Benefits',
    question: 'What are the biggest benefits of AI-assisted website development compared to traditional coding?',
    answer:
      'Speed, leverage, and iteration clarity. A polished small business website, portfolio, or MVP that used to take 3 to 6 weeks of manual boilerplate coding can now be planned, visually refined, connected to a real Supabase database, and launched in days. Instead of spending months memorising syntax rules, you focus on client discovery, user experience, clean visual craft, and reliable verification.',
  },
  {
    id: 'faq-3',
    category: 'Prerequisites',
    question: 'Do I need any prior coding or technical background before joining Isaac Ameh Masterclass?',
    answer:
      'No. Every technical concept—from browsers, servers, and APIs to PostgreSQL tables, Clerk authentication, and GitHub version control—is taught in plain human language with interactive diagrams, everyday analogies, and realistic troubleshooting walkthroughs from the perspective of someone directing AI.',
  },
  {
    id: 'faq-4',
    category: 'Backend & Payments',
    question: 'Can AI-assisted websites handle real databases, user logins, and Nigerian Paystack payments?',
    answer:
      'Absolutely. Module 6 walks through how Supabase (PostgreSQL), Clerk authentication, server-side Paystack transaction verification, and Resend transactional emails connect together. You learn exactly what must stay hidden on the server so client data and payments stay protected.',
  },
  {
    id: 'faq-5',
    category: 'Engineering Limits',
    question: 'When is AI-assisted development NOT enough—and when should an experienced engineer step in?',
    answer:
      'Honesty matters. AI-assisted building shines for portfolios, landing pages, barbing salons, restaurants, schools, MVPs, internal dashboards, and urgent business launches. However, high-risk systems like core banking platforms, regulated medical records, or massive high-concurrency infrastructure require senior software engineers, formal security audits, and dedicated infrastructure teams.',
  },
  {
    id: 'faq-6',
    category: 'Business & Clients',
    question: 'Will clients actually pay for websites built using AI tools?',
    answer:
      'Clients do not pay for how many hours you struggled with CSS brackets—they pay for outcomes: a credible brand presence, fast mobile pages, working reservation or booking forms, clean admin dashboards, and dependable handover. When you deliver a verified, reliable site on time, your workflow is your competitive advantage.',
  },
  {
    id: 'faq-7',
    category: 'Pricing & Enrolment',
    question: 'How does enrolment, lifetime access, and Paystack checkout work?',
    answer:
      'The standard masterclass enrolment fee is ₦15,000, currently discounted to ₦10,000 as a one-time payment via Paystack—there are no monthly subscriptions. Once your payment is verified on the server, all 9 modules, 4 guided client builds, your Capstone Portfolio Assignment, and future curriculum updates unlock permanently. If you have a private promo code from the instructor, you can apply it directly at checkout.',
  },
  {
    id: 'faq-8',
    category: 'Access',
    question: 'Why do I need to sign in before opening even the free lessons?',
    answer:
      'Signing in creates your personal student workspace so your completed lessons, interactive project testing checklists, knowledge checks, and unlocked premium access stay synced cleanly to your account.',
  },
];

export const INITIAL_PROMPT_LIBRARY: PromptTemplate[] = [
  {
    id: 'pt-client-brief',
    title: 'Client Requirements to Structured Website Specification',
    tool: 'ChatGPT',
    useCase: 'Turn messy WhatsApp/voice client notes into a crystal-clear blueprint before touching any builder.',
    prompt: `Act as a senior web product planner advising a website builder. I am planning a website for a client using these rough notes:
[PASTE CLIENT NOTES HERE]

Translate this into a clear, plain-English website specification containing:
1. Primary business goal and ideal customer visiting the site
2. Exact pages required and the #1 action visitors should take on each page
3. Real data/forms needed (e.g., booking requests, menu items, admin CMS)
4. Assets I must request from the client (photos, Naira prices, address, opening hours)
5. Hidden risks or unclear questions I must confirm with the client before building.`,
  },
  {
    id: 'pt-design-direction',
    title: 'Visual Design Direction Brief for Google Stitch',
    tool: 'Google Stitch',
    useCase: 'Generate bespoke, studio-grade layouts without generic AI template clichés.',
    prompt: `Design a bespoke desktop and mobile homepage for [BUSINESS NAME], a [BUSINESS TYPE] in [CITY].
Visual aesthetic: refined editorial clarity, generous negative space, disciplined 60-30-10 colour balance, expressive heading font paired with crisp readable body prose.
Composition rules:
- Full-bleed atmospheric hero with high-contrast scrim (avoid generic boxed left-text / right-image split)
- Clean single-row top navigation (brand wordmark, 4 concise links, 1 primary action)
- Clear service & transparent pricing showcase with aligned numbers
- Honest trust proof (location, hours, craft standards)
- Calm footer with direct contact details.`,
  },
  {
    id: 'pt-aistudio-build',
    title: 'Surgical Milestone Prompt for Google AI Studio',
    tool: 'Google AI Studio',
    useCase: 'Add or refine features cleanly without AI rewriting unrelated pages.',
    prompt: `Implement ONLY [EXACT PAGE OR FEATURE] for [PROJECT NAME] in React + TypeScript.
What already works (DO NOT break or redesign): [LIST EXISTING WORKING SECTIONS].
Exact requirements for this step:
1. Layout & mobile behaviour at 375px and 1440px
2. Interactive states (loading, validation error, empty state, success feedback)
3. Security rule: keep private credentials and payment/access checks strictly on the server.
Summarize only the files changed when complete.`,
  },
  {
    id: 'pt-ai-review',
    title: 'Pre-Launch UX, Security & Reliability Audit Prompt',
    tool: 'Claude',
    useCase: 'Run an objective engineering review before showing a live site to a paying client.',
    prompt: `Audit this website build as an experienced software engineer reviewing a client-ready delivery.
Inspect and list concrete plain-English fixes ordered by severity for:
1. Broken handlers, dead links, or forms that pretend to submit without persisting
2. Mobile layout clipping, horizontal overflow, or cramped tap targets
3. Missing loading, empty, or network error states
4. Security mistakes (secrets in frontend code, client-only paywalls, unvalidated API inputs, missing role checks).`,
  },
  {
    id: 'pt-clone-1-extract',
    title: 'Website Clone Stage 1: Forensic Design-System & Layout Extraction',
    tool: 'ChatGPT',
    useCase: 'Attach desktop (1440px) + mobile (375px) screenshots of a reference website to reverse-engineer its exact design tokens, typography, and section blueprint.',
    prompt: `Act as a principal UI/UX systems architect performing a forensic visual teardown.
I have attached full-page desktop (1440px) and mobile (375px) screenshots of a reference website I admire.

DO NOT write any code yet. Extract a precision Design & Layout Specification covering:
1. Colour System (60-30-10): Exact approximate hex codes for page canvas, elevated card surfaces, primary ink, muted ink, subtle borders, and primary/hover accents.
2. Typography Hierarchy: Display font style (serif, grotesque sans, geometric), body font style, approximate desktop vs. mobile H1/H2/H3/body sizes, line-heights, letter-spacing, and numeric alignment rules.
3. Spacing & Grid Cadence: Max container width, section vertical padding, column counts (desktop vs. mobile collapse), border radii, and shadow/elevation discipline.
4. Section-by-Section Inventory (Top to Bottom): For every band (Navbar, Hero, Trust Bar, Feature/Service Grid, Proof, Pricing/CTA, Footer), document exact element hierarchy, alignment, imagery ratio, and interactive elements (tabs, accordions, sticky headers, modals).
5. Motion & Micro-Interactions: Hover states, scroll reveals, transitions, and navigation behaviour.

Output this as a clean, structured Markdown Design System Spec I can hand directly to Claude and Google Stitch.`,
  },
  {
    id: 'pt-clone-2-adapt',
    title: 'Website Clone Stage 2: Ethical Brand Adaptation & Full Architecture Spec',
    tool: 'Claude',
    useCase: 'Transform the extracted reference layout into an original, copyright-safe blueprint tailored to your client’s brand, copy, Naira pricing, and backend needs.',
    prompt: `Act as a creative director and full-stack web architect.
Below is a Design System & Layout Specification extracted from a reference website:
[PASTE STAGE 1 DESIGN SPEC HERE]

I am rebuilding this structural rhythm and level of visual craft for a DIFFERENT, original business:
- Business Name & Niche: [E.G., AURELIA DENTAL STUDIO / LAGOS]
- Target Audience & Core Offer: [DESCRIBE CLIENT OFFER & NAIRA PRICING]
- Brand Voice & Palette Twist: [KEEP LAYOUT DISCIPLINE, ADAPT COLOURS TO CLIENT BRAND]

Create a complete, copyright-safe Original Website Blueprint that:
1. Preserves the proven layout rhythm, spacing balance, and visual polish of the reference WITHOUT copying any brand names, sentences, logos, or copyrighted photos.
2. Writes crisp, high-converting original copy for EVERY section (Navbar, Hero headline + subheadline + CTAs, Services/Features, Social Proof, FAQ, and 4-column Footer).
3. Specifies exact original photography subjects to shoot or generate for each hero and card slot.
4. Defines any real interactive flows required (forms, booking/contact endpoints, Supabase tables, or Paystack checkout) so the site works for real users—not just static mockups.`,
  },
  {
    id: 'pt-clone-3-stitch',
    title: 'Website Clone Stage 3: High-Fidelity Visual Lock in Google Stitch',
    tool: 'Google Stitch',
    useCase: 'Lock down desktop and mobile visual fidelity before generating application code so layout proportions match the reference quality.',
    prompt: `Generate bespoke desktop (1440px) and mobile (375px) UI screens for [CLIENT BRAND NAME] using this adapted specification:
[PASTE STAGE 2 BLUEPRINT & DESIGN TOKENS HERE]

Strict Visual Fidelity Rules:
- Follow the exact colour tokens, typographic scale, container rhythm, and negative space documented in the spec.
- Single-row navigation bar (wordmark left, 4 concise links, 1 primary CTA right — zero search bars or cluttered badge stacks).
- Full-bleed atmospheric hero with legible contrast scrim and balanced visual anchor.
- Crisp visual alignment on cards, pricing tables, and multi-column footer.
- Zero generic AI clichés (no glowing neon gradients, no pill-badge overload, no awkward boxed left-text/right-image hero splits unless explicitly specified).`,
  },
  {
    id: 'pt-clone-4-build',
    title: 'Website Clone Stage 4: Staged Section-by-Section Build in Google AI Studio',
    tool: 'Google AI Studio',
    useCase: 'Build the full website cleanly in 4 disciplined milestones instead of one mega-prompt so AI never truncates sections or drops details.',
    prompt: `We are building [CLIENT BRAND NAME] in React + TypeScript + Tailwind CSS using our locked Design Spec and Google Stitch visual reference.
To guarantee studio-grade accuracy with zero skipped sections, we will build strictly in 4 staged milestones.

GLOBAL RULES FOR ALL STAGES:
- Use exact hex tokens, Google Fonts pairing, spacing cadence, and responsive 375px / 1440px rules from our spec.
- Use semantic components, real interactive states (hover, active tab, loading, validation, success feedback), and subtle GPU-friendly scroll reveals.
- Never replace detailed sections with "// TODO" or placeholder Lorem Ipsum.

START WITH MILESTONE 1 ONLY (Wait for my approval before Milestone 2):
- Configure typography, colour variables, responsive single-row Navbar (with working mobile drawer), and the complete Hero section + immediate trust/proof strip.

(After Milestone 1 looks exact, send follow-up prompts for:
- MILESTONE 2: Core showcase sections, service/feature grids, interactive tabs/accordions — DO NOT alter Navbar/Hero.
- MILESTONE 3: Conversion/booking/contact forms, real Express API + Supabase persistence or Paystack flow, and 4-column Footer.
- MILESTONE 4: Full mobile 375px polish, accessibility contrast check, and interactive edge-case testing.)`,
  },
  {
    id: 'pt-clone-5-polish',
    title: 'Website Clone Stage 5: Side-by-Side Visual Diff & Surgical Polish Audit',
    tool: 'Gemini',
    useCase: 'Compare screenshots of your live AI build against the original reference layout to catch subtle spacing, font-weight, and mobile flaws.',
    prompt: `Act as a meticulous design engineer running a side-by-side visual QA diff.
Image 1 is the reference layout whose visual quality and proportion we are matching.
Image 2 is my current live build for [CLIENT BRAND NAME] (desktop 1440px and mobile 375px).

Compare Image 2 strictly against Image 1’s craft level and output a prioritized Surgical Fix List covering:
1. Typography & Hierarchy Gaps (headline scale, line-height tightness, weight contrast, cramped eyebrows).
2. Spacing & Alignment Drift (inconsistent section padding, uneven card heights, misaligned grid baselines).
3. Colour & Contrast Issues (washed-out muted text, weak button contrast, muddy overlays).
4. Mobile 375px Defects (horizontal overflow, overflowing buttons, cramped tap targets under 44px).

For each issue found, write a 2-line surgical follow-up instruction I can paste straight into Google AI Studio to fix ONLY that defect without touching working sections.`,
  },
];

export const INITIAL_MODULES: Module[] = [
  {
    id: 'mod-0-intro',
    number: 0,
    code: 'Introduction',
    title: 'Understanding the Itty-Gritty of Website Development with AI',
    subtitle: 'Orientation, mental models, realistic AI strengths, security honesty, and the role of the human builder.',
    description:
      'Before writing a single prompt, see the full Isaac Ameh Masterclass roadmap: master core web foundations and full-experience ideation across Modules 1–7, execute 4 deep 6-stage guided client builds in Module 8 (Barbing Salon, Restaurant, Private School Portal, Client Management App), and graduate with your independent Personal Portfolio Assignment in Module 9.',
    learningObjectives: [
      'Map the complete 9-module Masterclass journey from Core Foundations to 4 Guided Client Builds and your Capstone Portfolio Assignment.',
      'Distinguish clearly between an informational website and a database-backed web application.',
      'Explain all 6 stages of the website development lifecycle from ChatGPT ideation and Google Stitch design to Google AI Studio, Supabase/Paystack, and GitHub launch.',
      'Identify where AI-assisted building excels and where senior software engineering is mandatory.',
    ],
    videos: [
      {
        id: 'vid-intro-1',
        moduleId: 'mod-0-intro',
        lessonId: 'les-0-1',
        title: "What's the difference between a website and a web app",
        creator: 'Web Dev Cody',
        youtubeUrl: 'https://www.youtube.com/watch?v=rD-4NemBpdg',
        videoId: 'rD-4NemBpdg',
        whatYouWillLearn:
          'A clear, practical breakdown of static informational websites versus interactive, database-backed web applications.',
        verified: true,
      },
      {
        id: 'vid-intro-2',
        moduleId: 'mod-0-intro',
        lessonId: 'les-0-1',
        title: 'Website VS Web app',
        creator: 'Hostinger Academy',
        youtubeUrl: 'https://www.youtube.com/watch?v=eQVAcmmhBD8',
        videoId: 'eQVAcmmhBD8',
        whatYouWillLearn:
          'Real-world examples showing when a client needs a crisp business website versus a full interactive web application.',
        verified: true,
      },
      {
        id: 'vid-intro-3',
        moduleId: 'mod-0-intro',
        lessonId: 'les-0-2',
        title: 'AI Systems vs Traditional Coding',
        creator: 'IBM Technology',
        youtubeUrl: 'https://www.youtube.com/watch?v=P7lryCIvxgA',
        videoId: 'P7lryCIvxgA',
        whatYouWillLearn:
          'Understand how traditional deterministic programming differs from probabilistic AI-assisted systems—and why human judgment still matters.',
        verified: true,
      },
      {
        id: 'vid-intro-4',
        moduleId: 'mod-0-intro',
        lessonId: 'les-0-2',
        title: 'Everything You Need to Know About Coding with AI // NOT vibe coding',
        creator: 'ForrestKnight',
        youtubeUrl: 'https://www.youtube.com/watch?v=5fhcklZe-qE',
        videoId: '5fhcklZe-qE',
        whatYouWillLearn:
          'The realistic strengths, limits, and human verification habits that separate serious AI-assisted builders from fragile vibe coding.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-0-1',
        moduleId: 'mod-0-intro',
        order: 1,
        title: 'Websites vs. Web Applications & What Makes a Site Truly Professional',
        description:
          'Understand what separates a basic webpage from an interactive web application, and the concrete trust signals that make paying clients take your work seriously.',
        durationMinutes: 14,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Explain website vs. web application using everyday business examples.',
          'Spot the 6 unmistakable markers of a professional client-ready website.',
          'Scope client requests accurately before touching any AI tool.',
        ],
        content: {
          summary:
            'You do not need to memorise programming syntax to direct AI well—just as an architect directs a construction crew without mixing every bag of cement. What you DO need is rock-solid clarity on what you are commissioning, why each piece exists, and how to inspect the finished product.',
          philosophy: {
            whatItIs:
              'A website delivers structured pages to inform, showcase, and convert visitors. A web application goes deeper: users sign in, store records in a database, see personalised dashboards, and trigger server-verified actions.',
            whyItMatters:
              'Clients often ask for "a simple website" when they actually mean a school portal with parent logins and an admin panel. Spotting the difference on Day 1 protects your timeline, pricing, and credibility.',
            howItWorks:
              'Every visitor’s browser fetches visual structure and styling from a host. In a web application, that interface also sends authenticated API requests to a backend server connected to a database.',
            whereItIsUsed:
              'Informational websites power barbing salons, portfolios, and product launches. Web applications power online academies like Isaac Ameh Masterclass, restaurant booking managers, and company operations dashboards.',
            howAiHelps:
              'Once you specify exact pages, user actions, and visual hierarchy, AI generates responsive interfaces, forms, and backend wiring in hours rather than weeks.',
            whatCanGoWrong:
              'Asking AI to "build a modern business site" without defining real services, user goals, and data persistence produces pretty mockups whose buttons do nothing.',
            howToEvaluate:
              'Open your build on a real smartphone over mobile data. Within 5 seconds: is the offer crystal clear, are buttons comfortably tappable, does every form give real feedback, and does nothing clip or overflow?',
            whenToUse:
              'Use this framework during every client discovery call before quoting a price or writing your first prompt.',
          },
          keyConcepts: [
            {
              term: 'Informational Website',
              definition: 'Presents brand story, services, pricing, credibility, and contact/enquiry paths.',
              analogy: 'A flagship storefront and printed architectural brochure open 24/7.',
            },
            {
              term: 'Web Application',
              definition: 'Browser-delivered software with accounts, roles, saved records, and live workflows.',
              analogy: 'A private members’ studio or operations office running online.',
            },
            {
              term: 'The 5-Second Credibility Test',
              definition: 'Visitors immediately see WHO you are, WHAT you deliver, and the #1 NEXT STEP without visual clutter.',
            },
          ],
          diagramType: 'dev-lifecycle',
          mockupType: 'responsive-viewport',
          officialDocs: [
            {
              tool: 'MDN Web Docs',
              logoKey: 'mdn',
              title: 'How the Web Works — Official MDN Guide',
              description: 'Mozilla’s plain-English reference on browsers, servers, DNS, and HTTP.',
              url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
            },
          ],
          promptComparison: {
            title: 'Scoping a Client Build Before Generating UI',
            weakPrompt: 'Build me a nice barbing salon website with modern colors.',
            weakOutcome:
              'Produces generic lorem ipsum copy, fake testimonials, random purple gradients, and a booking button that opens nothing.',
            strongPrompt:
              'Build a mobile-responsive website for Oak & Steel Barbing Salon in Lekki, Lagos. Include Home, About, Services (with Naira prices from ₦8,000–₦25,000), and a validated Booking Request form that captures name, phone, service, and preferred slot with clear confirmation.',
            strongOutcome:
              'Produces tailored hospitality copy, aligned Naira pricing, clean navigation, and a working booking flow ready for real customers.',
            whyItWorks:
              'Specific business context, real currency, exact page scope, and explicit interactive behaviour remove guesswork for the AI.',
          },
          troubleshootingQA: [
            {
              id: 'qa-0-1',
              question: 'My AI-generated website looks impressive on my laptop, but looks broken on my client’s iPhone. Why?',
              context:
                'Sent a preview link to a salon owner on WhatsApp. Half the hero headline was cut off and the navbar wrapped onto 3 messy lines.',
              votes: 48,
              tags: ['responsive-design', 'mobile-qa', 'client-handover'],
              askerRole: 'First-time AI Web Builder',
              acceptedAnswer:
                'AI models optimise primarily for wide desktop viewports unless you explicitly instruct mobile breakpoints and test at 375px width before sending links.',
              fixSteps: [
                'Open Chrome DevTools (F12) → click the phone/tablet icon → test at 375px width.',
                'Check for horizontal page wobble, clipped headlines, or crowded navigation links.',
                'Prompt AI surgically: "Fix mobile layout at 375px: collapse navbar into a clean drawer and prevent headline overflow without changing desktop."',
              ],
            },
          ],
          realWorldExample: {
            title: 'Choosing the Right Build for Two Real Lagos Clients',
            scenario:
              'Client A runs a luxury barbershop and wants customers to inspect prices and book slots. Client B runs a secondary school needing parent admissions info plus a private staff dashboard to publish termly news.',
            outcome:
              'Client A gets a crisp 4-page business website with booking storage. Client B gets a hybrid public site + authenticated Admin CMS backed by Supabase and Clerk.',
          },
          warnings: [
            'AI-generated websites are NOT automatically secure, reliable, or production-ready. Always verify server-side access checks, form validation, and secret isolation before launching for a paying client.',
          ],
          commonMistakes: [
            'Judging a website purely by desktop visual appeal without clicking every button or testing on a phone.',
            'Promising complex banking or medical platforms without involving an experienced software engineer.',
          ],
          practicalExercise: {
            title: 'Run the 5-Second Professional Audit',
            instructions: [
              'Open 2 real Nigerian business websites on your smartphone.',
              'Write down whether each passes the 5-Second Credibility Test (clear headline, readable contrast, working mobile menu).',
              'Classify each as an Informational Website or a Web Application and note why.',
            ],
            expectedResult: 'A crisp personal QA benchmark you will apply to every site you build in this masterclass.',
          },
          knowledgeChecks: [
            {
              id: 'kc-0-1',
              question: 'Which project clearly requires a web application architecture rather than a static brochure website?',
              options: [
                'A graphic designer’s 1-page showcase with Behance links',
                'A company operations platform with staff login, role permissions, searchable database records, and analytics',
                'A wedding RSVP announcement with venue directions',
              ],
              correctIndex: 1,
              explanation:
                'Authentication, role-based access control, persistent searchable records, and live dashboards define a web application.',
            },
          ],
          takeaways: [
            'Understand website vs. web application before quoting or prompting.',
            'Professionalism comes from clarity, mobile ergonomics, real interactivity, and honest error handling.',
          ],
        },
      },
      {
        id: 'les-0-2',
        moduleId: 'mod-0-intro',
        order: 2,
        title: 'Traditional vs. AI-Assisted Development, Realistic Limits & Human Ownership',
        description:
          'Discover where AI gives you an unfair speed advantage, what AI still gets wrong consistently, and how to act as an accountable technical director.',
        durationMinutes: 16,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Compare traditional hand-coded timelines with structured AI-assisted delivery.',
          'List tasks AI handles well versus risks that demand human verification.',
          'Decide responsibly when to ship independently vs. bring in a senior software engineer.',
        ],
        content: {
          summary:
            'AI-assisted development shines brightest on rapid prototyping, MVPs, portfolios, landing pages, small business websites, and urgent client requirements. Yet AI carries zero accountability—you own client discovery, taste, verification, and security judgment.',
          philosophy: {
            whatItIs:
              'AI-assisted building shifts your job from manual typing to architectural direction: defining requirements, curating design, instructing in safe milestones, and auditing the live build.',
            whyItMatters:
              'Knowing what AI cannot do reliably keeps you from embarrassing client failures and builds lasting professional trust.',
            howItWorks:
              'You combine human business judgment with specialised AI tools: ChatGPT/Claude/Gemini for planning, Google Stitch for visual craft, Google AI Studio for implementation, and verified backend services (Supabase, Clerk, Paystack).',
            whereItIsUsed:
              'Freelance client sites, agency rapid prototypes, startup MVPs, institutional portals, and internal management dashboards.',
            howAiHelps:
              'Eliminates blank-page friction, accelerates responsive UI generation by 5–10x, and translates confusing error logs into plain English.',
            whatCanGoWrong:
              'AI can hallucinate fake database success messages, overwrite earlier working features during edits, or expose private API keys inside React client code.',
            howToEvaluate:
              'Never trust "Done! Everything works!"—refresh the page to prove persistence, inspect `.env.example` for secret boundaries, and test unauthorised access paths.',
            whenToUse:
              'Use AI-assisted workflows for standard business builds and MVPs. Bring in a senior software engineer for financial ledgers, healthcare compliance, or high-scale multi-tenant systems.',
          },
          keyConcepts: [
            {
              term: 'Technical Director Mindset',
              definition: 'You define the blueprint, enforce aesthetic restraint, test ruthlessly, and hold the final launch key.',
              analogy: 'A film director guiding camera, lighting, and sound—technology executes, taste and accountability stay human.',
            },
            {
              term: 'High-Risk Escalation Boundary',
              definition: 'Recognising when regulated data, large financial custody, or high concurrency demands an experienced engineer.',
            },
          ],
          diagramType: 'ai-workflow',
          troubleshootingQA: [
            {
              id: 'qa-0-2',
              question: 'AI told me "Payment and database are fully integrated", but refreshing the page erased all records!',
              context:
                'Built a restaurant reservation form in one prompt. Submitting showed "Table Booked!", yet after F5 reload the admin list was completely empty.',
              votes: 73,
              tags: ['state-vs-database', 'persistence', 'ai-hallucination'],
              askerRole: 'Aspiring Freelancer',
              acceptedAnswer:
                'By default, AI often stores form submissions only in temporary React memory (`useState`) unless you explicitly require a real backend API route + database table (like Supabase/PostgreSQL).',
              fixSteps: [
                'Always run the "Hard Refresh Test" (Ctrl+Shift+R) after submitting any form.',
                'Inspect the Network tab to verify a real `POST /api/...` call returned HTTP 200/201.',
                'Explicitly instruct AI to persist records server-side in PostgreSQL/Supabase rather than browser state.',
              ],
            },
          ],
          warnings: [
            'Never hand over a website handling real customer payments or private accounts without testing that locked data is withheld on the server—not merely hidden visually.',
          ],
          takeaways: [
            'AI accelerates implementation; humans own strategy, visual taste, testing, and ethical boundaries.',
            'Always run the Hard Refresh Test and Mobile Test before celebrating.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-1-foundations',
    number: 1,
    code: 'Module 1',
    title: 'Website Development Foundations',
    subtitle: 'Browsers, servers, frontend vs. backend, static vs. dynamic sites, domains, hosting, and client discovery.',
    description:
      'Build the essential mental map of the web. Understand how browsers talk to servers, how domains and hosting connect, why frontend and backend must stay separated, and how to turn vague client ideas into clear specs.',
    learningObjectives: [
      'Trace the full browser-to-DNS-to-server request/response cycle.',
      'Explain frontend vs. backend and static vs. dynamic websites in plain English.',
      'Configure domains, DNS records, HTTPS, and hosting confidently for clients.',
      'Run a structured client requirements interview that prevents scope creep.',
    ],
    videos: [
      {
        id: 'vid-m1-1',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-1',
        title: 'How the Internet Works in 5 Minutes',
        creator: 'Aaron',
        youtubeUrl: 'https://www.youtube.com/watch?v=7_LPdttKXPc',
        videoId: '7_LPdttKXPc',
        whatYouWillLearn:
          'Visual 5-minute explanation of how browsers, domains, DNS, and web hosting servers deliver pages to any device.',
        verified: true,
      },
      {
        id: 'vid-m1-2',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-1',
        title: 'HTTP Crash Course & Exploration',
        creator: 'Traversy Media',
        youtubeUrl: 'https://www.youtube.com/watch?v=iYM2zFP3Zn0',
        videoId: 'iYM2zFP3Zn0',
        whatYouWillLearn:
          'See how browsers send GET/POST requests, headers, and status codes (200, 401, 404, 500) to servers in real life.',
        verified: true,
      },
      {
        id: 'vid-m1-3',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-2',
        title: 'Front End vs Back End Explained',
        creator: 'Simplilearn',
        youtubeUrl: 'https://www.youtube.com/watch?v=PRSyHTajxPk',
        videoId: 'PRSyHTajxPk',
        whatYouWillLearn:
          'Clear breakdown of what lives in the browser (Frontend) versus what stays protected on the server and database (Backend).',
        verified: true,
      },
      {
        id: 'vid-m1-4',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-2',
        title: 'What is an API? (in 3 minutes)',
        creator: 'MuleSoft Videos',
        youtubeUrl: 'https://www.youtube.com/watch?v=s7wmiS2mSXY',
        videoId: 's7wmiS2mSXY',
        whatYouWillLearn:
          'The clearest 3-minute restaurant-waiter analogy for how frontend screens and backend servers exchange data safely.',
        verified: true,
      },
      {
        id: 'vid-m1-5',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-3',
        title: 'Discovery call script for landing more web design projects',
        creator: 'Danbee Shin',
        youtubeUrl: 'https://www.youtube.com/watch?v=P3aJzML8yrk',
        videoId: 'P3aJzML8yrk',
        whatYouWillLearn:
          'Practical discovery call questions to uncover real client goals, prevent scope creep, and write a clean 1-page specification.',
        verified: true,
      },
      {
        id: 'vid-m1-6',
        moduleId: 'mod-1-foundations',
        lessonId: 'les-1-3',
        title: 'Discovery calls for Designers: Pricing, Timeline & Win Clients',
        creator: 'Shirls',
        youtubeUrl: 'https://www.youtube.com/watch?v=Q6Sn_K7Ag4M',
        videoId: 'Q6Sn_K7Ag4M',
        whatYouWillLearn:
          'How to scope pages, timelines, and budgets like a confident consultant before writing your first AI prompt.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-1-1',
        moduleId: 'mod-1-foundations',
        order: 1,
        title: 'How Browsers, Servers, Domains & Hosting Actually Work',
        description:
          'Follow the exact journey of a click—from typing a `.com` or `.ng` domain to seeing a styled page render cleanly on screen.',
        durationMinutes: 15,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Trace DNS lookup, HTTPS request, server logic, and browser rendering.',
          'Explain domain registrar vs. hosting provider cleanly to non-technical clients.',
          'Differentiate static brochure sites from dynamic database-powered sites.',
        ],
        content: {
          summary:
            'Every website on earth runs on one simple conversation: a visitor’s browser sends a request to a server, and the server replies with files or data. Mastering this single loop turns confusing web glitches into simple 2-minute diagnoses.',
          philosophy: {
            whatItIs:
              'A browser (Chrome, Safari, Edge) displays interfaces on the user’s device. A server is an always-on computer hosting your website files, API rules, and database connections. DNS is the global phonebook linking domain names to server addresses.',
            whyItMatters:
              'Clients routinely confuse buying a domain name with paying for hosting, or panic when DNS takes 30 minutes to propagate. Clear foundations make you sound like a seasoned pro.',
            howItWorks:
              'Visitor enters domain → DNS resolves server IP → Browser sends encrypted HTTPS request → Hosting server returns HTML/JS/CSS or live JSON data → Browser paints the screen.',
            whereItIsUsed:
              'Every website launch, custom domain connection, SSL padlock setup, and server error debug.',
            howAiHelps:
              'AI can walk you through exact DNS `A` and `CNAME` records for Namecheap, Whogohost, Cloudflare, or Vercel once you know what you are connecting.',
            whatCanGoWrong:
              'Pointing DNS to the wrong IP, forgetting SSL/HTTPS (causing "Not Secure" warnings), or expecting a static host to run server-side Paystack verification.',
            howToEvaluate:
              'Test your live custom domain on mobile data in Incognito mode and confirm the HTTPS padlock loads cleanly with zero mixed-content errors.',
            whenToUse:
              'Whenever quoting infrastructure costs to clients or preparing a project for production launch.',
          },
          keyConcepts: [
            {
              term: 'Domain Name',
              definition: 'The readable address visitors type (e.g., isaacameh.com).',
              analogy: 'The street address printed on your business card.',
            },
            {
              term: 'Web Hosting',
              definition: 'The rented server computing space where your website and backend actually live and run.',
              analogy: 'The physical building standing at that street address.',
            },
            {
              term: 'Static vs. Dynamic Website',
              definition: 'Static serves identical pre-built files to everyone. Dynamic fetches live personalised records from a server/database.',
            },
          ],
          diagramType: 'browser-server',
          mockupType: 'devtools-network',
          officialDocs: [
            {
              tool: 'MDN Web Docs',
              logoKey: 'mdn',
              title: 'An Overview of HTTP',
              description: 'Understand status codes (200, 401, 403, 404, 500) and client-server communication.',
              url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
            },
          ],
          troubleshootingQA: [
            {
              id: 'qa-1-1',
              question: 'My client bought a domain on Namecheap, why does opening it still show a "Parked Domain" page?',
              context: 'We deployed the finished salon website on our hosting platform, but typing the custom .com address shows ads.',
              votes: 61,
              tags: ['dns', 'domains', 'deployment'],
              askerRole: 'Freelance Web Builder',
              acceptedAnswer:
                'Buying a domain only reserves the name—it stays pointed at the registrar’s default parking page until you update its DNS A/CNAME records to point at your hosting provider.',
              fixSteps: [
                'Open your hosting dashboard → Domains → Add Custom Domain to get the exact A / CNAME target values.',
                'Log into Namecheap/Cloudflare → Advanced DNS → replace parked records with those exact values.',
                'Wait 10–60 minutes for DNS propagation and verify HTTPS auto-provisions.',
              ],
            },
          ],
          knowledgeChecks: [
            {
              id: 'kc-1-1',
              question: 'What is the cleanest analogy for explaining Domain vs. Hosting to a client?',
              options: [
                'Domain is the paint colour; hosting is the logo',
                'Domain is the street address; hosting is the rented building where the shop actually operates',
                'Domain and hosting are the exact same subscription',
              ],
              correctIndex: 1,
              explanation: 'A domain directs traffic to an address, while hosting supplies the server running your website files and backend.',
            },
          ],
          takeaways: [
            'Browser asks and renders; Server verifies and replies.',
            'Always explain Domain (annual name) + Hosting (running server) clearly in client proposals.',
          ],
        },
      },
      {
        id: 'les-1-2',
        moduleId: 'mod-1-foundations',
        order: 2,
        title: 'Frontend vs. Backend Trust Boundaries & Website Architecture',
        description:
          'Learn why every secure web application splits visible screens (Frontend) from private rules and secrets (Backend).',
        durationMinutes: 16,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Distinguish frontend responsibilities from backend responsibilities cleanly.',
          'Explain why Paystack secret keys, coupons, and locked lessons must be enforced on the backend.',
          'Map a clean 3-tier architecture (Frontend → Backend API → Database).',
        ],
        content: {
          summary:
            'Anyone can open Chrome DevTools and read every line of your frontend code in 3 seconds. Understanding the Frontend vs. Backend trust boundary is the single biggest difference between an amateur prototype and a safe production platform.',
          philosophy: {
            whatItIs:
              'Frontend is the public interface running inside the visitor’s browser. Backend is the private server running under your control that holds secrets, verifies payments, checks permissions, and talks to the database.',
            whyItMatters:
              'If an AI hides paid lessons only using frontend CSS or checks a coupon discount only in React state, any savvy user can bypass it without paying a single kobo.',
            howItWorks:
              'Frontend sends an authenticated request (e.g., `POST /api/payments/initialize` with `{ couponCode }`). Backend looks up the real price and coupon limits in the database, computes the true Naira amount, and verifies payment directly with Paystack.',
            whereItIsUsed:
              'Every course platform, school admin CMS, e-commerce checkout, and business management portal.',
            howAiHelps:
              'When you explicitly instruct AI: "Enforce all premium checks, coupon math, and Paystack verification strictly on the Express backend," AI structures clean API routes instead of leaky client shortcuts.',
            whatCanGoWrong:
              'Putting `PAYSTACK_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` into a `VITE_*` frontend variable exposes your entire database and payment account to the public internet.',
            howToEvaluate:
              'Open `.env.example` and confirm no secret key starts with `VITE_`. Inspect network responses on locked pages to confirm private content is genuinely absent.',
            whenToUse:
              'Before building any site with logins, paid content, private dashboards, or stored customer data.',
          },
          keyConcepts: [
            {
              term: 'Trust Boundary',
              definition: 'The dividing line between untrusted user devices (browsers) and your controlled server.',
              analogy: 'The bulletproof glass between a bank lobby and the cash vault.',
            },
            {
              term: 'Server-Authoritative Pricing',
              definition: 'The server always looks up prices and validates coupons itself—never trusting a total sent from the browser.',
            },
          ],
          diagramType: 'frontend-backend',
          mockupType: 'env-audit',
          warnings: [
            'Never place secret keys (`PAYSTACK_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CLERK_SECRET_KEY`, `RESEND_API_KEY`) inside frontend React files.',
          ],
          takeaways: [
            'Frontend is public presentation—never trust it to enforce paywalls or admin permissions.',
            'Backend is the single source of truth for auth, coupons, payments, and database writes.',
          ],
        },
      },
      {
        id: 'les-1-3',
        moduleId: 'mod-1-foundations',
        order: 3,
        title: 'Client Requirements Discovery & Scoping Like a Consultant',
        description:
          'Turn vague client voice notes into a signed 1-page specification that keeps every project profitable and stress-free.',
        durationMinutes: 15,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Ask the 8 high-leverage discovery questions before quoting any project.',
          'Separate "Phase 1 Launch Essentials" from "Phase 2 Nice-to-Haves".',
          'Convert client notes into a structured AI-ready specification document.',
        ],
        content: {
          summary:
            'Projects rarely fail because AI could not build a button—they fail because the builder and the client imagined two completely different websites. Ten minutes of structured discovery saves ten hours of unpaid revisions.',
          philosophy: {
            whatItIs:
              'Client discovery is a structured conversation capturing business goals, target audience, required pages, real user actions, content readiness, and launch deadlines.',
            whyItMatters:
              'Clear scope lets you price fairly, prompt AI with precision, and avoid endless "can you also add a mobile app?" surprises.',
            howItWorks:
              'Ask 8 focused questions → summarise into a 1-page Website Blueprint → get client sign-off → feed that exact approved blueprint into Google Stitch and Google AI Studio.',
            whereItIsUsed:
              'Every freelance client kickoff and internal startup MVP kickoff.',
            howAiHelps:
              'Paste raw client call notes into ChatGPT or Claude to generate a clean client-facing scope summary and asset checklist in 30 seconds.',
            whatCanGoWrong:
              'Starting to design before getting the client’s real services, prices, photos, and contact info leads to stalling halfway through the build.',
            howToEvaluate:
              'Can a stranger read your 1-page brief and immediately list every page, every form, and what "finished" looks like? If yes, your scope is tight.',
            whenToUse:
              'Before accepting a deposit or writing the first design prompt on any client project.',
          },
          keyConcepts: [
            {
              term: 'Scope Lock',
              definition: 'A written list of exact pages and features included in the agreed fee so additions are quoted transparently.',
            },
            {
              term: 'Client Asset Checklist',
              definition: 'Exact list of logo files, real photos, service prices, address, and opening hours needed from the client before launch.',
            },
          ],
          prompts: [INITIAL_PROMPT_LIBRARY[0]],
          takeaways: [
            'Clarity before prompting prevents 80% of wasted AI iterations and client revisions.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-2-building-blocks',
    number: 2,
    code: 'Module 2',
    title: 'Understanding the Building Blocks of Websites',
    subtitle: 'HTML, CSS, JavaScript, React components, responsive design, Express APIs, PostgreSQL, SQL, Auth & Permissions.',
    description:
      'Learn what each web technology actually does—without memorising syntax—so you can speak accurately to AI, inspect architecture diagrams, and diagnose bugs effortlessly.',
    learningObjectives: [
      'Explain the exact role of HTML, CSS, JavaScript, and reusable React components.',
      'Understand how responsive breakpoints keep layouts clean across phones and desktops.',
      'Trace REST API requests through an Express server into PostgreSQL tables.',
      'Distinguish Authentication (identity) from Authorisation (role & access permissions).',
    ],
    videos: [
      {
        id: 'vid-m2-1',
        moduleId: 'mod-2-building-blocks',
        lessonId: 'les-2-1',
        title: 'HTML Crash Course For Absolute Beginners',
        creator: 'Traversy Media',
        youtubeUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
        videoId: 'UB1O30fR-EE',
        whatYouWillLearn:
          'Understand semantic headings, sections, links, forms, and buttons so you can direct AI accurately when structuring pages.',
        verified: true,
      },
      {
        id: 'vid-m2-2',
        moduleId: 'mod-2-building-blocks',
        lessonId: 'les-2-1',
        title: 'Learn CSS in 20 Minutes',
        creator: 'Web Dev Simplified',
        youtubeUrl: 'https://www.youtube.com/watch?v=1PnVor36_40',
        videoId: '1PnVor36_40',
        whatYouWillLearn:
          'A fast visual tour of spacing, layout grids, colours, and responsive breakpoints without memorising syntax.',
        verified: true,
      },
      {
        id: 'vid-m2-3',
        moduleId: 'mod-2-building-blocks',
        lessonId: 'les-2-1',
        title: 'React Tutorial for Beginners',
        creator: 'Programming with Mosh',
        youtubeUrl: 'https://www.youtube.com/watch?v=SqcY0GlETPk',
        videoId: 'SqcY0GlETPk',
        whatYouWillLearn:
          'Understand why modern AI builders generate modular React components instead of giant HTML files.',
        verified: true,
      },
      {
        id: 'vid-m2-4',
        moduleId: 'mod-2-building-blocks',
        lessonId: 'les-2-2',
        title: 'How to build a REST API with Node js & Express',
        creator: 'Programming with Mosh',
        youtubeUrl: 'https://www.youtube.com/watch?v=pKd0Rpw7O48',
        videoId: 'pKd0Rpw7O48',
        whatYouWillLearn:
          'See how Express backend routes receive frontend requests, validate data, and return clean JSON responses.',
        verified: true,
      },
      {
        id: 'vid-m2-5',
        moduleId: 'mod-2-building-blocks',
        lessonId: 'les-2-2',
        title: 'Learn PostgreSQL Tutorial - Full Course for Beginners',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=qw--VYLpxG4',
        videoId: 'qw--VYLpxG4',
        whatYouWillLearn:
          'Understand relational tables, primary/foreign keys, and SQL queries so you can inspect and verify Supabase schemas confidently.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-2-1',
        moduleId: 'mod-2-building-blocks',
        order: 1,
        title: 'HTML, CSS, JavaScript, React Components & Responsive Design',
        description:
          'Master the 4 frontend layers conceptually so you always know whether a bug is structure, styling, interactivity, or component organisation.',
        durationMinutes: 17,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Distinguish HTML structure, CSS styling, JavaScript interactivity, and React components.',
          'Explain why modular React components prevent messy AI rewrites.',
          'Audit responsive breakpoints across 375px mobile and 1440px desktop viewports.',
        ],
        content: {
          summary:
            'Every website screen is built from four cooperative layers. You never have to memorise raw tags or CSS grid math—you just need to recognise which layer owns each visual or interactive issue so you can direct AI surgically.',
          philosophy: {
            whatItIs:
              'HTML is the skeleton (headings, buttons, inputs). CSS is the visual craft (typography, dark obsidian palette, spacing, responsive grids). JavaScript is the behaviour (clicks, modals, form checks). React bundles pieces into reusable components.',
            whyItMatters:
              'Saying "the button doesn’t save" (JavaScript/API) vs. "the cards overlap on mobile" (CSS responsive grid) cuts AI debugging time in half.',
            howItWorks:
              'React builds a page like architectural Lego: one NavigationBar, one LessonCard, one CheckoutModal—so updating one component updates every page consistently.',
            whereItIsUsed: 'Every modern React + Tailwind CSS project generated in Google AI Studio.',
            howAiHelps: 'AI generates clean React + Tailwind components rapidly when you specify clear layout sections and mobile stacking rules.',
            whatCanGoWrong: 'Letting AI dump 1,800 lines into a single `App.tsx` file makes later edits brittle and hard to maintain.',
            howToEvaluate: 'Ask AI to organise features into modular components and always test mobile width (375px) plus keyboard focus.',
            whenToUse: 'Whenever reviewing layouts, requesting visual polish, or fixing interactive controls.',
          },
          keyConcepts: [
            { term: 'HTML (Structure)', definition: 'Semantic headings, links, forms, tables, and buttons.', analogy: 'The architectural blueprint and framing walls.' },
            { term: 'CSS / Tailwind (Visual Craft)', definition: 'Typography, colours, whitespace, dark scrims, and responsive breakpoints.', analogy: 'Interior lighting, material finishes, and furniture alignment.' },
            { term: 'JavaScript + React Components', definition: 'Live interactivity packaged into reusable modular blocks.', analogy: 'Smart modular rooms you can update independently without tearing down the house.' },
          ],
          mockupType: 'responsive-viewport',
          officialDocs: [
            {
              tool: 'React Official Docs',
              logoKey: 'react',
              title: 'Thinking in React — Component Architecture',
              description: 'Official visual guide to breaking any UI design into clean reusable components.',
              url: 'https://react.dev/learn/thinking-in-react',
            },
          ],
          takeaways: [
            'Keep React components modular so future AI iterations stay isolated and safe.',
            'Always specify both desktop (1440px) and mobile (375px) expectations.',
          ],
        },
      },
      {
        id: 'les-2-2',
        moduleId: 'mod-2-building-blocks',
        order: 2,
        title: 'APIs, Express Servers, PostgreSQL, SQL, Auth & Authorisation',
        description:
          'See how frontend buttons talk through APIs to an Express server and PostgreSQL database—protected by identity and role checks.',
        durationMinutes: 19,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Trace GET/POST API requests and HTTP status codes (200, 401, 403, 404, 500).',
          'Understand how PostgreSQL stores organised rows across linked tables.',
          'Contrast Authentication (Who are you?) vs. Authorisation (What are you permitted to access?).',
        ],
        content: {
          summary:
            'Whenever a student applies a promo coupon, checks out via Paystack, or opens a locked module, an API carries the message from React to Express, which validates identity, checks permissions, and queries PostgreSQL safely.',
          philosophy: {
            whatItIs:
              'An API is the structured contract between screens and servers. Express is the Node.js server handling API routes. PostgreSQL is a relational SQL database storing structured tables.',
            whyItMatters:
              'Understanding APIs and SQL tables unlocks high-value client work: restaurant reservations, school CMS portals, and management dashboards.',
            howItWorks:
              'Browser sends JSON request with an `Authorization: Bearer` token → Express checks identity (Auth) and role/premium rights (Authorisation) → runs parameterized SQL query → returns JSON response.',
            whereItIsUsed: 'Every dynamic website, SaaS tool, booking app, and e-learning platform.',
            howAiHelps: 'AI drafts clean REST routes, validation checks, and PostgreSQL schemas once you name your tables and access rules.',
            whatCanGoWrong: 'Checking only login status without checking role—allowing a normal student to hit an `/api/admin/*` route.',
            howToEvaluate: 'Test both authorised users AND unauthorised attempts (signed-out or wrong-role users should get HTTP 401/403).',
            whenToUse: 'Any time user data, bookings, accounts, or paid access must persist reliably.',
          },
          keyConcepts: [
            { term: 'REST API + JSON', definition: 'Structured request/response format carrying clean data between frontend and backend.', analogy: 'A restaurant order slip moving cleanly between dining table and kitchen.' },
            { term: 'Authentication vs. Authorisation', definition: 'Authentication verifies identity (sign-in). Authorisation verifies permission (free vs. paid vs. admin).', analogy: 'Showing your passport at the airport (Authentication) vs. boarding First Class (Authorisation).' },
          ],
          diagramType: 'api-lifecycle',
          troubleshootingQA: [
            {
              id: 'qa-2-2',
              question: 'Why does my frontend show "401 Unauthorized" or "403 Forbidden" when calling my new Express API?',
              context: 'Signed in as a student, tried hitting `/api/admin/coupons`, and received HTTP 403.',
              errorSnippet: 'POST /api/admin/coupons -> 403 Forbidden {"error":"Administrator privileges are required"}',
              votes: 52,
              tags: ['http-403', 'rbac', 'express-auth'],
              askerRole: 'Course Builder',
              acceptedAnswer:
                'HTTP 401 means the server does not know WHO you are (missing/expired sign-in token). HTTP 403 means the server knows who you are, and intentionally blocked you because your role lacks permission—which means your security is working!',
              fixSteps: [
                'If you get 401 unexpectedly: verify the `Authorization: Bearer <token>` header is attached.',
                'If you get 403 on an admin route: confirm you are signed in with the designated Instructor Admin email (`mularn622@gmail.com`).',
              ],
            },
          ],
          takeaways: [
            '401 = Who are you? 403 = I know who you are, and you are not allowed here.',
            'Always enforce both Authentication and Authorisation on the server.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-3-prompting',
    number: 3,
    code: 'Module 3',
    title: 'AI Ideation and Prompt Engineering',
    subtitle: 'Directing ChatGPT, Claude, and Gemini to plan architectures, write surgical prompts, clone reference layouts cleanly, and critique weak builds.',
    description:
      'Replace guesswork prompting with repeatable engineering communication. Learn when to reach for ChatGPT, Claude, or Gemini, how to turn client ideas into clear specs, how to reverse-engineer and ethically rebuild any world-class reference website step-by-step, and how to transform weak prompts into studio-grade outputs.',
    learningObjectives: [
      'Choose effectively between ChatGPT, Claude, and Gemini across ideation, planning, and critique.',
      'Apply the 5-part structured prompt blueprint (Role, Context, Scope, Constraints, Guardrails).',
      'Rewrite weak prompts into clear, testable instructions.',
      'Clone and ethically adapt any high-craft reference website using the 5-Stage Forensic AI Workflow.',
      'Use AI as a ruthless QA and UX reviewer before client demos.',
    ],
    videos: [
      {
        id: 'vid-m3-1',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-1',
        title: 'Master the Perfect ChatGPT Prompt Formula (in just 8 minutes)!',
        creator: 'Jeff Su',
        youtubeUrl: 'https://www.youtube.com/watch?v=jC4v5AS4RIM',
        videoId: 'jC4v5AS4RIM',
        whatYouWillLearn:
          'Learn the 6-part Task, Context, Exemplars, Persona, Format, and Tone formula to immediately stop getting generic AI responses.',
        verified: true,
      },
      {
        id: 'vid-m3-2',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-1',
        title: 'Prompt Engineering Tutorial – Master ChatGPT and LLM Responses',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=_ZvnD73m40o',
        videoId: '_ZvnD73m40o',
        whatYouWillLearn:
          'Deep dive into structured prompting, giving models rich context, and eliminating vague or hallucinated answers.',
        verified: true,
      },
      {
        id: 'vid-m3-3',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-2',
        title: "You SUCK at Prompting AI (Here's the secret)",
        creator: 'NetworkChuck',
        youtubeUrl: 'https://www.youtube.com/watch?v=pwWBcsxEoLk',
        videoId: 'pwWBcsxEoLk',
        whatYouWillLearn:
          'See why vague prompts break builds and how tightening constraints and feedback loops transforms AI output quality.',
        verified: true,
      },
      {
        id: 'vid-m3-4',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-2',
        title: 'AI Prompt Tip: Make ChatGPT Critique Its Own Answer',
        creator: 'PromodeAI',
        youtubeUrl: 'https://www.youtube.com/watch?v=hzk3gFl3fAg',
        videoId: 'hzk3gFl3fAg',
        whatYouWillLearn:
          'Use self-critique prompts to force AI to inspect its own flaws, missing edge cases, and weak UX before you ship.',
        verified: true,
      },
      {
        id: 'vid-m3-5',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-3',
        title: 'How I created a UI plan for a $2000 MVP with ChatGPT',
        creator: 'In The Lines of Code',
        youtubeUrl: 'https://www.youtube.com/watch?v=Uc2puC1fEEg',
        videoId: 'Uc2puC1fEEg',
        whatYouWillLearn:
          'Walk through mapping out full page navigation, user journeys, and screen layouts with ChatGPT before opening a UI tool.',
        verified: true,
      },
      {
        id: 'vid-m3-6',
        moduleId: 'mod-3-prompting',
        lessonId: 'les-3-3',
        title: 'Build a Luxury Cinematic Website with AI: ChatGPT & Claude',
        creator: 'Harshad Patil Official',
        youtubeUrl: 'https://www.youtube.com/watch?v=mNtTRpQKjY0',
        videoId: 'mNtTRpQKjY0',
        whatYouWillLearn:
          'See how defining matching hero imagery, motion direction, and editorial aesthetic taste upfront elevates a site from basic to premium.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-3-1',
        moduleId: 'mod-3-prompting',
        order: 1,
        title: 'Using ChatGPT, Claude & Gemini for Ideation, Specs & Surgical Prompting',
        description:
          'Master the 5-part prompt blueprint and inspect real Before & After prompt makeovers that elevate output quality immediately.',
        durationMinutes: 18,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Combine ChatGPT, Claude, and Gemini strategically across project stages.',
          'Apply the Role + Context + Scope + Visual Constraints + Do-Not-Break formula.',
          'Break large websites into 4–6 clean, verifiable milestones.',
        ],
        content: {
          summary:
            'Prompt engineering is not magic secret words—it is clear product leadership. When you give AI ambiguous wishes, it falls back on cliché templates. When you give it structured context and constraints, it builds like a disciplined team.',
          philosophy: {
            whatItIs:
              'Structured prompting means giving an AI model the exact business goal, target user, layout constraints, interactive rules, and preservation boundaries needed to execute cleanly.',
            whyItMatters:
              'One crisp 12-line specification saves 25 frustrating "no, that’s not what I meant" back-and-forth turns.',
            howItWorks:
              'Brainstorm and write your 1-page website plan with ChatGPT, Claude, or Gemini first. Slice that plan into logical milestones (Visual Shell → Core Pages → Interactive Forms → Backend/Database → QA Polish).',
            whereItIsUsed: 'Client discovery, copywriting, Stitch design briefs, Google AI Studio builds, and pre-launch audits.',
            howAiHelps:
              'ChatGPT shines for rapid business brainstorming and copy drafts; Claude excels at structured specifications and careful UX/code critique; Gemini excels with multimodal references and Google AI Studio execution.',
            whatCanGoWrong:
              'Stuffing 30 unrelated features into a single prompt causes AI to rush, skip edge cases, or invent fake placeholder data.',
            howToEvaluate:
              'Ask before sending: "Could a skilled human freelancer build this accurately from my prompt without asking 10 follow-up questions?"',
            whenToUse: 'Before starting any build and before every major feature milestone.',
          },
          keyConcepts: [
            { term: 'Iterative Decomposition', definition: 'Shipping in small verified layers instead of asking AI to build everything at once.' },
            { term: 'Negative Constraints', definition: 'Explicitly telling AI what to avoid (e.g., "Avoid generic left-text / right-box hero splits, neon purple gradients, or lorem ipsum").' },
          ],
          promptComparison: {
            title: 'Before & After: Directing a Restaurant Website Build',
            weakPrompt: 'Create a cool restaurant website with a menu and booking form.',
            weakOutcome:
              'Generic white template with 3 placeholder dishes in USD, broken booking submit button, and zero mobile menu polish.',
            strongPrompt:
              'Build a dark editorial website for Zaria Table Bistro in Abuja. Sections: full-bleed culinary hero, interactive categorised menu (Starters, Grills, Drinks) with aligned Naira prices, food gallery, and a Table Reservation form backed by POST /api/reservations that validates party size (1–20) and shows a confirmation code.',
            strongOutcome:
              'Bespoke hospitality atmosphere, real category filter tabs, Nigerian Naira pricing, and a validated server-backed booking flow.',
            whyItWorks:
              'Clear brand mood, explicit sections, real currency, exact validation bounds, and backend persistence expectation.',
          },
          officialDocs: [
            {
              tool: 'OpenAI / ChatGPT',
              logoKey: 'chatgpt',
              title: 'OpenAI Prompt Engineering Guide',
              description: 'Official strategies for writing clear instructions, reference text, and iterative steps.',
              url: 'https://platform.openai.com/docs/guides/prompt-engineering',
            },
            {
              tool: 'Anthropic / Claude',
              logoKey: 'claude',
              title: 'Claude Prompt Engineering Overview',
              description: 'Anthropic’s structured prompting best practices for clear specifications and review.',
              url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
            },
            {
              tool: 'Google Gemini',
              logoKey: 'gemini',
              title: 'Gemini Prompt Design Strategies',
              description: 'Official Google guide for multimodal context and structured Gemini instructions.',
              url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies',
            },
          ],
          prompts: [INITIAL_PROMPT_LIBRARY[0], INITIAL_PROMPT_LIBRARY[3]],
          knowledgeChecks: [
            {
              id: 'kc-3-1',
              question: 'Why do negative constraints (telling AI what NOT to do) dramatically improve design output?',
              options: [
                'They make the AI respond faster',
                'They steer the model away from generic overused templates and prevent unwanted regressions on working sections',
                'They reduce hosting costs',
              ],
              correctIndex: 1,
              explanation:
                'Without guardrails, AI defaults to average internet patterns; naming what to avoid and what to preserve keeps quality sharp.',
            },
          ],
          takeaways: [
            'Plan in ChatGPT, Claude, or Gemini BEFORE opening your builder.',
            'Include Role, Context, Exact Scope, Visual Constraints, and Do-Not-Break guardrails.',
          ],
        },
      },
      {
        id: 'les-3-2',
        moduleId: 'mod-3-prompting',
        order: 2,
        title: 'Improving Weak Prompts & Using AI to Review and Critique Builds',
        description:
          'Learn how to diagnose mediocre AI outputs, write surgical follow-up fixes, and run structured peer reviews before launching.',
        durationMinutes: 15,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Diagnose why an AI response felt generic or incomplete.',
          'Write surgical edit prompts that fix one section without breaking others.',
          'Run a 4-point AI review covering UX, mobile layout, edge cases, and security.',
        ],
        content: {
          summary:
            'Your first AI draft is raw clay, never the final sculpture. Great AI builders separate themselves in Turns 2 through 6—critiquing spacing, copy authenticity, interactive states, and edge cases with surgical clarity.',
          keyConcepts: [
            { term: 'Symptom-First Bug Prompting', definition: 'Describing exact action clicked, expected outcome, actual behaviour, and exact error text.' },
            { term: 'Second-Model Critique', definition: 'Using Claude or ChatGPT to independently review a layout or backend route you built in Google AI Studio.' },
          ],
          troubleshootingQA: [
            {
              id: 'qa-3-2',
              question: 'Whenever I tell AI "Fix the mobile spacing", it randomly changes my colours and deletes my navbar links!',
              context: 'Asked AI for a quick tweak and it rewrote the whole homepage in a completely different style.',
              votes: 89,
              tags: ['prompt-refinement', 'regressions', 'context-control'],
              askerRole: 'Masterclass Student',
              acceptedAnswer:
                'Broad prompts like "fix spacing" invite the model to re-generate the whole page creatively. Always anchor edits to the exact section and add an explicit preservation rule.',
              fixSteps: [
                'Name the exact section: "In the Pricing section ONLY..."',
                'Describe the exact change: "...stack the two columns vertically below 768px with 24px gap."',
                'Add the preservation lock: "Keep the existing dark obsidian palette, typography, and top navigation completely unchanged."',
              ],
            },
          ],
          takeaways: [
            'Treat every build as iterative: Foundation → Features → Critique → Surgical Polish.',
          ],
        },
      },
      {
        id: 'les-3-3',
        moduleId: 'mod-3-prompting',
        order: 3,
        title: 'Full-Experience Ideation: Planning Navbar, Dedicated Pages, Matching Hero Imagery, Scroll Animations & Footer',
        description:
          'Before touching Google Stitch or Google AI Studio, plan the entire premium user experience—every nav link, inner page hero photograph, scroll-triggered list animation, footer column, and customizable design taste.',
        durationMinutes: 22,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Architect the complete site skeleton in ChatGPT or Claude before generating a single screen: Navbar, Homepage cadence, Dedicated Inner Pages, and Footer.',
          'Specify domain-authentic photography for every page’s hero backdrop (e.g., real plated Nigerian/continental food for restaurants, master barber studio shots for salons, campus architecture for schools).',
          'Plan tactile motion polish—such as smooth scroll-triggered staggered upward reveals for lists, menus, and service cards.',
          'Understand that every visual mood preset in this course is customizable to your own aesthetic taste or your client’s brand identity.',
        ],
        content: {
          summary:
            'Why do some AI-assisted websites immediately look like a ₦500,000 studio production while others look like a rushed 1-page template? Because great builders plan the ENTIRE experience during ideation—not just "make a homepage." In ChatGPT or Claude, you deliberately specify: (1) every item in the Navigation Bar, (2) the exact section-by-section Homepage story, (3) every Dedicated Inner Page and its matching full-bleed hero photograph, (4) subtle scroll-triggered upward animations as lists and cards enter the viewport, and (5) a clean multi-column Footer. Best of all, every design direction you learn here is a flexible blueprint—you can adapt colours, light vs. dark theme, typography, and imagery freely to match your taste or your client’s brand.',
          philosophy: {
            whatItIs:
              'Full-Experience Ideation is designing the entire visitor journey on paper (inside ChatGPT or Claude) before visual or code generation: Navbar structure, Homepage narrative flow, Dedicated Pages with domain-matched hero photography, Scroll-Reveal motion choreography, and Footer utility.',
            whyItMatters:
              'If you omit inner pages, photography direction, or scroll animations during ideation, AI falls back to a flat single page with generic stock icons and lifeless static blocks. Clients immediately feel the difference when every dedicated page (Menu, Admissions, Services, Contact) opens with a crisp, domain-matching hero photograph and smooth scroll-up reveals.',
            howItWorks:
              'In ChatGPT or Claude, prompt for a 6-part Experience Specification: (1) Brand & Customizable Visual Taste, (2) Single-row Navbar links & single CTA, (3) Homepage section cadence, (4) Dedicated Inner Pages + matching hero photo subject for each page, (5) Motion rules (staggered upward scroll reveals for lists/cards + subtle image zoom), and (6) Grounded Footer architecture.',
            whereItIsUsed:
              'Every single client build in Module 8 (Barbing Salon, Restaurant, Private School Portal, Management App) and your Module 9 Personal Portfolio Assignment.',
            howAiHelps:
              'ChatGPT and Claude excel at turning a 5-line client brief into a rich, structured Experience Specification you can hand directly to Google Stitch (for visual design) and Google AI Studio (for live build).',
            whatCanGoWrong:
              'Over-animating every paragraph with bouncy spin effects, putting 9 links in a crowded navbar, or using random unrelated stock photos (like a European café photo on a Lagos smokehouse menu).',
            howToEvaluate:
              'Read your Experience Specification aloud: Can you picture the exact hero photo on EVERY page? Does the navbar stay calm with 3–5 links? Do scroll animations feel refined and readable on a smartphone? And does the visual palette fit THIS client’s taste rather than a rigid cookie-cutter theme?',
            whenToUse:
              'At Stage 1 of every project—before opening Google Stitch or Google AI Studio.',
          },
          keyConcepts: [
            {
              term: 'Matching Page-by-Page Hero Photography',
              definition:
                'Every dedicated page receives its own full-bleed atmospheric backdrop matching that exact page’s topic—e.g., for a Restaurant: sizzling signature plated dishes on the Menu page, dining ambiance on Reserve a Table, chef craftsmanship on Our Story.',
              analogy:
                'Walking from a restaurant’s illuminated entrance into the warm dining room and open kitchen—each space feels intentional and connected.',
            },
            {
              term: 'Scroll-Up Staggered List Choreography',
              definition:
                'As a visitor scrolls down, list rows, service prices, menu dishes, or project cards gently fade in and glide upward (`translateY(16px -> 0)`, 60–90ms stagger) with GPU-friendly transitions—giving tactile life without distracting bounce.',
            },
            {
              term: 'Customizable Design Taste Principle',
              definition:
                'Dark obsidian & gold is just ONE premium aesthetic. A restaurant might prefer Warm Editorial Cream, a school might choose Crisp Architectural Ivory & Navy, or a modern creative brand might use Bold High-Contrast Minimalism. Every workshop in Module 8 lets you switch or write your own visual taste live!',
            },
            {
              term: 'Complete Footer Architecture',
              definition:
                'A trustworthy footer never ends abruptly: include Brand summary, Quick Page Links, Physical Address + Opening Hours, Direct Phone/WhatsApp/Email, and Copyright line.',
            },
          ],
          workflowSteps: [
            {
              step: 1,
              title: 'Lock the Single-Row Navbar (3–5 Links + 1 Primary CTA)',
              description:
                'Define exact navigation labels before designing—e.g., Home, Menu, Gallery, Our Story, Contact + [Reserve a Table]. Never let AI cram 9 links into a header.',
            },
            {
              step: 2,
              title: 'Plan Dedicated Inner Pages & Their Matching Hero Backdrops',
              description:
                'List every inner page and specify the exact real-world photographic subject for its hero banner (e.g., real plated Jollof, suya grills, and cocktails for a restaurant Menu page; real grooming fades for a Salon Services page).',
            },
            {
              step: 3,
              title: 'Specify Interactive Scroll Animations & Micro-Feedback',
              description:
                'Instruct AI to animate list items and cards gently upward on scroll (`IntersectionObserver` / Motion `whileInView`) with clean 60–90ms stagger, smooth tab transitions, and crisp hover polish.',
            },
            {
              step: 4,
              title: 'Choose or Customize Your Visual Taste',
              description:
                'Explicitly state your preferred palette mood (Dark Luxury, Warm Editorial Cream, Crisp Minimal, or Client Brand Colours), typography pairing, and spacing rhythm—adapting freely to your learner or client preference.',
            },
            {
              step: 5,
              title: 'Design the Grounded Footer & Carry Into Google Stitch',
              description:
                'Define the exact 3- or 4-column footer contents so every page closes with authority, then paste this complete Experience Spec into Google Stitch (Module 4) and Google AI Studio (Module 5).',
            },
          ],
          promptComparison: {
            title: 'Basic Prompt vs. Full-Experience Ideation Prompt (Restaurant Example)',
            weakPrompt: 'Plan a restaurant website with a homepage, menu, and reservation form.',
            weakOutcome:
              'Gives a shallow bullet outline with no navbar discipline, zero photography guidance, static flat lists, and a 1-line placeholder footer.',
            strongPrompt:
              'Act as a creative director and product architect. Plan a complete multi-page website experience for [MY RESTAURANT NAME] in [CITY]. Specify: (1) Single-row Navbar links + 1 primary CTA, (2) Homepage section cadence with full-bleed hero, signature dishes, atmosphere, and booking CTA, (3) Dedicated inner pages (Menu, Gallery, Our Story, Reserve a Table) with exact matching real-food hero photography subjects for EACH page, (4) Refined scroll-triggered staggered upward list animations as menu rows and cards enter view, (5) 4-column Footer with address, hours, phone, and links, and (6) Visual taste notes adapted to my chosen aesthetic: [Warm Editorial Cream OR Dark Culinary Obsidian].',
            strongOutcome:
              'Produces an agency-grade multi-page architecture brief ready to paste straight into Google Stitch and Google AI Studio—complete with real-food photography direction and tactile scroll choreography.',
            whyItWorks:
              'By specifying navigation, inner-page hero imagery, scroll motion, footer structure, and customizable visual taste upfront, neither Stitch nor AI Studio has to guess.',
          },
          practicalExercise: {
            title: 'Practical Checkpoint: Draft Your Build 1 or Build 2 Experience Spec Now',
            instructions: [
              'Open ChatGPT or Claude and pick either a Barbing Salon (Build 1) or a Modern Restaurant (Build 2) using your own invented or real local client brand name.',
              'Specify your preferred visual taste (Dark Luxury, Warm Editorial Cream, Crisp Minimal, or Bold Brand Colours)—remember, you never have to copy one rigid palette!',
              'Generate the 6-part Full-Experience Spec covering Navbar, Homepage sections, Dedicated Pages + matching hero photography subjects, Scroll-up list animations, and Footer.',
              'Save this output—you will carry it directly into Module 4 (Google Stitch) and then execute the full 6-stage interactive workshop in Module 8.',
            ],
            expectedResult:
              'A rich, personalized multi-page Experience Specification ready for visual design in Google Stitch.',
          },
          takeaways: [
            'Always plan Navbar, Homepage, Dedicated Inner Pages, Matching Real Hero Photography, Scroll-Up List Animations, and Footer during Ideation.',
            'Every visual aesthetic in this masterclass is a customizable starting concept—tailor colours, mood, and layout freely to match your taste or client brand.',
          ],
        },
      },
      {
        id: 'les-3-4',
        moduleId: 'mod-3-prompting',
        order: 4,
        title: 'Cloning & Rebuilding Any Reference Website with AI: The 5-Stage Forensic Workflow',
        description:
          'The exact 5-stage prompt pipeline to reverse-engineer any world-class reference website’s design system, ethically adapt it to your client’s brand, build it section-by-section without truncation, and polish it to pixel-level precision.',
        durationMinutes: 25,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Capture clean full-page desktop (1440px) and mobile (375px) visual references instead of pasting a raw URL and hoping AI guesses.',
          'Extract exact hex tokens, typographic ratios, spacing cadence, and section hierarchy using a Forensic Design-System Prompt.',
          'Ethically adapt a reference site’s craft and layout rhythm into 100% original client branding, copy, photography, and working backend flows.',
          'Execute staged section-by-section builds in Google AI Studio followed by a side-by-side Visual Diff Audit in Gemini.',
        ],
        content: {
          summary:
            'One of the highest-leverage skills an AI website director can master is taking a world-class reference website a client sends (“We love how clean this site feels—can you build ours like this?”) and recreating that exact level of layout rhythm, typography, and polish for your client’s own original brand. Typing “Clone stripe.com for my salon” into AI always produces a messy, generic half-finished template. Instead, professionals use a disciplined 5-Stage Forensic Workflow—Extract → Adapt → Visual Lock → Staged Build → Visual Diff Polish—using the exact copy-paste prompts below.',
          philosophy: {
            whatItIs:
              'A structured 5-stage reverse-engineering and ethical rebuilding workflow that turns screenshots of an inspiring reference website into a clean design-token spec, original client blueprint, Stitch visual lock, staged AI Studio build, and visual QA polish.',
            whyItMatters:
              'Real clients almost always communicate taste by sharing 1–2 reference websites they admire. Knowing how to extract why a reference site looks expensive (spacing, type scale, contrast discipline, section cadence) lets you deliver agency-grade results consistently without guessing.',
            howItWorks:
              'First, capture full-page desktop (1440px) and mobile (375px) screenshots of the reference site. Second, feed them to ChatGPT or Gemini Vision with the Stage 1 Forensic Prompt to extract tokens and section hierarchy. Third, use Claude (Stage 2) to replace every word, photo subject, and interactive flow with original client branding. Fourth, lock the visual hierarchy in Google Stitch (Stage 3), build in 4 focused milestones in Google AI Studio (Stage 4), and run a side-by-side screenshot diff audit (Stage 5).',
            whereItIsUsed:
              'Client redesigns, agency pitches, high-converting landing pages, SaaS marketing sites, luxury hospitality sites, and rapid MVP prototypes when a client has a clear visual benchmark.',
            howAiHelps:
              'Vision-capable models (ChatGPT, Gemini, Claude) can inspect real screenshots and quantify exact visual patterns—font proportions, colour ratios, card padding, and grid collapse—far faster than eyeballing CSS by hand.',
            whatCanGoWrong:
              'Two major traps: (1) Single-shot “clone this URL” prompts cause AI to hallucinate the layout, skip inner sections, or output bland generic Tailwind cards; (2) Copying another brand’s actual text, logos, trademarks, or copyrighted photography is illegal and damages your reputation.',
            howToEvaluate:
              'Place a 1440px desktop screenshot and 375px mobile screenshot of your live build side-by-side with the reference. Check whether your spacing rhythm, typography contrast, alignment, and responsiveness feel equally intentional—while 100% of the brand identity, copy, and media belong originally to your client.',
            whenToUse:
              'Whenever a client shares a benchmark site they admire, or when you want to study and internalize high-craft editorial layouts while building original client projects.',
          },
          keyConcepts: [
            {
              term: 'Forensic Design-System Extraction',
              definition:
                'Converting visual screenshots into an explicit written specification of colours (60-30-10), typography sizes/weights, container widths, padding rhythms, and section-by-section hierarchy BEFORE generating a single line of code.',
              analogy:
                'An architect measuring the ceiling heights, window proportions, and lighting balance of a building they admire before drawing original blueprints for a new client.',
            },
            {
              term: 'Ethical Adaptation vs. Plagiarism',
              definition:
                'Layout grids, spacing systems, visual hierarchy, and UX patterns are universal design craft you can freely study and rebuild. Brand names, logos, written copy, proprietary illustrations, and photography are protected intellectual property that you must ALWAYS replace with original client assets.',
            },
            {
              term: 'Staged Milestone Generation (Anti-Truncation Rule)',
              definition:
                'Never ask Google AI Studio to rebuild an entire 8-section website in one giant prompt. Splitting the build into 4 milestones (1: Shell & Hero → 2: Core Showcase Sections → 3: Forms, Backend & Footer → 4: Mobile 375px & Polish) forces AI to put full detail into every section.',
            },
            {
              term: 'Side-by-Side Visual Diff Audit',
              definition:
                'Uploading screenshots of your live build alongside the reference inspiration into Gemini or ChatGPT Vision so the model flags exact micro-defects (oversized padding, weak muted-text contrast, uneven card heights, mobile overflow) and writes surgical 2-line fixes.',
            },
          ],
          workflowSteps: [
            {
              step: 1,
              title: 'Stage 1 — Capture Screenshots & Extract Design System (ChatGPT / Gemini Vision)',
              description:
                'Take full-page screenshots of the reference site at Desktop (1440px) and Mobile (375px) using Chrome DevTools (“Capture full size screenshot”). Attach both images and run the Stage 1 Forensic Extraction Prompt to generate a precision Markdown Design System Spec—no code yet.',
            },
            {
              step: 2,
              title: 'Stage 2 — Ethical Brand Adaptation & Original Copy Blueprint (Claude)',
              description:
                'Paste the Stage 1 Design Spec into Claude with the Stage 2 Adaptation Prompt. Replace 100% of the reference’s copy, brand identity, imagery subjects, and interactive flows with your client’s authentic business offer, Naira pricing, and real API/Supabase requirements.',
            },
            {
              step: 3,
              title: 'Stage 3 — Lock Desktop & Mobile Visual Hierarchy (Google Stitch)',
              description:
                'Feed the adapted Stage 2 spec into Google Stitch using the Stage 3 Visual Lock Prompt. Inspect the generated screens to confirm clean typography, generous negative space, and zero generic template clutter before writing application code.',
            },
            {
              step: 4,
              title: 'Stage 4 — Build Section-by-Section in 4 Milestones (Google AI Studio)',
              description:
                'Use the Stage 4 Staged Build Prompt in Google AI Studio. Build Milestone 1 (Navbar + Hero + Trust Bar) first, verify it live, then layer Milestone 2 (Core Sections), Milestone 3 (Forms, Backend & Footer), and Milestone 4 (Mobile 375px QA) without breaking earlier sections.',
            },
            {
              step: 5,
              title: 'Stage 5 — Side-by-Side Visual Diff & Surgical Polish (Gemini Vision)',
              description:
                'Screenshot your finished live site at 1440px and 375px. Upload both your build and the reference inspiration to Gemini with the Stage 5 Visual Diff Prompt to catch subtle spacing, font-weight, contrast, and alignment gaps—then apply each 2-line surgical fix.',
            },
          ],
          promptComparison: {
            title: 'Raw URL Clone Prompt vs. 5-Stage Forensic Workflow Prompt',
            weakPrompt: 'Clone https://linear.app for my Nigerian logistics company and make it look exact.',
            weakOutcome:
              'AI cannot reliably browse live CSS/JS animations from a raw URL, hallucinates a generic dark purple SaaS template, copies awkward English phrases, truncates the bottom half of the page, and ships broken dummy forms.',
            strongPrompt:
              'Attach 1440px + 375px full-page screenshots → Stage 1 (ChatGPT Vision): Extract exact 60-30-10 hex palette, typography scale, spacing grid, and section-by-section inventory → Stage 2 (Claude): Adapt structure into 100% original Lagos logistics copy, brand palette, and shipment-tracking API spec → Stage 3 (Google Stitch): Lock desktop/mobile screens → Stage 4 (AI Studio): Build in 4 milestones → Stage 5 (Gemini Vision): Side-by-side visual diff polish.',
            strongOutcome:
              'Delivers a bespoke, legally clean, agency-grade website matching the reference’s visual discipline and polish—complete with original brand identity, crisp mobile responsiveness, and real working forms.',
            whyItWorks:
              'AI excels when given visual evidence (screenshots) plus clear separation of concerns: design-token extraction first, brand/copy adaptation second, staged engineering third, and visual QA last.',
          },
          prompts: [
            INITIAL_PROMPT_LIBRARY[4],
            INITIAL_PROMPT_LIBRARY[5],
            INITIAL_PROMPT_LIBRARY[6],
            INITIAL_PROMPT_LIBRARY[7],
            INITIAL_PROMPT_LIBRARY[8],
          ],
          troubleshootingQA: [
            {
              id: 'qa-clone-1',
              question: 'Why does AI always give me a cheap, generic template when I paste a website link and say “clone this site”?',
              context: 'A student pasted a luxury hotel URL straight into Google AI Studio expecting an identical layout, but received a plain 3-card Bootstrap-style page.',
              errorSnippet: 'Prompt used: "Rebuild https://example-luxury-hotel.com for my Abuja hotel with all sections."',
              votes: 64,
              tags: ['website-cloning', 'vision-prompts', 'ai-studio'],
              askerRole: 'Freelance Web Builder',
              acceptedAnswer:
                'Most AI coding tools do not render live JavaScript, custom fonts, or responsive CSS when handed a bare URL—so the model guesses from memory and falls back to generic defaults. Always capture full-page 1440px and 375px screenshots first, extract the exact design tokens and section inventory in Stage 1, and build in 4 staged milestones in Stage 4.',
              fixSteps: [
                'Open the reference site in Chrome → press F12 → Cmd/Ctrl+Shift+P → type "Capture full size screenshot" at 1440px and again at 375px mobile.',
                'Run the Stage 1 Forensic Extraction Prompt with those screenshots before opening Google AI Studio.',
                'Build Milestone 1 (Navbar + Hero) first and approve it visually before generating the remaining sections.',
              ],
            },
            {
              id: 'qa-clone-2',
              question: 'Is it legal and safe to clone a reference website a client sends me?',
              context: 'A client sent a competitor’s website and asked for the exact same look, wording, and photos.',
              votes: 52,
              tags: ['ethics', 'copyright', 'client-delivery'],
              askerRole: 'Agency Founder',
              acceptedAnswer:
                'Never copy another company’s wording, logo, trademark, proprietary illustrations, or copyrighted photographs—that is copyright infringement and exposes both you and your client to takedowns. What you CAN ethically study and rebuild are high-level layout patterns (grid structure, spacing discipline, typographic hierarchy, and clean conversion flows), while using Stage 2 to write 100% original copy, brand colours, and freshly shot or generated client photography.',
              fixSteps: [
                'Explain to the client upfront: "We will match this level of visual clarity and layout flow, while crafting 100% original copy, branding, and photography unique to your business."',
                'Always run Stage 2 (Ethical Brand Adaptation) so zero sentences or assets carry over from the reference site.',
                'Audit every image, icon, and font licence before publishing to production.',
              ],
            },
          ],
          warnings: [
            'Copyright & Brand Boundary: Never copy logos, brand names, sentences, proprietary SVGs, or copyrighted photography from a reference website. Extract layout discipline and craft—ship 100% original brand identity and assets.',
            'Never attempt to copy or scrape private backend APIs, paywalled data, or proprietary databases from any live website. Build your own clean Express + Supabase backend tailored to your client.',
            'Always verify your rebuilt site at 375px mobile and audit every form, link, and server check—visual resemblance means nothing if buttons are dead or checkout is insecure.',
          ],
          practicalExercise: {
            title: 'Hands-On Lab: Run the 5-Stage Forensic Workflow on Any Reference Site',
            instructions: [
              'Pick one high-craft website you genuinely admire (for example, an editorial restaurant, luxury studio, or modern SaaS homepage).',
              'Capture a full-page desktop (1440px) and mobile (375px) screenshot using Chrome DevTools.',
              'Copy Prompt #1 (Stage 1: Forensic Extraction) from this lesson and run it with your screenshots to produce your Design System Spec.',
              'Copy Prompt #2 (Stage 2: Ethical Brand Adaptation) into Claude to turn that spec into an original Nigerian client business (e.g., an Abuja interior design studio or Lagos specialty café).',
              'Use Prompts #3, #4, and #5 across Google Stitch, Google AI Studio, and Gemini Vision to build Milestone 1–4 and run your side-by-side Visual Diff Audit.',
            ],
            expectedResult:
              'A production-ready, legally original client website that matches the typography, spacing, and visual confidence of your chosen benchmark—plus all 5 prompts saved permanently in your Student Dashboard Prompt Vault.',
          },
          knowledgeChecks: [
            {
              id: 'kc-3-4-1',
              question: 'Why does the 5-Stage Forensic Workflow start with full-page screenshots and Design-System Extraction instead of pasting a URL directly into Google AI Studio?',
              options: [
                'Because AI tools cannot build React websites without PDFs.',
                'Because raw URLs cause AI to guess layouts generically, whereas screenshots + token extraction lock exact colours, typography, spacing, and section hierarchy before coding.',
                'Because screenshots automatically copy the reference site’s database tables.',
                'Because Google Stitch only accepts raw SQL files.',
              ],
              correctIndex: 1,
              explanation:
                'Providing 1440px and 375px screenshots and extracting concrete design tokens and section cadence eliminates guesswork and prevents generic AI templates.',
            },
            {
              id: 'kc-3-4-2',
              question: 'When rebuilding a reference website for a paying client, what is the non-negotiable ethical and legal boundary in Stage 2?',
              options: [
                'Keep the reference site’s original text and just change the logo colour.',
                'Scrape the reference site’s private photos so the build finishes faster.',
                'Adopt the layout rhythm and visual craft discipline while replacing 100% of the copy, brand identity, logos, and photography with original client content.',
                'Ask AI to copy the entire website in a single unreviewed prompt.',
              ],
              correctIndex: 2,
              explanation:
                'Layout grids, spacing balance, and visual hierarchy are shared design craft, whereas brand marks, wording, and photography belong to their original owners and must always be replaced with original client work.',
            },
          ],
          takeaways: [
            'Never ask AI to “clone a URL” in one shot—follow Extract (Vision) → Adapt (Claude) → Visual Lock (Stitch) → 4-Milestone Build (AI Studio) → Visual Diff Audit (Gemini).',
            'Always separate visual craft inspiration (spacing, hierarchy, contrast) from protected brand IP (copy, logos, photos).',
            'All 5 detailed website-cloning prompts are available right inside this lesson and permanently saved in your Student Dashboard Prompt Vault.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-4-design-stitch',
    number: 4,
    code: 'Module 4',
    title: 'Website Design with Google Stitch',
    subtitle: 'UI vs. UX, visual hierarchy, customizable design taste, Google Stitch generation, and 5-step Stitch-to-AI Studio export.',
    description:
      'Train an unmistakable creative director’s eye—without memorising CSS syntax. Generate bespoke desktop and mobile UI screens directly inside Google Stitch, customize aesthetics to your client’s taste, and export clean design references and code into Google AI Studio.',
    learningObjectives: [
      'Explain UI (visual polish) vs. UX (effortless user flow) with real examples.',
      'Direct visual hierarchy, typography pairings, spacing, and 60-30-10 colour restraint across any custom visual taste.',
      'Avoid generic AI template layouts (cluttered pill badges, boxy left/right split clichés, neon noise).',
      'Execute the exact 5-step Google Stitch → Google AI Studio export and design-token handoff workflow.',
    ],
    videos: [
      {
        id: 'vid-m4-0a',
        moduleId: 'mod-4-design-stitch',
        lessonId: 'les-4-1',
        title: 'Typographic Visual Hierarchy in UI Design (4 Examples)',
        creator: 'DesignCourse',
        youtubeUrl: 'https://www.youtube.com/watch?v=u9XSmlZhYq4',
        videoId: 'u9XSmlZhYq4',
        whatYouWillLearn:
          'Master font sizing, contrast, spacing, and visual weight so every section feels editorial instead of cluttered.',
        verified: true,
      },
      {
        id: 'vid-m4-0b',
        moduleId: 'mod-4-design-stitch',
        lessonId: 'les-4-1',
        title: 'Visual Hierarchy',
        creator: 'Flux Academy',
        youtubeUrl: 'https://www.youtube.com/watch?v=8d94BIvF6ZQ',
        videoId: '8d94BIvF6ZQ',
        whatYouWillLearn:
          'Learn how top web designers guide a visitor’s eye using scale, whitespace, and disciplined colour restraint.',
        verified: true,
      },
      {
        id: 'vid-m4-1',
        moduleId: 'mod-4-design-stitch',
        lessonId: 'les-4-2',
        title: 'Google Stitch Tutorial for Beginners: Create AI UI Designs Step by Step',
        creator: 'TechPP',
        youtubeUrl: 'https://www.youtube.com/watch?v=o6Gr7X9erF8',
        videoId: 'o6Gr7X9erF8',
        whatYouWillLearn:
          'Step-by-step walkthrough of generating clean, structured AI UI layouts directly inside Google Stitch.',
        verified: true,
      },
      {
        id: 'vid-m4-2',
        moduleId: 'mod-4-design-stitch',
        lessonId: 'les-4-2',
        title: 'Build Any UI/UX Design for FREE Using Google Stitch (Full Tutorial)',
        creator: 'Web Tech Knowledge',
        youtubeUrl: 'https://www.youtube.com/watch?v=CFUHICe53vw',
        videoId: 'CFUHICe53vw',
        whatYouWillLearn:
          'Prompting multi-screen web UI designs in Google Stitch, iterating visual styles, and exporting clean layout structure.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-4-1',
        moduleId: 'mod-4-design-stitch',
        order: 1,
        title: 'Visual Hierarchy, Typography, Colour Discipline & Escaping Generic AI Layouts',
        description:
          'Learn the 5 design principles that immediately separate a ₦250,000 bespoke client website from an obvious AI template.',
        durationMinutes: 18,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Apply the 60-30-10 colour system (obsidian/neutral canvas, structural slate, 10% focused accent).',
          'Recognise and replace generic left-text / right-box layouts with full-bleed editorial compositions.',
          'Use whitespace and hairline dividers instead of cluttered nested card boxes.',
        ],
        content: {
          summary:
            'Most beginners think great design requires adding MORE—more gradients, more badges, more shadows, more icons. True studio craft is disciplined subtraction: one commanding focal point, calm contrast, intentional typography, and generous breathing room.',
          philosophy: {
            whatItIs:
              'UX (User Experience) is how smoothly a visitor achieves their goal (booking a haircut, enrolling in a course). UI (User Interface) is the visual authority—typography, colour balance, alignment, and photography—that builds immediate trust.',
            whyItMatters:
              'People judge credibility in under 3 seconds. Even flawless backend code loses clients if the visual presentation looks noisy or amateur.',
            howItWorks:
              'Give 60% of the viewport to a calm dominant canvas, 30% to subtle surfaces and readable prose, and concentrate 10% accent colour strictly on the primary CTA and active states.',
            whereItIsUsed: 'Hero sections, navigation bars, pricing blocks, project galleries, and lesson readers.',
            howAiHelps: 'Google Stitch rapidly produces clean desktop and mobile screen explorations once you specify composition style, colour restraint, and typography mood.',
            whatCanGoWrong: 'Falling for "AI slop": rainbow pill tags above every title, neon purple glows, 5 rival buttons in the hero, and cramped mobile spacing.',
            howToEvaluate: 'Squint at the screen from arm’s length: does your eye land instantly on the headline and #1 action button? If 6 elements fight equally, simplify.',
            whenToUse: 'Always refine design direction in Google Stitch BEFORE building full functionality in Google AI Studio.',
          },
          keyConcepts: [
            { term: '60-30-10 Colour Discipline', definition: '60% calm canvas, 30% refined structural surfaces, 10% focused accent exclusively for high-intent actions.' },
            { term: 'Measured Contrast Scrim', definition: 'A subtle dark gradient placed over full-bleed photography so white/gold typography always remains crisp and legible.' },
            { term: 'Whitespace Over Box Clutter', definition: 'Separating sections with breathing room and 1px hairline dividers instead of stacking borders inside borders.' },
          ],
          mockupType: 'stitch-hierarchy',
          prompts: [INITIAL_PROMPT_LIBRARY[1]],
          takeaways: [
            'Restraint looks expensive: fewer colours, stronger typography, generous whitespace.',
            'Fix layout hierarchy in Google Stitch while iterations cost seconds.',
          ],
        },
      },
      {
        id: 'les-4-2',
        moduleId: 'mod-4-design-stitch',
        order: 2,
        title: 'Creating Visual References in Google Stitch & Handing Off to Google AI Studio',
        description:
          'Step-by-step playbook for generating screens in Google Stitch, critiquing weak areas, and translating them cleanly into live React builds.',
        durationMinutes: 15,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Prompt Google Stitch for cohesive desktop + mobile visual references.',
          'Spot navigation, contrast, and spacing flaws during Stitch review.',
          'Write a clean Design-to-Build handoff brief for Google AI Studio.',
        ],
        content: {
          summary:
            'Google Stitch acts as your visual sketchbook before construction starts. Once you love the rhythm, typography, and colour balance of your Stitch reference, handing it cleanly to Google AI Studio gives you both bespoke craft and real working interactivity.',
          keyConcepts: [
            {
              term: 'Visual Token Handoff',
              definition:
                'Extracting exact background hex codes, accent colour, font pairing, and section cadence from your Stitch design so AI Studio preserves the exact look.',
              analogy:
                'Handing a painter exact paint swatches and room dimensions instead of saying "paint it nice."',
            },
            {
              term: 'Subtractive Critique',
              definition:
                'Improving a generated design primarily by deleting unnecessary badges, duplicate buttons, and filler paragraphs.',
            },
          ],
          workflowSteps: [
            {
              step: 1,
              title: 'Paste Your Experience Spec & Choose Your Custom Aesthetic',
              description:
                'Open stitch.withgoogle.com, choose Desktop Web first, and paste the visual direction + page list from Module 3—customizing palette mood (Dark Luxury, Warm Cream, Crisp Minimal, or Client Brand Colours) to fit your exact taste.',
            },
            {
              step: 2,
              title: 'Generate Key Desktop & Mobile Screens',
              description:
                'Generate your Homepage Hero, primary inner page (e.g., Filterable Menu or Services Pricing), and Mobile view so every breakpoint shares one cohesive visual language.',
            },
            {
              step: 3,
              title: 'Run Subtractive Critique Inside Stitch',
              description:
                'Ask Stitch to remove unnecessary floating pill badges, enforce full-bleed hero photography with a legible dark/light scrim, align numeric prices cleanly, and keep the single-row navbar calm.',
            },
            {
              step: 4,
              title: 'Export Both Visual Screenshots AND Front-End HTML/Tailwind Code',
              description:
                'In Google Stitch, download crisp PNG screenshots of your approved Desktop + Mobile screens AND click "View Code / Copy HTML" (or Export) so you capture exact hex colours, spacing scale, and typography hierarchy.',
            },
            {
              step: 5,
              title: 'Hand Off Cleanly to Google AI Studio',
              description:
                'Open Google AI Studio, attach your Stitch PNG screenshots (or paste the exported Stitch HTML structure + hex/font tokens), and pair them with your functional React/TypeScript build prompt—instructing AI Studio to preserve the exact Stitch visual craft while wiring real navigation, scroll-up animations, and backend routes.',
            },
          ],
          officialDocs: [
            {
              tool: 'Google Stitch',
              logoKey: 'stitch',
              title: 'Google Stitch Official Workspace',
              description: 'Generate bespoke desktop and mobile UI designs from text prompts and export code/screens directly for Google AI Studio.',
              url: 'https://stitch.withgoogle.com',
            },
          ],
          takeaways: [
            'Design first in Google Stitch, export both visual screenshots and exact design tokens, then build real functionality in Google AI Studio.',
            'Remember: design moods are customizable concepts—adapt Stitch palettes and typography freely to match your or your client’s preference.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-5-ai-studio',
    number: 5,
    code: 'Module 5',
    title: 'Building Websites with Google AI Studio',
    subtitle: 'Starting projects cleanly, staged builds, managing context, debugging errors, avoiding rewrites, and mobile QA.',
    description:
      'Turn your approved ChatGPT plan and exported Google Stitch visual direction into a real, responsive, error-free website inside Google AI Studio—maintaining complete control across dozens of iterations.',
    learningObjectives: [
      'Kick off a Google AI Studio build with clean modular React + TypeScript structure.',
      'Import your Google Stitch screenshots and tokens cleanly so AI Studio preserves bespoke design craft.',
      'Add pages, scroll animations, forms, and interactive states step by step without breaking earlier work.',
      'Interpret build errors calmly and run systematic desktop + mobile QA passes after every milestone.',
    ],
    videos: [
      {
        id: 'vid-m5-1',
        moduleId: 'mod-5-ai-studio',
        lessonId: 'les-5-1',
        title: 'Build & Deploy a REAL Web App with Google Ai Studio for Free',
        creator: 'Yuri Souza',
        youtubeUrl: 'https://www.youtube.com/watch?v=3GT96wBk_aU',
        videoId: '3GT96wBk_aU',
        whatYouWillLearn:
          'Watch a complete real-world web app go from prompt to live deployed site directly inside Google AI Studio.',
        verified: true,
      },
      {
        id: 'vid-m5-2',
        moduleId: 'mod-5-ai-studio',
        lessonId: 'les-5-1',
        title: 'How to Build a Website with Google AI Studio (FASTEST Way - 2027)',
        creator: 'Hostinger Academy',
        youtubeUrl: 'https://www.youtube.com/watch?v=HjAeWHQjobs',
        videoId: 'HjAeWHQjobs',
        whatYouWillLearn:
          'Clear step-by-step demonstration of building, previewing, and iterating a polished website inside Google AI Studio.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-5-1',
        moduleId: 'mod-5-ai-studio',
        order: 1,
        title: 'The Google AI Studio Workflow: Context Control, Debugging & Zero-Rewrite Iteration',
        description:
          'Learn the disciplined build loop that lets you ship multi-page interactive apps in Google AI Studio without chaotic regressions.',
        durationMinutes: 17,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Sequence your build: Visual Shell → Navigation → Interactive Views → Backend → Polish.',
          'Share exact error messages and reproduction steps so AI fixes root causes on Turn 1.',
          'Perform a 60-second smoke test across desktop and mobile after every update.',
        ],
        content: {
          summary:
            'Google AI Studio lets you move from concept to live interactive preview in minutes. The secret to keeping larger projects rock-solid is simple: one clean milestone per prompt, explicit preservation rules, and calm symptom-based debugging.',
          philosophy: {
            whatItIs:
              'A structured build cycle: Specify milestone → Generate → Inspect live preview → Click every handler on desktop & mobile → Commit or refine surgically.',
            whyItMatters:
              'Unfocused prompting creates "whack-a-mole" builds where fixing one form breaks navigation.',
            howItWorks:
              'Keep your visual foundation stable first, then layer interactive views and backend routes cleanly without mixing 8 unrelated tasks in one prompt.',
            whereItIsUsed: 'Every practical project in Module 8 and real freelance client deliveries.',
            howAiHelps: 'Google AI Studio handles TypeScript compilation, Tailwind styling, live previewing, and full-stack Express routing in one unified workspace.',
            whatCanGoWrong: 'Typing "it’s broken" with zero context forces AI to guess blindly and often overwrite good code.',
            howToEvaluate: 'Check browser console for zero red errors, test empty/invalid form inputs, and toggle mobile view before proceeding.',
            whenToUse: 'Throughout every active construction sprint.',
          },
          keyConcepts: [
            { term: '60-Second Smoke Test', definition: 'Clicking navigation, key CTA, one form submission, and resizing to mobile after every AI edit.' },
            { term: 'Surgical Diff Prompt', definition: 'Targeting a single component/route and instructing AI to keep unrelated modules untouched.' },
          ],
          officialDocs: [
            {
              tool: 'Google AI Studio',
              logoKey: 'aistudio',
              title: 'Google AI Studio Official Documentation',
              description: 'Official docs covering workspace workflows, models, and deploying web builds.',
              url: 'https://ai.google.dev/aistudio',
            },
          ],
          troubleshootingQA: [
            {
              id: 'qa-5-1',
              question: 'My preview suddenly went blank with a TypeScript error after adding a new section—what should I send AI?',
              context: 'Added a new modal component and saw a red build error referencing a missing import.',
              errorSnippet: "TS2304: Cannot find name 'CheckCircle2' in src/components/CheckoutModal.tsx:42",
              votes: 64,
              tags: ['google-ai-studio', 'typescript-error', 'debugging'],
              askerRole: 'Beginner Builder',
              acceptedAnswer:
                'Copy the exact error line verbatim and paste it into AI Studio. Never paraphrase compiler errors—exact file paths and line numbers let AI resolve the root cause in seconds.',
              fixSteps: [
                'Copy the exact error text including the filename and line number.',
                'Paste it with a calm prompt: "Fix this build error without changing any visual styling."',
                'Verify the preview reloads cleanly and re-test the button you just added.',
              ],
            },
          ],
          prompts: [INITIAL_PROMPT_LIBRARY[2]],
          takeaways: [
            'One clear milestone per prompt keeps complex apps clean and predictable.',
            'Exact error logs + reproduction steps produce instant surgical fixes.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-6-backend-db',
    number: 6,
    code: 'Module 6',
    title: 'Backend and Database Integration',
    subtitle: 'Supabase & PostgreSQL tables, SQL fundamentals, Clerk authentication, user roles, Paystack verification, server secrets & Resend.',
    description:
      'Power real business applications with persistent data, secure logins, role-based access control, server-verified Nigerian payments, and automated transactional emails.',
    learningObjectives: [
      'Model clean relational tables and foreign keys in PostgreSQL / Supabase.',
      'Integrate Clerk authentication and enforce Admin vs. Student role checks on the server.',
      'Keep private secrets (`SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY`, `CLERK_SECRET_KEY`) strictly on the server.',
      'Know when and how to trigger transactional emails with Resend.',
    ],
    videos: [
      {
        id: 'vid-m6-1',
        moduleId: 'mod-6-backend-db',
        lessonId: 'les-6-1',
        title: 'Supabase Tutorial for Beginners: Keys, Roles and RLS Explained',
        creator: 'Made Crystal Clear',
        youtubeUrl: 'https://www.youtube.com/watch?v=HKVyIWxA0sw',
        videoId: 'HKVyIWxA0sw',
        whatYouWillLearn:
          'Understand Supabase API keys (anon vs. service_role), PostgreSQL roles, and why Row-Level Security keeps client data protected.',
        verified: true,
      },
      {
        id: 'vid-m6-4',
        moduleId: 'mod-6-backend-db',
        lessonId: 'les-6-1',
        title: 'Send Emails in Node.js the EASY Way using Resend | Professional Email Service with Custom Domains',
        creator: 'Adarsh',
        youtubeUrl: 'https://www.youtube.com/watch?v=ZkyinRRU-QI',
        videoId: 'ZkyinRRU-QI',
        whatYouWillLearn:
          'Send instant booking confirmations, payment receipts, and client lead notifications cleanly from your server using Resend.',
        verified: true,
      },
      {
        id: 'vid-m6-2',
        moduleId: 'mod-6-backend-db',
        lessonId: 'les-6-2',
        title: 'React Authentication Tutorial: How to Use Clerk with Vite + React Router (Complete Guide)',
        creator: 'Clerk',
        youtubeUrl: 'https://www.youtube.com/watch?v=z7znlc85_mM',
        videoId: 'z7znlc85_mM',
        whatYouWillLearn:
          'Official Clerk guide showing how to wire clean sign-in, sign-up, and protected routes inside a Vite React app.',
        verified: true,
      },
      {
        id: 'vid-m6-3',
        moduleId: 'mod-6-backend-db',
        lessonId: 'les-6-2',
        title: 'Integrate Paystack API into your Node.js Apps using express.js in Less than 20 Minutes',
        creator: 'felix akingbulu',
        youtubeUrl: 'https://www.youtube.com/watch?v=vZ4KJPFuse0',
        videoId: 'vZ4KJPFuse0',
        whatYouWillLearn:
          'Practical server-side Paystack transaction initialization and verification inside Node.js + Express.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-6-1',
        moduleId: 'mod-6-backend-db',
        order: 1,
        title: 'Supabase, PostgreSQL Tables, Server Secrets & Transactional Email (Resend)',
        description:
          'Understand how structured tables store real customer records safely in Supabase, why private keys stay server-side, and when to add Resend emails.',
        durationMinutes: 20,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Design connected tables (`users`, `coupons`, `payments`, `lessons`) with primary & foreign keys.',
          'Audit `.env` variables to keep service keys strictly off the browser.',
          'Identify ideal use cases for Resend transactional emails (receipts, booking confirmations).',
        ],
        content: {
          summary:
            'Real businesses need permanent records that survive reloads and work across devices. Supabase gives you a full PostgreSQL database; Clerk handles user identity; Paystack settles Naira payments; Resend delivers reliable receipts—and your Express server coordinates all four privately.',
          philosophy: {
            whatItIs:
              'Supabase hosts your PostgreSQL tables. Clerk manages user accounts and login sessions. Resend delivers event-driven emails (payment receipts, booking confirmations).',
            whyItMatters:
              'A reservation or payment that isn’t saved to a real database and verified on the server causes lost revenue and angry customers.',
            howItWorks:
              'Your backend reads secrets from server environment variables (`process.env`), validates every incoming request, executes parameterized queries against Supabase/PostgreSQL, and triggers Resend notifications when key events succeed.',
            whereItIsUsed: 'Course platforms, restaurant bookings, school admin portals, and business management dashboards.',
            howAiHelps: 'AI writes clean SQL schemas, Express routes, and Paystack verification logic once you specify exact tables, permissions, and secret rules.',
            whatCanGoWrong: 'Leaving Supabase RLS misconfigured, leaking `SUPABASE_SERVICE_ROLE_KEY` into React, or trusting client-submitted prices.',
            howToEvaluate: 'Inspect `.env.example`, confirm records persist after hard reload, and verify unauthorised requests are rejected by the server.',
            whenToUse: 'Every time data must persist across users, sessions, and devices.',
          },
          keyConcepts: [
            { term: 'Primary Key & Foreign Key', definition: 'Every row has a unique ID (Primary Key); related tables point to it (Foreign Key) so user info is never duplicated.' },
            { term: 'Row-Level Security (RLS)', definition: 'PostgreSQL rules in Supabase ensuring users only access rows they are authorised to see.' },
            { term: 'Transactional Email (Resend)', definition: 'Automated event-triggered emails—booking confirmations, payment receipts, password resets—not bulk spam.' },
          ],
          diagramType: 'database-relations',
          mockupType: 'env-audit',
          officialDocs: [
            {
              tool: 'Supabase',
              logoKey: 'supabase',
              title: 'Supabase Database & Auth Documentation',
              description: 'Official guide to PostgreSQL tables, SQL Editor, and Row-Level Security.',
              url: 'https://supabase.com/docs',
            },
            {
              tool: 'Clerk',
              logoKey: 'clerk',
              title: 'Clerk Authentication Documentation',
              description: 'Official docs for React sign-in flows, user roles, and backend token verification.',
              url: 'https://clerk.com/docs',
            },
            {
              tool: 'Paystack',
              logoKey: 'paystack',
              title: 'Paystack Transaction Verification Docs',
              description: 'Official Nigerian payment API guide for initializing and verifying NGN transactions server-side.',
              url: 'https://paystack.com/docs/payments/verify-payments/',
            },
            {
              tool: 'Resend',
              logoKey: 'resend',
              title: 'Resend Transactional Email Docs',
              description: 'Clean API reference for sending booking confirmations and enrolment receipts from your server.',
              url: 'https://resend.com/docs',
            },
          ],
          troubleshootingQA: [
            {
              id: 'qa-6-1',
              question: 'I created a `reservations` table in Supabase and inserted rows, but my website query returns an empty array `[]`!',
              context: 'Table clearly has 5 rows inside Supabase Table Editor, yet querying from the app returns zero rows without throwing an error.',
              errorSnippet: 'GET /rest/v1/reservations -> 200 OK []',
              votes: 94,
              tags: ['supabase', 'postgresql', 'rls'],
              askerRole: 'Intermediate Student',
              acceptedAnswer:
                'Supabase enables Row-Level Security (RLS) by default—which denies ALL reads until you add an explicit policy OR query through your authenticated Express server using the server-only `SUPABASE_SERVICE_ROLE_KEY`.',
              fixSteps: [
                'Keep sensitive writes/reads routed through your Express backend server (which checks Clerk/session auth first).',
                'Or add explicit Supabase RLS policies defining exactly which authenticated users can read or insert rows.',
                'Never put `SUPABASE_SERVICE_ROLE_KEY` in frontend `VITE_*` variables!',
              ],
            },
          ],
          warnings: [
            'Never paste real Paystack, Supabase, Clerk, or Resend secret keys into prompts, chat screenshots, or GitHub commits.',
          ],
          takeaways: [
            'Model tables cleanly first, then wire server-side API endpoints.',
            'Secrets live strictly in server environment settings—never in React.',
          ],
        },
      },
      {
        id: 'les-6-2',
        moduleId: 'mod-6-backend-db',
        order: 2,
        title: 'Authentication (Clerk), User Roles & Server-Side Paystack Verification',
        description:
          'Trace how sign-in gates, Admin vs. Student roles, coupon validation, and Paystack verification work together securely.',
        durationMinutes: 17,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Enforce a strict Sign-In Gate so unauthenticated visitors cannot read lesson content.',
          'Restrict Admin Studio endpoints strictly to the verified Instructor email (`mularn622@gmail.com`).',
          'Verify Paystack transactions and coupon discounts strictly on the server before granting access.',
        ],
        content: {
          summary:
            'Look at how Isaac Ameh Masterclass itself is engineered: visitors inspect the public landing page, must sign in before opening any lesson, can apply a verified promo code at checkout, and only unlock premium modules after the backend confirms payment directly with Paystack.',
          keyConcepts: [
            { term: 'Server-Enforced Paywall', definition: 'Withholding locked lesson text inside the API response itself instead of blurring it in CSS.' },
            { term: 'Coupon Usage Integrity', definition: 'Tracking max redemptions and expiry dates on the server so a single-use discount coupon cannot be shared indefinitely.' },
          ],
          diagramType: 'auth-flow',
          knowledgeChecks: [
            {
              id: 'kc-6-2',
              question: 'Where should a discount coupon be validated and applied before sending the final amount to Paystack?',
              options: [
                'Inside the browser JavaScript state before calling Paystack',
                'Strictly on the backend server, which checks expiry, usage limits, and calculates the exact kobo amount',
                'Inside a hidden HTML input field',
              ],
              correctIndex: 1,
              explanation:
                'Browser code can be modified by any visitor. Authoritative coupon validation and kobo pricing must always happen on the server.',
            },
          ],
          takeaways: [
            'Never trust browser-supplied totals or role flags—verify identity, coupons, and Paystack receipts on the server.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-7-github-deploy',
    number: 7,
    code: 'Module 7',
    title: 'GitHub, Deployment and Maintenance',
    subtitle: 'Version control, keeping secrets out of Git, pre-launch testing, custom domains, client handover & maintenance.',
    description:
      'Turn a working build into a live, backed-up, maintainable production website on GitHub and cloud hosting—with zero leaked credentials and a polished client handover.',
    learningObjectives: [
      'Save clean versioned milestones in GitHub so you can roll back any bad edit.',
      'Audit `.gitignore` and environment secrets before every push.',
      'Execute a complete pre-launch testing checklist across mobile, forms, and HTTPS.',
      'Deliver a clean client handover pack and define clear maintenance boundaries.',
    ],
    videos: [
      {
        id: 'vid-m7-1',
        moduleId: 'mod-7-github-deploy',
        lessonId: 'les-7-1',
        title: 'Git and GitHub for Beginners - Crash Course',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
        videoId: 'RGOj5yH7evk',
        whatYouWillLearn:
          'Create repositories, save versioned commits, push safely to GitHub, and roll back any broken experiment cleanly.',
        verified: true,
      },
      {
        id: 'vid-m7-2',
        moduleId: 'mod-7-github-deploy',
        lessonId: 'les-7-1',
        title: 'Deploy Your Website for Free in 13 Minutes — Vercel + GitHub + Custom Domain + SEO Setup Guide',
        creator: 'Stackmodechris',
        youtubeUrl: 'https://www.youtube.com/watch?v=giSLmpcy-ao',
        videoId: 'giSLmpcy-ao',
        whatYouWillLearn:
          'Connect your GitHub repository to Vercel, configure production environment variables safely, and attach a live custom domain.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-7-1',
        moduleId: 'mod-7-github-deploy',
        order: 1,
        title: 'GitHub Version Control, Secret Hygiene, Pre-Launch QA & Client Handover',
        description:
          'Protect every hour of progress with GitHub milestones, verify zero leaked keys, launch cleanly, and hand over like a senior agency.',
        durationMinutes: 18,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Commit verified milestones to GitHub before every major experiment.',
          'Ensure `.env` is ignored and only `.env.example` placeholder names enter Git.',
          'Deliver a crisp client handover guide and set realistic maintenance agreements.',
        ],
        content: {
          summary:
            'Version control is your seatbelt. Whenever you finish a working homepage, booking form, or admin panel, commit a clean snapshot to GitHub before experimenting further. Pair that with a disciplined pre-launch checklist and you will launch calmly every single time.',
          philosophy: {
            whatItIs:
              'GitHub stores your complete timestamped history in the cloud. Deployment publishes your tested build onto live production servers connected to your client’s domain.',
            whyItMatters:
              'One bad prompt without version history can erase hours of craft. One committed `.env` file can compromise a client’s live Paystack account.',
            howItWorks:
              'Audit `.gitignore` → push clean milestone to GitHub → configure live environment secrets on host → connect custom domain + HTTPS → run real mobile QA → hand over credentials & guide.',
            whereItIsUsed: 'Every client launch, retainer update, and portfolio showcase.',
            howAiHelps: 'AI helps write clear commit notes, client handover PDFs, and troubleshoot host build logs.',
            whatCanGoWrong: 'Deploying with test Paystack keys still active, pushing `.env` to a public repo, or skipping smartphone QA.',
            howToEvaluate: 'Test your live HTTPS URL on a fresh smartphone over mobile data, submit a real test form, and inspect the WhatsApp/LinkedIn link preview card.',
            whenToUse: 'After every major milestone and before every production handover.',
          },
          keyConcepts: [
            { term: 'GitHub Commit Snapshot', definition: 'A saved restore point you can return to instantly if a later change breaks something.', analogy: 'Save checkpoints before a boss fight in a video game.' },
            { term: '`.gitignore` Safety Net', definition: 'Tells Git to never upload `.env`, local databases, or `node_modules` to GitHub.' },
          ],
          mockupType: 'github-timeline',
          officialDocs: [
            {
              tool: 'GitHub Docs',
              logoKey: 'github',
              title: 'GitHub Get Started Guide',
              description: 'Official guide to repositories, commits, and keeping secrets out of source code.',
              url: 'https://docs.github.com/en/get-started',
            },
          ],
          troubleshootingQA: [
            {
              id: 'qa-7-1',
              question: 'Help! I accidentally pushed my `.env` file with my Paystack secret key to GitHub!',
              context: 'Forgot to check `.gitignore` before pushing my repository.',
              votes: 112,
              tags: ['github', 'secrets', 'security-incident'],
              askerRole: 'Builder Preparing Launch',
              acceptedAnswer:
                'Deleting the file in a new commit is NOT enough because old Git history still contains the key. Treat any pushed key as immediately compromised and rotate it right away.',
              fixSteps: [
                'Immediately log into Paystack/Supabase/Clerk and REVOKE / regenerate the exposed key.',
                'Add `.env*` and `!.env.example` to `.gitignore` and remove `.env` from Git tracking.',
                'Place the brand-new secret strictly inside your hosting provider’s Environment Secrets panel.',
              ],
            },
          ],
          warnings: [
            'Never leave test payment keys in production or commit real `.env` files to GitHub.',
          ],
          takeaways: [
            'Commit working milestones frequently so you never fear experimenting.',
            'Professional handover documentation turns one-off website buyers into repeat retainer clients.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-8-projects',
    number: 8,
    code: 'Module 8',
    title: 'Guided Client Builds: 4 Deep 6-Stage Workshops',
    subtitle: 'Hands-on participatory playbooks taking you from ChatGPT ideation → Google Stitch design & export → Google AI Studio build & iteration → Supabase/Clerk/Paystack/Resend → Live Launch.',
    description:
      'Now put every skill from Modules 1–7 to work! Each of the 4 client builds below is an extensive, participatory 6-stage workshop with a live Brand & Visual Taste Customizer, exact copyable prompts, realistic Expected AI Outputs, 5-step Stitch-to-AI-Studio export guides, 4-prompt iteration/debugging packs, backend wiring, and saved live URL submissions.',
    learningObjectives: [
      'Complete Build 1: Barbing Salon Booking Website (Full-experience ideation, Stitch export, AI Studio build, Supabase bookings & Resend notifications).',
      'Complete Build 2: Modern Restaurant & Table Reservation Website (Real plated food hero photography, filterable menu with scroll-up animations, Supabase reservations & Paystack VIP deposit).',
      'Complete Build 3: Private School Admissions & Campus Portal (Multi-page parent experience, Clerk staff authentication, and protected Admin Announcements CMS).',
      'Complete Build 4: Full-Stack Client Management Web App (RBAC Admin vs. Staff roles, searchable CRUD, Paystack client invoicing, live charts & Resend email alerts).',
    ],
    videos: [
      {
        id: 'vid-m8-1',
        moduleId: 'mod-8-projects',
        lessonId: 'les-8-1',
        title: 'How to Make a Barbershop Website Using AI In 10 Minutes',
        creator: 'Jake One Page',
        youtubeUrl: 'https://www.youtube.com/watch?v=HsZ_uSzhIVk',
        videoId: 'HsZ_uSzhIVk',
        whatYouWillLearn:
          'See a real barbershop website shaped with AI—then apply our deeper 6-stage Stitch, AI Studio, and Supabase booking workflow.',
        verified: true,
      },
      {
        id: 'vid-m8-2',
        moduleId: 'mod-8-projects',
        lessonId: 'les-8-2',
        title: 'How to Build a Restaurant Website with AI (Online Booking + Admin Dashboard)',
        creator: 'SiteGround.com',
        youtubeUrl: 'https://www.youtube.com/watch?v=ken37W70hXU',
        videoId: 'ken37W70hXU',
        whatYouWillLearn:
          'Watch how a restaurant showcase connects menu presentation, online table reservations, and an owner dashboard.',
        verified: true,
      },
      {
        id: 'vid-m8-3',
        moduleId: 'mod-8-projects',
        lessonId: 'les-8-3',
        title: 'Build a Blog CMS using Nextjs, Supabase & TipTap',
        creator: 'Ras Mic',
        youtubeUrl: 'https://www.youtube.com/watch?v=rUD3OYo6ziM',
        videoId: 'rUD3OYo6ziM',
        whatYouWillLearn:
          'See how a protected Admin CMS stores articles, announcements, and media in Supabase so staff can publish updates without code.',
        verified: true,
      },
      {
        id: 'vid-m8-4',
        moduleId: 'mod-8-projects',
        lessonId: 'les-8-4',
        title: 'Building a CRM using AI with Tempo and Supabase',
        creator: 'Supabase',
        youtubeUrl: 'https://www.youtube.com/watch?v=xIN_unOLXSI',
        videoId: 'xIN_unOLXSI',
        whatYouWillLearn:
          'Official Supabase walkthrough showing how to combine AI UI generation with real PostgreSQL CRM tables, filters, and live dashboards.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-8-1',
        moduleId: 'mod-8-projects',
        order: 1,
        title: 'Build 1: Barbing Salon Booking Website (Full 6-Stage Workshop)',
        description:
          'Plan the full grooming studio experience in ChatGPT, customize your design taste in Google Stitch, export into Google AI Studio, iterate cleanly, connect Supabase + Resend, and deploy live.',
        durationMinutes: 45,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Customize brand details, Naira grooming prices, and your preferred visual taste across all 6 stages.',
          'Execute the 5-step Google Stitch → Google AI Studio export workflow cleanly.',
          'Connect real booking persistence with Supabase and instant confirmation emails with Resend.',
        ],
        content: {
          summary:
            'Welcome to Guided Build 1! Use the interactive Brand & Visual Taste Customizer below to set your own salon name, city, signature service, and preferred aesthetic—every prompt across all 6 stages updates automatically so your finished website is 100% uniquely yours.',
          keyConcepts: [],
          workshop: BARBING_SALON_WORKSHOP,
          takeaways: [
            'Save your live deployed URL at the bottom of the workshop so it appears automatically on your Student Dashboard and inside your Module 9 Portfolio Assignment.',
          ],
        },
      },
      {
        id: 'les-8-2',
        moduleId: 'mod-8-projects',
        order: 2,
        title: 'Build 2: Modern Restaurant & Table Reservation Website (Full 6-Stage Workshop)',
        description:
          'Plan real plated food hero backdrops for every inner page, scroll-up staggered menu animations, Google Stitch export, AI Studio iteration, Supabase table bookings, and optional Paystack VIP deposits.',
        durationMinutes: 55,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Architect a multi-page culinary website with real-food photography direction on Home, Menu, Gallery, Our Story, and Reserve a Table.',
          'Implement smooth filterable menu tabs and scroll-triggered upward list reveals.',
          'Wire persistent Supabase reservations, server-side Paystack VIP table deposits, and Resend guest confirmations.',
        ],
        content: {
          summary:
            'Welcome to Guided Build 2! Restaurants win or lose on appetite appeal and effortless mobile booking. Customize your restaurant brand and visual mood below (try Warm Editorial Cream or Dark Culinary Obsidian, or type your own client palette), then walk step-by-step through all 6 stages.',
          keyConcepts: [],
          workshop: RESTAURANT_WORKSHOP,
          takeaways: [
            'Always run the Hard Refresh Test (Ctrl+Shift+R) on a newly submitted reservation to verify genuine PostgreSQL/Supabase persistence.',
          ],
        },
      },
      {
        id: 'les-8-3',
        moduleId: 'mod-8-projects',
        order: 3,
        title: 'Build 3: Private School Admissions & Campus Portal (Full 6-Stage Workshop)',
        description:
          'Build a credible multi-page school portal for prospective parents paired with a Clerk-authenticated Admin CMS where staff publish live term announcements and review admissions enquiries.',
        durationMinutes: 60,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Design a calm, trustworthy institutional web presence with matching campus hero photography on Admissions, Academics, Campus Life, and News.',
          'Implement Clerk authentication and server-verified Admin role enforcement for the School CMS.',
          'Verify live announcements sync immediately from the Admin CMS to the public parent News feed.',
        ],
        content: {
          summary:
            'Welcome to Guided Build 3! Here you step up to a dual-audience system: a polished public parent portal combined with a protected Staff Admin CMS. Personalize your academy’s name, location, and institutional aesthetic below and follow all 6 stages.',
          keyConcepts: [],
          workshop: PRIVATE_SCHOOL_WORKSHOP,
          takeaways: [
            'Never rely on hiding CMS buttons in React—verify that unauthenticated requests to POST/DELETE `/api/admin/announcements` return HTTP 401/403.',
          ],
        },
      },
      {
        id: 'les-8-4',
        moduleId: 'mod-8-projects',
        order: 4,
        title: 'Build 4: Full-Stack Client Management Web App (Full 6-Stage Workshop)',
        description:
          'Deliver a production-grade internal operations & client management system with Clerk RBAC (Admin vs. Staff), Supabase PostgreSQL CRUD, instant search/filtering, Paystack invoice links, live analytics charts, and Resend alerts.',
        durationMinutes: 70,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Architect a relational multi-table Supabase schema (`clients`, `projects`, `invoices`, `activity_logs`) with strict RLS.',
          'Enforce Admin vs. Staff Role-Based Access Control on both UI and Express backend routes.',
          'Connect Paystack server-verified client invoice payments and live KPI charts computed from real database rows.',
        ],
        content: {
          summary:
            'Welcome to Guided Build 4—your most powerful commercial web application! Businesses pay top retainers for clean operations software that replaces chaotic spreadsheets. Customize your workspace brand below and execute every stage from ideation to verified production launch.',
          keyConcepts: [],
          workshop: CLIENT_MANAGEMENT_APP_WORKSHOP,
          takeaways: [
            'With Builds 1–4 deployed and saved, you now have an undeniable 4-project commercial portfolio ready for Module 9.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-9-portfolio-assignment',
    number: 9,
    code: 'Module 9 · Assignment',
    title: 'Student Capstone Assignment: Personal Portfolio Website',
    subtitle: 'Your independent graduation assignment — apply the entire ChatGPT → Stitch → AI Studio → Supabase/Resend → GitHub workflow solo to showcase Builds 1–4 and win real paying clients.',
    description:
      'This final module is YOUR practical solo assignment. Using everything mastered across Modules 0–8, plan, design in your own unmistakable visual taste, build, and deploy your live AI Web Builder Portfolio showcasing your 4 completed builds—then score yourself against the 8-Point Capstone Rubric and submit your live URL.',
    learningObjectives: [
      'Execute the full 6-stage agency workflow independently without relying on generic portfolio templates.',
      'Craft persuasive Problem → Process → Outcome case studies linking directly to your 4 live Module 8 deployments.',
      'Wire a real Client Project Enquiry form backed by Supabase and Resend email notifications.',
      'Pass all 8 criteria on the Interactive Capstone Grading Rubric and submit your live Portfolio URL.',
    ],
    videos: [
      {
        id: 'vid-m9-1',
        moduleId: 'mod-9-portfolio-assignment',
        lessonId: 'les-9-1',
        title: 'I Built a Stunning Portfolio Website Using ONLY FREE AI Tools in 10 Minutes',
        creator: 'The Semi-Colon',
        youtubeUrl: 'https://www.youtube.com/watch?v=-aa4pglY45c',
        videoId: '-aa4pglY45c',
        whatYouWillLearn:
          'See how to structure a crisp, client-converting personal portfolio showcasing your case studies and services.',
        verified: true,
      },
      {
        id: 'vid-m9-2',
        moduleId: 'mod-9-portfolio-assignment',
        lessonId: 'les-9-1',
        title: 'Sending email with resend',
        creator: 'Hitesh Choudhary',
        youtubeUrl: 'https://www.youtube.com/watch?v=8QB7ljww3mU',
        videoId: '8QB7ljww3mU',
        whatYouWillLearn:
          'Wire instant Resend email notifications so every client lead submitted on your live portfolio lands straight in your inbox.',
        verified: true,
      },
    ],
    lessons: [
      {
        id: 'les-9-1',
        moduleId: 'mod-9-portfolio-assignment',
        order: 1,
        title: 'Capstone Practice Assignment: Build & Submit Your Live Portfolio Website',
        description:
          'Customize your personal studio positioning and aesthetic taste, follow the 6-stage independent portfolio playbook, complete the 8-Point Portfolio Grading Rubric, and submit your live URL.',
        durationMinutes: 65,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Define your authentic positioning statement and customize a signature visual aesthetic that feels unmistakably yours.',
          'Showcase all 4 Module 8 client builds with real live URLs and concise Problem → Process → Outcome case studies.',
          'Complete all 8 Portfolio Grading Rubric checks and submit your verified live portfolio URL.',
        ],
        content: {
          summary:
            'This is your graduation assignment for Isaac Ameh Masterclass. Your portfolio is the #1 asset that converts prospects into paying clients. Customize your studio name, city, niche offer, and aesthetic taste below, complete all 6 stages plus the 8-Point Grading Rubric, and submit your live deployed URL so it is recorded on your Student Dashboard.',
          keyConcepts: [],
          workshop: PORTFOLIO_ASSIGNMENT_WORKSHOP,
          takeaways: [
            'A real portfolio with 4 working, deployed builds beats a thousand certificates—share your live URL proudly with prospective clients!',
          ],
        },
      },
    ],
  },
];

export const INITIAL_PROJECTS: PracticalProject[] = [
  {
    id: 'proj-1-salon',
    lessonId: 'les-8-1',
    order: 1,
    level: 'Beginner',
    title: 'Build 1: Barbing Salon Website',
    subtitle: 'Luxury grooming studio website with transparent Naira pricing, craft story, and validated booking requests.',
    imageUrl: '/src/assets/images/project_barbing_salon_1798072657440.jpg',
    brief:
      'Build a refined, mobile-responsive business website for a modern barbing salon ("Oak & Steel Grooming"). Busy clients need to inspect grooming packages in Naira, trust hygiene and barber craft, find the studio address easily, and submit an appointment request from their phones.',
    learningObjectives: [
      'Translate a local service brief into a cohesive 4-page structure.',
      'Direct Google Stitch and Google AI Studio to maintain warm, high-trust hospitality visuals.',
      'Build and test a validated booking enquiry flow with crisp confirmation feedback.',
    ],
    clientRequirements: [
      'Homepage with commanding value proposition and single Book Appointment CTA.',
      'About page highlighting studio philosophy, hygiene standards, and master barbers.',
      'Services page with clear Naira pricing (Executive Cut, Beard Sculpt, VIP Package, Kids Cut).',
      'Contact page with studio address, opening hours, and phone/WhatsApp info.',
      'Service enquiry / booking request form (name, phone, service, preferred date/time).',
      'Effortless mobile responsiveness for clients booking on smartphones.',
    ],
    websitePlanning: [
      'Map 4 clear sections/pages: Home, About, Services, Contact + Booking form.',
      'Keep top navigation single-row with 1 crisp Book Appointment action.',
      'Gather real grooming packages, realistic durations (30–60 min), and accurate Naira rates.',
    ],
    designDirection:
      'Architectural grooming elegance: dark matte charcoal & warm oak tones, subtle burnished brass accents, aligned tabular Naira pricing, and generous whitespace.',
    aiPrompts: [
      {
        id: 'p1-prompt-1',
        title: 'Barbing Salon Bespoke Layout & Booking Prompt',
        tool: 'Google AI Studio',
        useCase: 'Build the complete responsive 4-page salon website and booking workflow.',
        prompt: `Build a refined, mobile-responsive website for Oak & Steel Barbing Salon with Homepage, About, Services (with aligned Naira prices from ₦8,000 to ₦25,000), and Contact + Booking Request form.
Use a full-bleed atmospheric editorial hero (avoid generic left-text / right-box templates), warm charcoal surfaces, and subtle brass accents.
Validate customer name, phone number, selected service, and preferred date/time before displaying a clean booking summary reference.`,
      },
    ],
    stepByStepImplementation: [
      'Draft the 1-page client specification and service price table in ChatGPT or Claude.',
      'Generate desktop and mobile visual references in Google Stitch.',
      'Build the navigation shell, full-bleed hero, and Services page in Google AI Studio.',
      'Add the About story, Contact details, and validated Booking Request form.',
      'Test every form validation case and inspect mobile ergonomics at 375px.',
    ],
    testingChecklist: [
      'Homepage communicates services, location, and booking CTA within 5 seconds.',
      'Navigation works smoothly on both 1440px desktop and 375px mobile.',
      'All Naira service prices use aligned tabular figures.',
      'Booking form rejects empty fields and confirms valid submissions clearly.',
      'Zero horizontal scroll overflow or clipped text on mobile.',
    ],
    deployment: [
      'Commit verified build to a dedicated GitHub repository.',
      'Deploy live HTTPS URL and verify on a real smartphone.',
      'Prepare a 1-page handover note showing how to update hours or prices.',
    ],
    finalDeliverables: [
      'Live deployed mobile-responsive barbing salon website.',
      'Clean GitHub repository with concise README.',
      'Client handover summary.',
    ],
  },
  {
    id: 'proj-2-restaurant',
    lessonId: 'les-8-2',
    order: 2,
    level: 'Intermediate',
    title: 'Build 2: Restaurant Website',
    subtitle: 'Contemporary dining showcase with filterable menu, food gallery, and Supabase-backed table reservations.',
    imageUrl: '/src/assets/images/project_restaurant_bistro_1798072658303.jpg',
    brief:
      'Create a high-craft dining website for "Zaria Table Bistro". Guests must filter menu categories effortlessly, browse signature dish photography, learn the chef’s story, and submit real table reservations or order requests stored persistently in a PostgreSQL/Supabase database.',
    learningObjectives: [
      'Build instant category filtering for multi-section restaurant menus.',
      'Connect a reservation/order form through a server API into PostgreSQL/Supabase.',
      'Verify persistence across browser reloads and enforce server-side validation.',
    ],
    clientRequirements: [
      'Full-bleed culinary hero with opening hours and Reserve a Table CTA.',
      'Filterable Menu (Starters, Mains, Grills, Drinks, Desserts) with Naira prices.',
      'About section highlighting culinary craft and ingredient sourcing.',
      'Food Gallery with balanced aspect ratios across breakpoints.',
      'Contact info with address, phone line, and operating hours.',
      'Database-backed reservation or order request with confirmation reference.',
    ],
    websitePlanning: [
      'Design `reservations` table (id, guest_name, phone, party_size, date, time, notes, status).',
      'Use clean segmented category filter buttons so diners never scroll through an endless list.',
    ],
    designDirection:
      'Editorial dark hospitality: rich stoneware food photography, refined display headings, crisp scannable menu pricing, and warm amber/gold action accents.',
    aiPrompts: [
      {
        id: 'p2-prompt-1',
        title: 'Restaurant Reservation Backend & Supabase Prompt',
        tool: 'Google AI Studio',
        useCase: 'Wire server-side reservation validation and PostgreSQL/Supabase storage.',
        prompt: `Implement a backend POST /api/reservations endpoint for Zaria Table Bistro connected to PostgreSQL/Supabase.
Validate guest name, Nigerian phone format, party size (1–20), and booking date on the server.
Persist every booking cleanly, return a unique reservation confirmation code, and keep all database credentials strictly in server environment variables.`,
      },
    ],
    stepByStepImplementation: [
      'Plan menu categories and PostgreSQL table columns in Claude or ChatGPT.',
      'Create visual menu and gallery direction in Google Stitch.',
      'Build Homepage, Filterable Menu, About, Food Gallery, and Contact views.',
      'Connect the backend reservation API and PostgreSQL/Supabase persistence.',
      'Run the Hard Refresh Test to prove submitted reservations persist permanently.',
    ],
    testingChecklist: [
      'Menu filter tabs switch categories smoothly with zero layout jump.',
      'Food gallery photography loads cleanly across desktop and mobile.',
      'Reservation form rejects invalid party sizes or missing contact info.',
      'Reservations persist in the database after a full browser refresh.',
      'No private database credentials appear in frontend files.',
    ],
    deployment: [
      'Verify `.env` is ignored in `.gitignore` before pushing to GitHub.',
      'Set production Supabase environment variables in hosting settings.',
      'Complete a live end-to-end table booking test after launch.',
    ],
    finalDeliverables: [
      'Live restaurant website with persistent database reservations.',
      'Documented PostgreSQL/Supabase schema.',
      'GitHub repository and client handover notes.',
    ],
  },
  {
    id: 'proj-3-school',
    lessonId: 'les-8-3',
    order: 3,
    level: 'Intermediate',
    title: 'Build 3: School Admissions & CMS Portal',
    subtitle: 'Public institutional portal paired with an authenticated Admin CMS for managing news and announcements.',
    imageUrl: '/src/assets/images/project_school_campus_1798072659147.jpg',
    brief:
      'Build a trustworthy institutional platform for "Crescent Ridge Academy". Prospective parents need admissions steps, academic programmes, and campus updates—while school staff need an authenticated Admin Dashboard to publish, edit, and remove announcements independently.',
    learningObjectives: [
      'Architect a dual-audience system: public parent portal + authenticated staff CMS.',
      'Enforce server-side authentication on all admin create/update/delete routes.',
      'Verify newly published announcements appear live on the public News page immediately.',
    ],
    clientRequirements: [
      'Homepage communicating academic vision, key dates, and Admissions CTA.',
      'About the school (mission, leadership, campus facilities).',
      'Academic programmes (Primary, Junior Secondary, Senior Secondary, STEM & Arts).',
      'Admissions page with clear step-by-step process and enquiry form.',
      'News and announcements feed.',
      'Contact page with campus address and admissions hours.',
      'Protected Admin Dashboard for publishing and managing school announcements.',
    ],
    websitePlanning: [
      'Separate public institutional routes from authenticated Admin CMS endpoints.',
      'Define `announcements` table (id, title, category, summary, published_at, published).',
    ],
    designDirection:
      'Authoritative academic editorial: structured architectural grids, calm institutional typography, clear admissions timelines, and high-contrast legibility.',
    aiPrompts: [
      {
        id: 'p3-prompt-1',
        title: 'Protected School Admin CMS Prompt',
        tool: 'Google AI Studio',
        useCase: 'Build authenticated staff controls for managing announcements.',
        prompt: `Build an authenticated Admin Dashboard for Crescent Ridge Academy allowing signed-in school admins to create, edit, publish, and delete News & Announcements.
Protect all POST, PUT, and DELETE routes on the server with authentication and admin role checks (returning HTTP 401/403 to unauthorised callers).
Reflect changes immediately on the public News & Announcements feed.`,
      },
    ],
    stepByStepImplementation: [
      'Map public parent journeys and staff CMS permissions.',
      'Establish institutional visual direction in Google Stitch.',
      'Build all 6 public pages with realistic Nigerian school content.',
      'Add Clerk / server authentication and the Admin Announcements CMS.',
      'Test both authorised admin publishing and unauthorised API rejection.',
    ],
    testingChecklist: [
      'Admissions process and contact details are effortless to locate on mobile.',
      'Creating an announcement in Admin updates the public News feed instantly.',
      'Editing and deleting announcements work cleanly with clear feedback.',
      'Unauthenticated requests to admin write endpoints return HTTP 401/403.',
      'All enquiry and CMS forms display validation and error states.',
    ],
    deployment: [
      'Configure authentication and database secrets in production host.',
      'Push milestone to GitHub and deploy live URL.',
      'Walk school administrator through publishing their first live announcement.',
    ],
    finalDeliverables: [
      'Live school website + protected Admin CMS.',
      'Staff quick-start publishing guide.',
      'Clean GitHub repository.',
    ],
  },
  {
    id: 'proj-4-management',
    lessonId: 'les-8-4',
    order: 4,
    level: 'Advanced',
    title: 'Build 4: Client Management Web App',
    subtitle: 'Full-stack authenticated operations application with database records, search, filters, RBAC, and charts.',
    imageUrl: '/src/assets/images/project_management_workspace_1798072659391.jpg',
    brief:
      'Architect and deliver a real operations management web app (Inventory, Client Projects, or Staff Operations Manager). Users register and sign in, manage persistent database records, search and filter rapidly, experience strict Admin vs. Staff roles, and monitor live charts.',
    learningObjectives: [
      'Implement full registration, sign-in, and role-based access control (Admin vs. Staff).',
      'Build fast search, status/category filtering, and full CRUD against PostgreSQL/Supabase.',
      'Render live summary KPIs and charts computed accurately from database rows.',
    ],
    clientRequirements: [
      'User registration and login with secure server-side verification.',
      'Role-based access controls (Admin manages users & deletions; Staff manages operational records).',
      'Database-backed record creation, editing, status updates, and deletion.',
      'Instant search and multi-criteria filtering.',
      'Admin Dashboard with live KPI metrics and data visualisation.',
    ],
    websitePlanning: [
      'Define `users` and `operations_records` tables plus an explicit Admin vs. Staff permission matrix.',
      'Plan tabular numeric alignment so amounts and counts scan effortlessly.',
    ],
    designDirection:
      'Precision dark/clean operations console: crisp sidebar layout, tabular monospace metrics, hairline-bordered data tables, and dual-coded status labels (icon + text).',
    aiPrompts: [
      {
        id: 'p4-prompt-1',
        title: 'Role-Based Management System Blueprint Prompt',
        tool: 'Claude',
        useCase: 'Specify exact tables, RBAC rules, and analytics endpoints before building.',
        prompt: `Design the PostgreSQL schema, Express API endpoints, and Admin vs. Staff RBAC matrix for a Business Operations Management application.
Include:
1. Authenticated session routes (register, sign in, current profile)
2. Records CRUD routes with server-side search and status filtering
3. Live analytics summary endpoint powering dashboard charts
4. Strict server-side checks blocking Staff from Admin-only user management or destructive deletes.`,
      },
    ],
    stepByStepImplementation: [
      'Draft the RBAC permission matrix and database tables first.',
      'Implement authentication and verify protected route gating.',
      'Build database-backed CRUD, search, and category/status filters.',
      'Connect real-time summary metrics and visual charts to stored records.',
      'Audit both Admin and Staff sessions to verify server-side access enforcement.',
    ],
    testingChecklist: [
      'Registration and sign-in keep tokens out of localStorage and passwords hashed on server.',
      'Search and status filters match real persisted database rows.',
      'Charts and KPI figures update immediately after creating or editing records.',
      'Staff users are denied Admin-only routes by both UI and server API.',
      'All currency and numeric columns align cleanly with tabular numerals.',
    ],
    deployment: [
      'Audit `.env.example` and verify all secrets live in host configuration.',
      'Tag release in GitHub and deploy to production.',
      'Verify both Admin and Staff accounts live after launch.',
    ],
    finalDeliverables: [
      'Live deployed Management Web Application.',
      'Role permissions & database schema documentation.',
      'Clean GitHub repository.',
    ],
  },
  {
    id: 'proj-5-portfolio',
    lessonId: 'les-9-1',
    order: 5,
    level: 'Capstone',
    title: 'Capstone Assignment: Personal Portfolio Website',
    subtitle: 'Independently plan, design, build, and deploy your agency-grade AI Web Builder portfolio showcasing Projects 1–4.',
    imageUrl: '/src/assets/images/backdrop_portfolio_cinema_1798074833063.jpg',
    brief:
      'Your graduation capstone: independently execute the entire Isaac Ameh Masterclass workflow from blank canvas to live deployment. Showcase Projects 1–4 as persuasive client case studies, explain your structured process, and capture real project enquiries.',
    learningObjectives: [
      'Run the full Discovery → Stitch → AI Studio → Backend → GitHub → Launch workflow solo.',
      'Write concise Problem → Process → Outcome case studies that win paying clients.',
      'Deploy a fast, custom-branded personal portfolio with working lead capture.',
    ],
    clientRequirements: [
      'Unmistakable personal brand identity (not a generic template).',
      'Sharp positioning statement communicating what you build and who you serve.',
      'Case study gallery showcasing Projects 1–4 with live previews and outcomes.',
      'Clear 4-step client delivery process.',
      'Working Client Project Enquiry form with server storage or Resend email.',
      'Clean OpenGraph link previews, HTTPS, and mobile responsiveness.',
    ],
    websitePlanning: [
      'Draft concise 3-line Problem → Process → Outcome summaries for Projects 1–4.',
      'Commit to ONE clear primary CTA across the portfolio ("Start a Project").',
    ],
    designDirection:
      'Bespoke dark or gallery editorial studio: distinctive display typography, full-bleed project showcase, zero fake vanity metrics or placeholder testimonials.',
    aiPrompts: [
      {
        id: 'p5-prompt-1',
        title: 'Independent Capstone Portfolio Kickoff Prompt',
        tool: 'Google AI Studio',
        useCase: 'Build your personal studio portfolio from your approved Stitch reference.',
        prompt: `Build my personal AI Web Builder Portfolio website based on my attached planning brief and Stitch design direction.
Include:
1. Full-bleed editorial Hero with my positioning and primary "Start a Project" CTA
2. Interactive Case Study showcase for my 4 completed builds (Barbing Salon, Restaurant, School, Management App)
3. My 4-Step Delivery Process (Discovery, Stitch Design, AI Studio Build & QA, Launch)
4. Validated Client Project Enquiry form saved on the server with instant confirmation.`,
      },
    ],
    stepByStepImplementation: [
      'Write your authentic positioning copy and 4 case study summaries.',
      'Generate and ruthlessly critique your unique layout in Google Stitch.',
      'Build iteratively in Google AI Studio, verifying mobile at every stage.',
      'Wire your Client Enquiry form to persistent storage or Resend.',
      'Execute a complete pre-launch QA check and deploy live.',
    ],
    testingChecklist: [
      'All 4 case studies open smoothly with zero broken visuals or dead links.',
      'Every word reads in your authentic voice with zero lorem ipsum.',
      'Client enquiry form validates inputs and confirms receipt on desktop and mobile.',
      'WhatsApp and LinkedIn link previews show crisp title and description.',
      'GitHub repo is cleanly committed with zero exposed secrets.',
    ],
    deployment: [
      'Deploy live production portfolio and attach your custom domain if available.',
      'Share your live link with Isaac and prospective clients.',
    ],
    finalDeliverables: [
      'Live deployed Professional Portfolio Website.',
      'Four documented client-ready case studies.',
      'Complete GitHub portfolio demonstrating clean engineering hygiene.',
    ],
  },
];
