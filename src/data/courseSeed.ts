import type { CoursePricing, Module, PracticalProject, PromptTemplate } from '../types/course.ts';

export const DEFAULT_PRICING: CoursePricing = {
  currency: 'NGN',
  standardPriceNgn: 25000,
  introductoryPriceNgn: 10000,
  introductoryOfferLabel: 'First-Student Founding Rate (Admin Manual Grant Available)',
  introductoryOfferActive: false,
  paystackEnabled: true,
};

export const INITIAL_PROMPT_LIBRARY: PromptTemplate[] = [
  {
    id: 'pt-client-brief',
    title: 'Client Requirements to Structured Website Specification',
    tool: 'ChatGPT',
    useCase: 'Turn messy client notes into a clear blueprint before building anything.',
    prompt: `Act as a senior web product planner. I am building a website for a client with the following rough notes:
[PASTE CLIENT NOTES HERE]

Translate these notes into a clear, non-technical website specification with:
1. Primary business goal and target visitor
2. Recommended pages and the exact purpose of each page
3. Key user actions (e.g., booking, enquiry, viewing menu)
4. Essential content needed from the client (photos, prices, address)
5. Potential scope risks or unclear assumptions I should confirm with the client first.`,
  },
  {
    id: 'pt-design-direction',
    title: 'Visual Design Direction Brief for Google Stitch',
    tool: 'Google Stitch',
    useCase: 'Generate clean, professional interface references without generic templates.',
    prompt: `Design a clean, modern desktop and mobile homepage for [BUSINESS NAME], a [BUSINESS TYPE] in [CITY].
Visual style: refined editorial clarity, generous whitespace, legible typography, and one calm primary accent colour.
Sections required:
1. Clean top navigation bar (brand name, 4 links, 1 clear primary action)
2. Clear hero section explaining what the business offers and how to book/enquire
3. Core services with transparent pricing layout
4. Trust proof (location, hours, real customer feedback)
5. Clean footer with contact details.
Avoid cluttered banners, neon gradients, or overly dense text blocks.`,
  },
  {
    id: 'pt-aistudio-build',
    title: 'Structured Implementation Prompt for Google AI Studio',
    tool: 'Google AI Studio',
    useCase: 'Direct AI Studio to build cleanly in stages without rewriting existing work.',
    prompt: `Build the [PAGE OR FEATURE NAME] for [PROJECT NAME] using React and TypeScript.
Context of what already exists: [BRIEF SUMMARY OF EXISTING PAGES].
Requirements for this step ONLY:
- Layout: [DESCRIBE SECTIONS AND MOBILE BEHAVIOUR]
- Interactive behaviour: [DESCRIBE FORMS, BUTTONS, VALIDATION, AND FEEDBACK]
- Data handling: Keep sensitive credentials on the server and validate all inputs.
Do NOT rewrite unrelated pages or remove existing navigation. Explain what files you changed once finished.`,
  },
  {
    id: 'pt-ai-review',
    title: 'Quality, UX & Security Review Prompt',
    tool: 'Claude',
    useCase: 'Audit an AI-generated website before showing it to a paying client.',
    prompt: `Review this website implementation as an experienced web engineer advising a non-coding builder.
Check specifically for:
1. Mobile layout issues, overflowing text, or tiny tap targets
2. Broken or non-functional buttons, links, and forms
3. Missing loading, empty, or error states
4. Security mistakes (exposed API keys, unvalidated forms, client-only access checks)
5. Plain-English fixes ordered from highest priority to lowest priority.`,
  },
];

export const INITIAL_MODULES: Module[] = [
  {
    id: 'mod-0-intro',
    number: 0,
    code: 'Introduction',
    title: 'Understanding the Itty-Gritty of Website Development with AI',
    subtitle: 'Orientation, mental models, realistic limits of AI, and the role of the human builder.',
    description:
      'Start here before touching any AI tool. Understand what makes a website genuinely professional, how AI-assisted development compares to traditional coding, where this approach shines, and when a project requires an experienced software engineer.',
    learningObjectives: [
      'Distinguish between a website and a web application in plain language.',
      'Explain the full website development lifecycle from client brief to launch.',
      'Identify where AI-assisted building excels and where human engineering review is mandatory.',
      'Recognise the most common beginner mistakes when directing AI tools.',
    ],
    videos: [
      {
        id: 'vid-intro-1',
        moduleId: 'mod-0-intro',
        title: 'How Does the Internet Work? (Full Course)',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=zN8YNNHcaZc',
        videoId: 'zN8YNNHcaZc',
        whatYouWillLearn:
          'A clear, beginner-friendly walkthrough of how requests travel across the web so you understand what happens behind every website you direct AI to build.',
      },
    ],
    lessons: [
      {
        id: 'les-0-1',
        moduleId: 'mod-0-intro',
        order: 1,
        title: 'Websites, Web Applications & What Makes a Site Professional',
        description:
          'Learn what a website truly is, how it differs from an interactive web application, and the concrete standards that separate a professional client site from an amateur draft.',
        durationMinutes: 14,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Define a website vs. a web application with everyday examples.',
          'Identify the 6 qualities that make visitors trust a professional website.',
          'Match the right website type to a real client requirement.',
        ],
        content: {
          summary:
            'You do not need to memorise code syntax to direct AI well—but you must know what you are commissioning. Just as an architect directs builders without laying every brick, your job is to understand website principles, specify clear requirements, and verify quality.',
          philosophy: {
            whatItIs:
              'A website is a structured collection of connected pages delivered over the internet to inform, persuade, or guide visitors. A web application goes further: it lets users log in, save records, manage dashboards, and trigger server-side actions.',
            whyItMatters:
              'Clients rarely know whether they need a 5-page informational site or a database-backed web application. Knowing the difference saves weeks of confusion and prevents you from under-scoping a complex system.',
            howItWorks:
              'When someone opens a web address, their browser fetches structured content (layout, styling, and interactive scripts). For a web application, the browser also exchanges live data with a backend server and database.',
            whereItIsUsed:
              'Informational websites power portfolios, barbing salons, restaurants, and small businesses. Web applications power school portals, inventory managers, booking platforms, and this very course platform.',
            howAiHelps:
              'AI tools can draft page layouts, generate working components, connect forms, and iterate on visual polish in minutes—once you give them clear structure and goals.',
            whatCanGoWrong:
              'If you ask AI to "build a nice website" without defining the type of site, target audience, and required user actions, AI produces generic filler pages with broken or fake buttons.',
            howToEvaluate:
              'Test the website like a skeptical first-time customer on both a laptop and a phone. Check clarity of purpose within 5 seconds, readable contrast, working navigation, and real form feedback.',
            whenToUse:
              'Use this distinction on Day 1 of every client conversation to set accurate scope, timeline, and budget.',
          },
          keyConcepts: [
            {
              term: 'Website',
              definition:
                'Primarily presents information, services, credibility, and contact or enquiry paths to visitors.',
              analogy: 'Like a well-designed physical storefront and brochure available 24/7.',
            },
            {
              term: 'Web Application',
              definition:
                'Software delivered through the browser where users sign in, create or edit data, and experience personalised workflows.',
              analogy: 'Like a bank branch counter or school administrative office operating online.',
            },
            {
              term: 'Professional Standard',
              definition:
                'Fast loading, clear visual hierarchy, mobile-friendly layout, accurate copy, working forms, and honest error handling.',
            },
          ],
          diagramType: 'dev-lifecycle',
          realWorldExample: {
            title: 'Barbing Salon vs. School Management Portal',
            scenario:
              'A local barbing salon asks for a site showing haircuts, prices, gallery, location, and booking requests. A secondary school asks for parent logins, termly announcements, and an admin panel to publish news.',
            outcome:
              'The salon needs a crisp business website with a simple booking form. The school needs a hybrid website + authenticated admin web application with database storage.',
          },
          warnings: [
            'AI-generated websites are NOT automatically secure, reliable, or production-ready. Always inspect authentication, data storage, and payment logic before launching.',
          ],
          commonMistakes: [
            'Treating visual polish as proof that buttons, forms, and database connections actually work.',
            'Promising complex financial or medical platforms without an experienced software engineer reviewing architecture and security.',
          ],
          practicalExercise: {
            title: 'Audit Two Real Websites Like a Builder',
            instructions: [
              'Open one local business website you admire and one that feels frustrating on your phone.',
              'Write down 3 reasons the good site builds trust within 5 seconds.',
              'Note whether each site is primarily an informational website or an interactive web application.',
            ],
            expectedResult:
              'A short 1-page comparison checklist you can reuse when evaluating your own AI-generated sites.',
          },
          knowledgeChecks: [
            {
              id: 'kc-0-1',
              question:
                'Which project is primarily a web application rather than a simple informational website?',
              options: [
                'A photographer portfolio showcasing 20 gallery photos and a contact email',
                'A staff management system with user roles, login, searchable records, and database storage',
                'A single-page event announcement with venue map and date',
              ],
              correctIndex: 1,
              explanation:
                'User authentication, role-based access, searchable persistent records, and CRUD workflows define a web application.',
            },
          ],
          takeaways: [
            'Always clarify whether a client needs a website, a web application, or a hybrid before prompting AI.',
            'Professional quality is measured by clarity, reliability, mobile usability, and honest functionality—not flashy animations.',
          ],
        },
      },
      {
        id: 'les-0-2',
        moduleId: 'mod-0-intro',
        order: 2,
        title: 'Traditional vs. AI-Assisted Development & The Role of the Human',
        description:
          'Understand where AI-assisted building gives you massive leverage, what AI cannot do reliably on its own, and when to bring in an experienced software engineer.',
        durationMinutes: 16,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Compare traditional hand-coded timelines with structured AI-assisted workflows.',
          'List what AI can accelerate reliably versus what requires human judgement.',
          'Decide responsibly when a project is suited for AI-assisted delivery versus senior engineering.',
        ],
        content: {
          summary:
            'AI dramatically accelerates turning clear specifications into working interfaces and prototypes—especially for rapid prototyping, MVPs, portfolios, landing pages, small business websites, and urgent client requirements. Yet AI has no accountability: the human builder owns clarity, testing, security awareness, and client trust.',
          philosophy: {
            whatItIs:
              'AI-assisted website development replaces manual line-by-line typing with structured direction, visual critique, iterative prompting, and disciplined verification.',
            whyItMatters:
              'Knowing the boundary between AI capability and human responsibility protects your reputation and keeps clients safe from fragile launches.',
            howItWorks:
              'You gather real client requirements, plan pages and data flows, design visually, instruct AI step by step, inspect the output critically, and test every flow before deployment.',
            whereItIsUsed:
              'Best suited for rapid prototyping, MVPs, personal portfolios, product landing pages, small business websites (salons, restaurants, consultancies), and urgent turnaround projects.',
            howAiHelps:
              'AI writes repetitive UI layouts, proposes structured copy, translates visual designs into responsive components, and helps diagnose error messages rapidly.',
            whatCanGoWrong:
              'AI can hallucinate fake data, silently bypass server-side checks, overwrite working features during edits, or expose private API keys in frontend code if unguided.',
            howToEvaluate:
              'Verify every user journey manually, inspect environment variable boundaries, and check that nothing sensitive runs only in the browser.',
            whenToUse:
              'Use AI-assisted workflows for standard business sites, MVPs, and internal tools. Escalate to an experienced software engineer for banking, healthcare records, high-scale multi-tenant SaaS, or sensitive compliance workloads.',
          },
          keyConcepts: [
            {
              term: 'The Human Director Role',
              definition:
                'You own client discovery, scope boundaries, aesthetic taste, functional testing, and ethical judgement.',
              analogy: 'Like a film director guiding a skilled crew—the camera never decides the story.',
            },
            {
              term: 'Appropriate AI Scope',
              definition:
                'Rapid prototyping, MVPs, portfolios, landing pages, small business websites, and urgent client requirements.',
            },
            {
              term: 'High-Risk Escalation',
              definition:
                'Knowing when to involve an experienced software engineer for sensitive payments, healthcare/legal data, or high-concurrency systems.',
            },
          ],
          diagramType: 'ai-workflow',
          warnings: [
            'Never hand over an AI-built site handling sensitive customer data or real money without verifying server-side permissions and payment validation—or getting a senior engineer to review it.',
          ],
          commonMistakes: [
            'Asking AI to build the entire multi-page application in one single giant prompt.',
            'Accepting AI’s claim "Done! Everything works!" without clicking every button and refreshing the page.',
            'Skipping client requirement clarification and letting AI guess the business model.',
          ],
          knowledgeChecks: [
            {
              id: 'kc-0-2',
              question:
                'Which scenario is the strongest fit for AI-assisted website development by a non-coding builder?',
              options: [
                'A core banking ledger processing millions of real-time interbank transfers',
                'A professional small business website, portfolio, or rapid MVP for a client with an urgent deadline',
                'A national hospital electronic medical records platform without engineering review',
              ],
              correctIndex: 1,
              explanation:
                'AI-assisted workflows excel at rapid prototyping, MVPs, portfolios, landing pages, and small business websites. Sensitive or high-risk systems require professional engineering review.',
            },
          ],
          takeaways: [
            'AI accelerates execution; humans own understanding, specification, quality control, and ethics.',
            'Knowing when to bring in an experienced software engineer is a mark of professionalism, not weakness.',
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
    subtitle: 'How the web actually works, domains, hosting, architecture, and client discovery.',
    description:
      'Build a rock-solid mental model of browsers, servers, frontend vs. backend, static vs. dynamic websites, domains, hosting, and turning vague client ideas into clear requirements.',
    learningObjectives: [
      'Trace how a browser requests a website from a server and displays it.',
      'Explain the difference between frontend, backend, static, and dynamic websites.',
      'Understand domains, DNS, hosting, and basic website architecture.',
      'Conduct structured client requirement discovery before writing a single prompt.',
    ],
    videos: [
      {
        id: 'vid-m1-1',
        moduleId: 'mod-1-foundations',
        title: 'The Internet: Crash Course Computer Science #29',
        creator: 'CrashCourse',
        youtubeUrl: 'https://www.youtube.com/watch?v=gu1z9R7qOxk',
        videoId: 'gu1z9R7qOxk',
        whatYouWillLearn:
          'Understand IP addresses, DNS domain lookups, and how requests travel between your visitor’s browser and your website server.',
      },
    ],
    lessons: [
      {
        id: 'les-1-1',
        moduleId: 'mod-1-foundations',
        order: 1,
        title: 'How Browsers, Servers, Domains & Hosting Work Together',
        description:
          'Demystify what happens in the split second after someone types your client’s domain name into Chrome or Safari.',
        durationMinutes: 15,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Explain the browser-to-server request and response cycle.',
          'Differentiate a domain name from web hosting.',
          'Recognise how static and dynamic sites serve content differently.',
        ],
        content: {
          summary:
            'Every website interaction is a simple conversation: a visitor’s browser asks a server for a page or data, and the server sends back a response. Understanding this loop makes debugging AI-built websites effortless.',
          philosophy: {
            whatItIs:
              'Browsers (Chrome, Safari, Edge) are visual interpreters on the user’s device. Servers are always-on computers running on the internet that store your website files, business rules, and database connections.',
            whyItMatters:
              'When a client says "my website is down" or "where do I buy a .com name?", you need to know whether the issue is the domain name, the hosting server, or the browser cache.',
            howItWorks:
              'You type a domain name → DNS translates that friendly name to a server address → your browser sends an HTTP request → the server responds with website files or data → your browser draws the page.',
            whereItIsUsed:
              'Every single website, web application, and mobile web link on earth relies on this exact cycle.',
            howAiHelps:
              'AI can generate deployment checklists, explain hosting errors, and configure routing rules—once you tell it where your frontend and backend live.',
            whatCanGoWrong:
              'Confusing domain registrars with hosting providers, pointing DNS records to the wrong server, or forgetting HTTPS security certificates.',
            howToEvaluate:
              'Open the site in a private/incognito window on mobile data (not just your laptop Wi-Fi) to confirm the domain resolves cleanly with HTTPS enabled.',
            whenToUse:
              'Every time you plan architecture, estimate hosting costs for a client, or troubleshoot a live launch.',
          },
          keyConcepts: [
            {
              term: 'Domain Name',
              definition: 'The human-friendly street address of a website (e.g., oakandsteelbarbers.com).',
              analogy: 'Like the street address printed on a business card.',
            },
            {
              term: 'Hosting',
              definition: 'The rented server space where your website files and application code actually live.',
              analogy: 'Like the physical shop building located at that street address.',
            },
            {
              term: 'Static vs. Dynamic Website',
              definition:
                'Static sites deliver the same pre-built pages to every visitor. Dynamic sites customise pages in real time using server logic and database data.',
            },
          ],
          diagramType: 'browser-server',
          realWorldExample: {
            title: 'Explaining Hosting Fees to a Small Business Owner',
            scenario:
              'A restaurant owner asks why they have to renew a domain annually AND pay for hosting.',
            outcome:
              'Using the "street address vs. shop rent" analogy, they immediately understand the ongoing infrastructure cost and approve maintenance.',
          },
          knowledgeChecks: [
            {
              id: 'kc-1-1',
              question: 'If a client already bought mybusiness.ng, do they automatically have web hosting?',
              options: [
                'Yes, buying a domain automatically builds and hosts the website',
                'No — a domain is the address; hosting is the server where the website files actually run',
                'Only if the website is built with AI',
              ],
              correctIndex: 1,
              explanation:
                'A domain points visitors to a server, while hosting provides the actual server computing and storage where your site runs.',
            },
          ],
          takeaways: [
            'Browser = asks and displays. Server = verifies, fetches, and responds.',
            'Domain = address. Hosting = the live building running your website.',
          ],
        },
      },
      {
        id: 'les-1-2',
        moduleId: 'mod-1-foundations',
        order: 2,
        title: 'Frontend vs. Backend & Website Architecture',
        description:
          'Learn why websites are split into a visible frontend and a protected backend—and how this shapes every AI prompt you write.',
        durationMinutes: 14,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Distinguish clearly between frontend responsibilities and backend responsibilities.',
          'Explain why payment verification and private keys must live on the backend.',
          'Sketch a clean 3-part website architecture (Frontend, Backend, Database).',
        ],
        content: {
          summary:
            'The most important security and engineering boundary in web development is separating what runs inside the visitor’s browser (Frontend) from what runs safely on your controlled server (Backend).',
          philosophy: {
            whatItIs:
              'Frontend is everything the visitor sees and clicks in their browser. Backend is the private engine running on a server that validates rules, talks to databases, and protects secrets.',
            whyItMatters:
              'Anyone can inspect frontend code inside their browser developer tools. If you lock premium lessons or verify Paystack payments only in the frontend, anyone can bypass them in seconds.',
            howItWorks:
              'The frontend collects user actions (e.g., clicking "Unlock Course") and sends a secure request to the backend. The backend checks identity and Paystack confirmation, then returns authorised data.',
            whereItIsUsed:
              'Any site with logins, admin panels, contact storage, paid content, or bookings.',
            howAiHelps:
              'When you explicitly instruct AI: "Enforce permission checks on the server and never expose secrets to the frontend," AI structures clean API routes instead of unsafe shortcuts.',
            whatCanGoWrong:
              'Beginners often let AI build "frontend-only" dashboards where admin buttons or paid content are merely hidden with CSS instead of blocked on the server.',
            howToEvaluate:
              'Ask AI directly: "Show me where access control is enforced on the server, and confirm no secret keys appear in client files."',
            whenToUse:
              'Every time a project includes user accounts, private records, admin controls, or payments.',
          },
          keyConcepts: [
            {
              term: 'Frontend (Client)',
              definition: 'User interface, navigation, forms, visual hierarchy, and browser interactivity.',
              analogy: 'The dining room and menu customers see at a restaurant.',
            },
            {
              term: 'Backend (Server)',
              definition: 'Business rules, authentication verification, payment validation, and database queries.',
              analogy: 'The restaurant kitchen and vault where orders are verified and prepared safely.',
            },
          ],
          diagramType: 'frontend-backend',
          warnings: [
            'Never put Paystack secret keys, database service role keys, or admin passwords inside React frontend files.',
          ],
          takeaways: [
            'Frontend is for presentation and user interaction—never for trusting permissions.',
            'Backend is the source of truth for security, payments, and database access.',
          ],
        },
      },
      {
        id: 'les-1-3',
        moduleId: 'mod-1-foundations',
        order: 3,
        title: 'Understanding Client Requirements & Website Types',
        description:
          'Master the discovery questions that turn vague client wishes into clear website specifications before you open any AI tool.',
        durationMinutes: 18,
        isFree: false,
        status: 'outline',
        learningObjectives: [
          'Ask the 10 essential discovery questions during a client kickoff call.',
          'Map business goals to concrete website pages and conversion actions.',
          'Document scope boundaries so projects do not expand endlessly.',
        ],
        content: {
          summary:
            'Lesson outline ready for full expansion in the Admin Studio. Covers structured client intake interviews, matching website archetypes (portfolio, local service, e-commerce, portal), and defining what makes a website genuinely good for its audience.',
          keyConcepts: [
            {
              term: 'Client Discovery Brief',
              definition:
                'A 1-page shared agreement listing target audience, core pages, required features, assets provided by client, and launch criteria.',
            },
          ],
          takeaways: [
            'Clarity before prompting prevents 80% of wasted AI iterations.',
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
    subtitle: 'HTML, CSS, JavaScript, React, APIs, Express, PostgreSQL, SQL, Auth & Permissions—without syntax memorisation.',
    description:
      'Understand the exact purpose of every modern web technology so you can speak clearly to AI tools, read high-level architecture, and spot when something is wired incorrectly.',
    learningObjectives: [
      'Explain the roles of HTML, CSS, JavaScript, and React components using real-world analogies.',
      'Understand how responsive design adapts layouts cleanly across desktop and mobile.',
      'Explain how Express servers, REST APIs, PostgreSQL databases, and SQL work together.',
      'Distinguish clearly between Authentication (identity) and Authorisation (permissions).',
    ],
    videos: [
      {
        id: 'vid-m2-1',
        moduleId: 'mod-2-building-blocks',
        title: 'APIs for Beginners — How to Use an API (Full Course)',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=GjgxXzQkZwo',
        videoId: 'GjgxXzQkZwo',
        whatYouWillLearn:
          'A clear conceptual foundation of how APIs connect frontends, backends, and external services like Paystack or Resend.',
      },
    ],
    lessons: [
      {
        id: 'les-2-1',
        moduleId: 'mod-2-building-blocks',
        order: 1,
        title: 'HTML, CSS, JavaScript, React & Responsive Design (Conceptual Guide)',
        description:
          'Understand how structure, visual styling, behaviour, and reusable components combine to build modern interfaces.',
        durationMinutes: 16,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Explain what HTML, CSS, JavaScript, and React each contribute to a webpage.',
          'Understand why React reusable components make AI updates cleaner and safer.',
          'Evaluate responsive design across mobile, tablet, and desktop widths.',
        ],
        content: {
          summary:
            'You do not need to write CSS grids or React hooks from memory. You only need to know which layer owns which problem so you can give AI precise feedback instead of vague complaints.',
          philosophy: {
            whatItIs:
              'HTML is the skeleton (headings, buttons, images). CSS is the interior design (colours, spacing, typography). JavaScript is the wiring (clicking, filtering, fetching data). React organises those pieces into reusable building blocks called components.',
            whyItMatters:
              'When something looks misaligned, it is a styling/layout issue. When a button does nothing, it is a JavaScript/event issue. Knowing the layer makes your AI fixes 5x faster.',
            howItWorks:
              'React lets AI build a single "LessonCard" or "NavigationBar" component and reuse it consistently everywhere—so changing one design detail updates the entire site cleanly.',
            whereItIsUsed:
              'Nearly all modern interactive web applications, dashboards, and AI Studio web builds.',
            howAiHelps:
              'AI excels at generating clean React + Tailwind CSS components when you describe layout hierarchy, spacing, and mobile behaviour clearly.',
            whatCanGoWrong:
              'Without guidance, AI may cram an entire application into one massive 1,500-line file, making later edits fragile and prone to regressions.',
            howToEvaluate:
              'Resize your browser window from desktop (1440px) down to mobile (375px). Check for horizontal scrolling, overlapping text, or clipped buttons.',
            whenToUse:
              'Every single time you review visual layout or ask AI to refine a section.',
          },
          keyConcepts: [
            {
              term: 'HTML (Structure)',
              definition: 'Defines meaning and structure: headings, paragraphs, links, forms, and buttons.',
              analogy: 'The concrete columns, walls, and doorways of a house.',
            },
            {
              term: 'CSS (Styling)',
              definition: 'Controls typography, colours, spacing, layout grids, and responsive breakpoints.',
              analogy: 'Paint, lighting, furniture placement, and architectural finishes.',
            },
            {
              term: 'JavaScript & React Components',
              definition: 'Powers interactive logic and packages UI pieces into modular, reusable components.',
              analogy: 'Modular smart fixtures you can install consistently across every room.',
            },
          ],
          diagramType: 'frontend-backend',
          takeaways: [
            'Ask AI to keep components modular so future edits stay isolated and safe.',
            'Always test responsive design at mobile width before approving any page.',
          ],
        },
      },
      {
        id: 'les-2-2',
        moduleId: 'mod-2-building-blocks',
        order: 2,
        title: 'APIs, Express Servers, PostgreSQL, SQL & Permissions',
        description:
          'See how data travels from a React screen through an API to an Express server and PostgreSQL database—protected by authentication and authorisation.',
        durationMinutes: 18,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Explain how API requests and JSON responses connect frontend and backend.',
          'Understand how PostgreSQL tables store structured records and relationships.',
          'Differentiate Authentication from Authorisation in real client projects.',
        ],
        content: {
          summary:
            'Whenever a user submits a booking, signs in, or unlocks a paid course, four invisible teammates cooperate: the API contract, the Express backend server, the PostgreSQL database, and the access-control check.',
          philosophy: {
            whatItIs:
              'An API is the structured messenger between frontend and backend. Express is a lightweight JavaScript server handling those API routes. PostgreSQL is a relational database storing organised tables queried via SQL.',
            whyItMatters:
              'Understanding how APIs and database tables connect lets you design real business apps (restaurants, schools, management dashboards) rather than static brochures.',
            howItWorks:
              'The browser sends an API request (e.g., POST /api/bookings). Express verifies who the user is (Authentication) and whether they have permission (Authorisation), runs a safe parameterized SQL query on PostgreSQL, and sends back a structured JSON response.',
            whereItIsUsed:
              'Booking systems, e-learning platforms, admin dashboards, order trackers, and user portals.',
            howAiHelps:
              'AI can design clean database tables, write Express API endpoints, and generate validation checks when you list the exact entities and permissions required.',
            whatCanGoWrong:
              'Forgetting authorisation checks (letting any logged-in student access admin endpoints) or trusting prices sent from the browser instead of reading prices from the database.',
            howToEvaluate:
              'Test both "happy paths" (valid student) and "denied paths" (signed-out visitor trying to open a premium lesson or admin route).',
            whenToUse:
              'Whenever a website must remember records permanently across visits and devices.',
          },
          keyConcepts: [
            {
              term: 'API Request & Response',
              definition: 'A structured message asking a server to read, create, update, or delete data, returning a status code (200 OK, 401 Unauthorised, 403 Forbidden) and JSON data.',
              analogy: 'A waiter carrying your exact order from the table to the kitchen and returning with the prepared dish.',
            },
            {
              term: 'Authentication vs. Authorisation',
              definition:
                'Authentication proves WHO you are (signing in). Authorisation determines WHAT you are allowed to access (free student vs. paid student vs. admin).',
              analogy: 'Authentication is showing your boarding pass ID; authorisation is checking whether your ticket grants access to Business Class.',
            },
          ],
          diagramType: 'api-lifecycle',
          warnings: [
            'Authentication alone is not enough! Always ask AI to verify both identity AND role/access rights on the server.',
          ],
          takeaways: [
            'APIs connect screens to servers cleanly using predictable requests and status codes.',
            'Authentication = identity. Authorisation = permission.',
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
    subtitle: 'Using ChatGPT, Claude, and Gemini to plan specifications, craft high-precision prompts, and review outputs.',
    description:
      'Stop writing vague one-line prompts. Learn how to turn raw client ideas into structured specifications, give AI rich context, break large websites into safe milestones, and critique results.',
    learningObjectives: [
      'Choose effectively between ChatGPT, Claude, and Gemini for ideation, planning, and technical review.',
      'Transform a rough client conversation into a structured website specification.',
      'Rewrite weak prompts into clear, contextual, constraint-driven instructions.',
      'Break complex websites into small iterative steps that avoid AI confusion.',
    ],
    videos: [
      {
        id: 'vid-m3-1',
        moduleId: 'mod-3-prompting',
        title: 'Learn Prompt Engineering — Full Course',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQ1n23EhrhS',
        videoId: 'dQ1n23EhrhS',
        whatYouWillLearn:
          'Practical prompt structuring techniques, providing clear context, and reducing AI hallucinations when working with ChatGPT and modern LLMs.',
      },
      {
        id: 'vid-m3-2',
        moduleId: 'mod-3-prompting',
        title: 'Prompt Engineering for Web Developers',
        creator: 'freeCodeCamp.org / Scrimba',
        youtubeUrl: 'https://www.youtube.com/watch?v=HoShwUDxnVm',
        videoId: 'HoShwUDxnVm',
        whatYouWillLearn:
          'How to give AI models clear web specifications, iterate cleanly, and guide code generation without losing control of your project.',
      },
    ],
    lessons: [
      {
        id: 'les-3-1',
        moduleId: 'mod-3-prompting',
        order: 1,
        title: 'From Raw Idea to Structured Specification (ChatGPT, Claude & Gemini)',
        description:
          'Learn the 5-part prompt blueprint that turns messy client notes into professional development instructions.',
        durationMinutes: 17,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Apply the Role + Context + Requirements + Constraints + Verification prompt formula.',
          'Spot why weak prompts produce generic, broken websites.',
          'Copy and adapt battle-tested prompt templates for client planning.',
        ],
        content: {
          summary:
            'The quality of an AI-built website is directly proportional to the clarity of your thinking. Great prompt engineering is really clear product communication.',
          philosophy: {
            whatItIs:
              'Structured prompting is giving an AI model the exact context, audience, functional goals, visual constraints, and quality criteria it needs to execute accurately.',
            whyItMatters:
              'Vague prompts force AI to guess—and AI guesses using the most cliché, generic internet templates.',
            howItWorks:
              'Use ChatGPT, Claude, or Gemini FIRST as a planning partner to brainstorm pages, user journeys, and edge cases. Only after approving that written plan do you feed structured milestones into your builder tool.',
            whereItIsUsed:
              'Every project phase: discovery, copywriting, wireframe planning, implementation instructions, and pre-launch review.',
            howAiHelps:
              'ChatGPT excels at rapid ideation and client copy drafts; Claude shines at structured specification writing and careful code/UX critique; Gemini pairs seamlessly with visual context and Google AI Studio builds.',
            whatCanGoWrong:
              'Overloading one prompt with 25 unrelated requests causes AI to skip half of them or introduce subtle bugs.',
            howToEvaluate:
              'Before hitting Enter, ask: "If I handed this instruction to a human freelancer, would they know exactly what to build without guessing?"',
            whenToUse:
              'Use structured prompting before starting any new project and before every major feature iteration.',
          },
          keyConcepts: [
            {
              term: 'Weak Prompt vs. Strong Prompt',
              definition:
                'Weak: "Make a restaurant website." Strong: "Build a mobile-responsive restaurant website for Eko Spice Bistro with Homepage, Categorised Menu, About, Food Gallery, and Table Reservation form backed by a database."',
            },
            {
              term: 'Iterative Decomposition',
              definition:
                'Building a website in deliberate stages (Foundation → Core Pages → Interactive Features → Database → Polish) instead of one giant leap.',
            },
          ],
          workflowSteps: [
            {
              step: 1,
              title: 'Capture Client Reality',
              description: 'List business model, location, pricing currency, audience, and real customer goals.',
            },
            {
              step: 2,
              title: 'Draft Specification with ChatGPT / Claude / Gemini',
              description: 'Turn notes into a page map, feature list, and edge-case checklist.',
            },
            {
              step: 3,
              title: 'Slice into Milestones',
              description: 'Break the build into 4–6 small, testable prompts.',
            },
            {
              step: 4,
              title: 'Review & Refine',
              description: 'Use AI to audit the result for usability gaps and security holes.',
            },
          ],
          prompts: [INITIAL_PROMPT_LIBRARY[0], INITIAL_PROMPT_LIBRARY[3]],
          commonMistakes: [
            'Asking AI to "make it look amazing and modern" without specifying layout, tone, or colour restraint.',
            'Never telling AI what NOT to change when requesting a small fix.',
          ],
          knowledgeChecks: [
            {
              id: 'kc-3-1',
              question: 'Why should you break a large client website into smaller prompts instead of one giant prompt?',
              options: [
                'Because AI tools charge extra for long paragraphs',
                'Smaller, staged prompts keep context focused, let you verify each piece, and prevent AI from skipping requirements',
                'Because websites can only have one page per prompt',
              ],
              correctIndex: 1,
              explanation:
                'Iterative decomposition keeps every build step verifiable and prevents regressions across unrelated pages.',
            },
          ],
          takeaways: [
            'Plan with ChatGPT, Claude, or Gemini BEFORE building.',
            'Great prompts specify Role, Context, Exact Requirements, Constraints, and What Not to Break.',
          ],
        },
      },
      {
        id: 'les-3-2',
        moduleId: 'mod-3-prompting',
        order: 2,
        title: 'Improving Weak Prompts & Using AI as a Critical Reviewer',
        description:
          'Practice transforming vague requests into surgical instructions and using AI to catch UX and logic flaws before your client sees them.',
        durationMinutes: 15,
        isFree: false,
        status: 'outline',
        learningObjectives: [
          'Diagnose why an AI output missed your expectations.',
          'Write targeted follow-up refinement prompts without causing full rewrites.',
          'Run a structured AI peer review on copy, layout, and mobile ergonomics.',
        ],
        content: {
          summary:
            'Lesson outline ready for expansion in the Admin Studio. Includes side-by-side prompt makeovers and structured AI review checklists.',
          keyConcepts: [
            {
              term: 'Scoped Refinement Prompt',
              definition:
                'An instruction that names the exact component, exact visual or behavioural change, and explicitly preserves surrounding working code.',
            },
          ],
          takeaways: [
            'Treat AI as a collaborator that improves dramatically when given specific critique.',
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
    subtitle: 'UI/UX principles, visual hierarchy, typography, colour restraint, layout rhythm, and Stitch-to-AI Studio handoff.',
    description:
      'Develop an unmistakable eye for clean design without memorising CSS syntax. Learn why some interfaces feel trustworthy immediately and how to create visual references in Google Stitch before building.',
    learningObjectives: [
      'Explain the difference between UI (visual craft) and UX (clarity and ease of flow).',
      'Apply visual hierarchy, typography pairing, colour restraint, spacing, and alignment.',
      'Generate and refine clean layout references in Google Stitch.',
      'Transfer approved Google Stitch visual direction accurately into Google AI Studio.',
    ],
    videos: [
      {
        id: 'vid-m4-1',
        moduleId: 'mod-4-design-stitch',
        title: 'UI / UX Design Tutorial — Wireframe, Mockup & Design Principles',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=c9Wg6Cb_YlU',
        videoId: 'c9Wg6Cb_YlU',
        whatYouWillLearn:
          'Core visual hierarchy, spacing, wireframing, and layout alignment habits that immediately elevate your Google Stitch prompts and critiques.',
      },
    ],
    lessons: [
      {
        id: 'les-4-1',
        moduleId: 'mod-4-design-stitch',
        order: 1,
        title: 'UI, UX, Visual Hierarchy, Typography, Colour & Spacing Principles',
        description:
          'Train your designer’s eye so you can spot amateur clutter instantly and direct Google Stitch and AI Studio with confidence.',
        durationMinutes: 18,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Apply the 60-30-10 colour rule to avoid loud, amateur pages.',
          'Create clear visual hierarchy so visitors scan headlines, proof, and actions effortlessly.',
          'Use whitespace and alignment instead of crowded borders and boxes.',
        ],
        content: {
          summary:
            'Most AI-generated websites fail visually for one reason: too many competing colours, cramped spacing, and no clear focal point. Five simple design principles immediately put your work in the top 5%.',
          philosophy: {
            whatItIs:
              'UX (User Experience) is how effortlessly a visitor accomplishes their goal. UI (User Interface) is the visual craft—typography, colour, spacing, and alignment—that makes that journey feel trustworthy.',
            whyItMatters:
              'Visitors judge a business’s credibility in under 3 seconds. Clean hierarchy directly increases client bookings, enrolments, and trust.',
            howItWorks:
              'Use one dominant neutral canvas (60%), calm structural surfaces (30%), and one disciplined accent colour (10%) strictly for primary actions. Pair one expressive heading font with one crisp body font.',
            whereItIsUsed:
              'Every hero section, navigation bar, pricing table, service grid, and mobile checkout screen.',
            howAiHelps:
              'Google Stitch generates clean visual explorations rapidly when you specify calm neutral backgrounds, clear navigation limits, and whitespace rules.',
            whatCanGoWrong:
              'Adding rainbow badges, 5 competing buttons in a hero section, or tiny low-contrast grey text makes a site feel cheap and untrustworthy.',
            howToEvaluate:
              'Squint at your screen from arm’s length: can you immediately identify the #1 headline and the #1 action button? If everything shouts equally, hierarchy is broken.',
            whenToUse:
              'Before building in AI Studio—always refine design direction while changes are cheap.',
          },
          keyConcepts: [
            {
              term: 'Visual Hierarchy',
              definition: 'Guiding the visitor’s eye intentionally from headline → value explanation → primary action → supporting proof.',
            },
            {
              term: '60-30-10 Colour Discipline',
              definition: '60% calm neutral canvas, 30% subtle surfaces and crisp typography, 10% focused accent strictly at interactive action points.',
            },
            {
              term: 'Whitespace & Alignment',
              definition: 'Generous breathing room around sections signals luxury and clarity; aligned edges make layouts feel engineered.',
            },
          ],
          prompts: [INITIAL_PROMPT_LIBRARY[1]],
          takeaways: [
            'Restraint creates professionalism: fewer colours, clearer hierarchy, generous whitespace.',
            'Fix layout and UX in Google Stitch before writing application logic.',
          ],
        },
      },
      {
        id: 'les-4-2',
        moduleId: 'mod-4-design-stitch',
        order: 2,
        title: 'Creating Design References in Google Stitch & Handing Off to AI Studio',
        description:
          'Step-by-step workflow for generating screens in Google Stitch, critiquing weak areas, and transferring visual intent cleanly into Google AI Studio.',
        durationMinutes: 15,
        isFree: false,
        status: 'outline',
        learningObjectives: [
          'Prompt Google Stitch for desktop and mobile screen references.',
          'Critique and iterate a Stitch concept before implementation.',
          'Translate Stitch visual decisions into a structured AI Studio implementation brief.',
        ],
        content: {
          summary:
            'Lesson outline ready for expansion in the Admin Studio. Covers Stitch prompt iteration, navigation clarity, responsive breakpoints, and smooth handoff into Google AI Studio.',
          keyConcepts: [
            {
              term: 'Design-to-Build Handoff',
              definition:
                'Providing Google AI Studio with your Stitch reference plus explicit notes on palette, typography, section order, and interactive behaviour.',
            },
          ],
          takeaways: [
            'Always validate visual hierarchy and mobile navigation before implementing functionality.',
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
    subtitle: 'Starting projects cleanly, building modular components, managing context, debugging errors, and avoiding rewrites.',
    description:
      'Master the practical Google AI Studio build loop: turning your plan and design into a real, responsive, tested website step by step while keeping full control of project context.',
    learningObjectives: [
      'Start a Google AI Studio web project with a clean architectural foundation.',
      'Build pages, components, and interactive features incrementally without breaking earlier work.',
      'Diagnose and resolve generated errors calmly by sharing exact symptoms and context.',
      'Verify both desktop and mobile layouts systematically before moving on.',
    ],
    videos: [
      {
        id: 'vid-m5-1',
        moduleId: 'mod-5-ai-studio',
        title: 'Prompt Engineering for Web Developers — Practical Workflow',
        creator: 'freeCodeCamp.org / Scrimba',
        youtubeUrl: 'https://www.youtube.com/watch?v=HoShwUDxnVm',
        videoId: 'HoShwUDxnVm',
        whatYouWillLearn:
          'How to guide AI build iterations step by step, inspect generated output, and refine features cleanly.',
      },
    ],
    lessons: [
      {
        id: 'les-5-1',
        moduleId: 'mod-5-ai-studio',
        order: 1,
        title: 'The Google AI Studio Build Loop: Context, Iteration & Avoiding Rewrites',
        description:
          'Learn how experienced AI builders keep complex apps stable across 20+ iterations without losing working features.',
        durationMinutes: 16,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Structure your kickoff prompt in Google AI Studio for maintainability.',
          'Use targeted refinement prompts so AI edits only the intended area.',
          'Report errors accurately so AI fixes root causes instead of guessing.',
        ],
        content: {
          summary:
            'The biggest frustration beginners hit in AI Studio is asking for one small tweak and watching AI accidentally redesign the whole site. The cure is disciplined context management and surgical prompts.',
          philosophy: {
            whatItIs:
              'The AI Studio development workflow is an interactive loop: Specify → Generate → Inspect Live Preview → Test Desktop & Mobile → Request Surgical Fix.',
            whyItMatters:
              'Uncontrolled prompting creates regressions where fixing the footer breaks the booking form.',
            howItWorks:
              'Start with layout and navigation first, then build one feature per turn, explicitly stating what must stay untouched.',
            whereItIsUsed:
              'Every multi-page business site, dashboard, and client prototype built in Google AI Studio.',
            howAiHelps:
              'Google AI Studio lets you preview live changes immediately, iterate visually, and connect real backend routes.',
            whatCanGoWrong:
              'Saying "it is broken, fix it" without describing what you clicked, what you expected, and what actually appeared.',
            howToEvaluate:
              'After every change, click through previous features (smoke testing) and toggle mobile viewport size.',
            whenToUse:
              'Throughout the entire build phase of Modules 8’s practical projects.',
          },
          keyConcepts: [
            {
              term: 'Smoke Testing',
              definition: 'A quick 60-second check of core navigation, forms, and mobile view after every AI edit.',
            },
            {
              term: 'Surgical Follow-Up',
              definition: 'Naming the exact section, describing the exact change, and saying "Keep all other pages and styling unchanged."',
            },
          ],
          diagramType: 'ai-workflow',
          prompts: [INITIAL_PROMPT_LIBRARY[2]],
          commonMistakes: [
            'Chaining 6 unrelated bug fixes and new features into a single message.',
            'Ignoring console or build error messages instead of pasting the exact error text to AI.',
          ],
          takeaways: [
            'Build foundation first, features second, polish third.',
            'Exact bug reports ("When I click X on mobile, Y happens instead of Z") produce instant fixes.',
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
    subtitle: 'APIs, PostgreSQL, Supabase, Clerk authentication, user roles, server secrets, and Resend transactional emails.',
    description:
      'Move beyond static pages. Understand how real websites store customer records safely in PostgreSQL/Supabase, verify users with Clerk, protect private credentials on the server, and send reliable emails with Resend.',
    learningObjectives: [
      'Explain why real applications need a backend server and relational database.',
      'Model clean PostgreSQL tables and relationships in Supabase.',
      'Understand how Clerk manages user sign-in and how user roles enforce access permissions.',
      'Protect private API keys strictly on the server and know when to integrate Resend for transactional emails.',
    ],
    videos: [
      {
        id: 'vid-m6-1',
        moduleId: 'mod-6-backend-db',
        title: 'Learn PostgreSQL Tutorial — Full Course for Beginners',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=qw--VYLpxG4',
        videoId: 'qw--VYLpxG4',
        whatYouWillLearn:
          'Understand tables, columns, primary keys, relationships, and how PostgreSQL powers tools like Supabase.',
      },
    ],
    lessons: [
      {
        id: 'les-6-1',
        moduleId: 'mod-6-backend-db',
        order: 1,
        title: 'Tables, Relationships, Supabase, Clerk, Server Secrets & Resend',
        description:
          'A clear architectural guide to connecting databases, authentication, role permissions, and transactional email safely.',
        durationMinutes: 20,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Map business records into connected database tables (Users, Enrollments, Payments).',
          'Understand why Supabase service keys, Paystack secret keys, and Resend keys must never enter frontend code.',
          'Verify that AI-generated authentication actually protects server endpoints.',
        ],
        content: {
          summary:
            'Connecting external services is where a simple website becomes a serious business platform. Your focus is not memorising SQL joins—it is ensuring data is organised cleanly and private keys never leak.',
          philosophy: {
            whatItIs:
              'Supabase gives you a hosted PostgreSQL database. Clerk handles user sign-up, login sessions, and identity. Resend sends automated transactional emails (receipts, booking confirmations, welcome notes).',
            whyItMatters:
              'A booking form that only shows "Thank you!" without saving to a database or notifying the business loses real customers.',
            howItWorks:
              'Your backend server holds secret credentials in environment variables (.env). When an authenticated user submits a form, the server validates input, saves the row to PostgreSQL, and triggers Resend if needed.',
            whereItIsUsed:
              'Restaurant reservations, school news CMS, course platforms with Paystack payments, and client management portals.',
            howAiHelps:
              'AI generates table schemas, API handlers, and webhook verifiers rapidly when you clearly specify which data belongs to whom and which actions require admin privileges.',
            whatCanGoWrong:
              'Exposing private keys with public frontend prefixes, forgetting Row-Level Security or server role checks, or trusting unverified payment callbacks.',
            howToEvaluate:
              'Inspect `.env.example` to confirm private keys have no `VITE_` prefix, test unauthorised access attempts, and verify data still exists after refreshing the browser.',
            whenToUse:
              'Whenever user records, bookings, accounts, or paid access must persist reliably.',
          },
          keyConcepts: [
            {
              term: 'Relational Tables & Foreign Keys',
              definition: 'Storing users in one table and their payments/bookings in another, linked cleanly by a user ID.',
            },
            {
              term: 'Server-Only Secrets (.env)',
              definition: 'Private keys (Paystack Secret, Supabase Service Role, Clerk Secret, Resend API Key) must stay strictly inside server environment variables.',
            },
            {
              term: 'Transactional Email (Resend)',
              definition: 'Automated emails triggered by a real event: payment receipt, booking confirmation, or account alert.',
            },
          ],
          diagramType: 'database-relations',
          warnings: [
            'Never paste private API keys directly into prompts or commit `.env` files to GitHub. Always keep real keys inside platform Secrets / environment configuration.',
          ],
          knowledgeChecks: [
            {
              id: 'kc-6-1',
              question: 'Where should a Paystack Secret Key or Resend API Key be used?',
              options: [
                'Directly inside a React button onClick handler so checkout is faster',
                'Strictly on the backend server via environment variables, never sent to the browser',
                'Hardcoded in index.html for convenience',
              ],
              correctIndex: 1,
              explanation:
                'Anything in browser code can be viewed by any visitor. Private keys must live exclusively on the backend server.',
            },
          ],
          takeaways: [
            'Design clear database tables before asking AI to write persistence logic.',
            'Keep all private credentials strictly on the server and verify every permission server-side.',
          ],
        },
      },
      {
        id: 'les-6-2',
        moduleId: 'mod-6-backend-db',
        order: 2,
        title: 'Authentication, User Roles & Server-Side Access Verification',
        description:
          'Trace how Clerk or session authentication pairs with role checks to lock premium content and admin controls properly.',
        durationMinutes: 16,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Distinguish public, signed-in student, premium student, and admin roles.',
          'Trace how a server rejects unauthorised access to paid lessons.',
        ],
        content: {
          summary:
            'Every multi-user platform needs clear access rules. Explore the interactive Authentication & Authorisation flow diagram below to see how server-side gating protects paid content.',
          keyConcepts: [
            {
              term: 'Role-Based Access Control (RBAC)',
              definition: 'Assigning clear roles (visitor, student, paid student, admin) and enforcing permissions on the server before returning data.',
            },
          ],
          diagramType: 'auth-flow',
          takeaways: [
            'Never send locked premium content to the browser and merely hide it with a blur overlay—withhold it on the server.',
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
    subtitle: 'Version control, protecting credentials, pre-launch testing, domains, client handover, and ongoing support.',
    description:
      'Turn a working project on your laptop into a live, maintainable client website backed up cleanly on GitHub—with zero leaked credentials and a professional client handover.',
    learningObjectives: [
      'Explain what GitHub is and why version control protects every project.',
      'Keep private credentials out of source code using `.gitignore` and environment variables.',
      'Execute a complete pre-launch testing and deployment checklist.',
      'Deliver a clean client handover and recognise when specialist technical support is needed.',
    ],
    videos: [
      {
        id: 'vid-m7-1',
        moduleId: 'mod-7-github-deploy',
        title: 'Git and GitHub for Beginners — Crash Course',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
        videoId: 'RGOj5yH7evk',
        whatYouWillLearn:
          'Understand repositories, commits, version history, and why backing up your AI-built projects to GitHub saves you from accidental regressions.',
      },
    ],
    lessons: [
      {
        id: 'les-7-1',
        moduleId: 'mod-7-github-deploy',
        order: 1,
        title: 'GitHub Version Control, Secret Safety, Pre-Launch QA & Client Handover',
        description:
          'Learn how to safeguard your work in versions, prepare cleanly for production hosting, test thoroughly, and hand over a site like an agency.',
        durationMinutes: 17,
        isFree: false,
        status: 'published',
        learningObjectives: [
          'Save clean project milestones in GitHub so you can always roll back a bad edit.',
          'Verify `.env` is ignored and secrets are stored only in hosting settings.',
          'Run a 10-point launch checklist before handing over a client website.',
        ],
        content: {
          summary:
            'Building the website is only 75% of the job. Version control, pre-launch testing, clean domain setup, and thoughtful client handover are what make clients refer you to others.',
          philosophy: {
            whatItIs:
              'GitHub is a cloud vault for your project’s complete version history. Deployment is publishing your verified build onto a live hosting server connected to a custom domain.',
            whyItMatters:
              'Without version control, one accidental AI rewrite can wipe out hours of working progress. Without pre-launch QA, clients discover broken mobile layouts themselves.',
            howItWorks:
              'Commit after every verified milestone → confirm zero secrets are in code → configure production environment variables in your host → connect custom domain & HTTPS → test live flows → hand over documentation.',
            whereItIsUsed:
              'Every client project before going live and during ongoing monthly maintenance.',
            howAiHelps:
              'AI can generate release checklists, client handover guides, and troubleshooting steps for deployment logs.',
            whatCanGoWrong:
              'Committing `.env` secrets to a public GitHub repo, deploying with test payment keys still active, or failing to test forms on real mobile devices.',
            howToEvaluate:
              'Open your live URL on a real phone, submit a real test enquiry, inspect page titles/previews, and verify HTTPS padlock.',
            whenToUse:
              'At the close of every project milestone and before every production launch.',
          },
          keyConcepts: [
            {
              term: 'Version Control (GitHub)',
              definition: 'A timestamped safety net recording every working version of your project.',
              analogy: 'Like Google Docs version history for your entire website.',
            },
            {
              term: 'Client Handover Pack',
              definition: 'A concise guide covering login URLs, how to update content, domain/hosting renewal dates, and support boundaries.',
            },
          ],
          workflowSteps: [
            {
              step: 1,
              title: 'Secret & `.gitignore` Audit',
              description: 'Confirm `.env` is excluded and no private keys exist in source files.',
            },
            {
              step: 2,
              title: 'Push Clean Milestone to GitHub',
              description: 'Save a labelled version before deployment so rollback is always one click away.',
            },
            {
              step: 3,
              title: 'Deploy & Configure Production Secrets',
              description: 'Set live environment variables on your hosting provider and connect the domain.',
            },
            {
              step: 4,
              title: 'Live QA & Client Walkthrough',
              description: 'Test desktop, mobile, forms, and admin tools on the live URL before handover.',
            },
          ],
          warnings: [
            'If a secret key is ever accidentally pushed to a public GitHub repository, assume it is compromised immediately—revoke and rotate the key right away.',
          ],
          takeaways: [
            'Commit working milestones frequently so experimentation is stress-free.',
            'A structured handover and honest maintenance boundary build long-term client trust.',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-8-projects',
    number: 8,
    code: 'Module 8',
    title: 'Professional Practical Projects',
    subtitle: 'Five real-world client builds arranged from beginner business sites to a database-backed management app and final portfolio.',
    description:
      'Apply every principle from Modules 1–7 across five progressive projects—each complete with project brief, client requirements, planning, design direction, copyable AI prompts, step-by-step build guide, testing checklist, deployment, and deliverables.',
    learningObjectives: [
      'Deliver a mobile-responsive small business website (Barbing Salon).',
      'Connect structured menu data and database-backed reservations (Restaurant).',
      'Build a multi-section institutional website with an Admin CMS (School).',
      'Architect a role-based management application with authentication, search, and charts.',
      'Independently plan, design, build, and deploy your own Professional Portfolio Website.',
    ],
    videos: [
      {
        id: 'vid-m8-1',
        moduleId: 'mod-8-projects',
        title: 'Git & GitHub Crash Course for Shipping Projects',
        creator: 'freeCodeCamp.org',
        youtubeUrl: 'https://www.youtube.com/watch?v=mAFoROnOfHs',
        videoId: 'mAFoROnOfHs',
        whatYouWillLearn:
          'Manage each of your 5 portfolio projects cleanly in dedicated GitHub repositories ready for live client demos.',
      },
    ],
    lessons: [
      {
        id: 'les-8-1',
        moduleId: 'mod-8-projects',
        order: 1,
        title: 'How to Execute & Showcase Your 5 Capstone Projects',
        description:
          'Understand how the five projects progress in complexity and how to track your testing checklist in the Projects Workspace.',
        durationMinutes: 10,
        isFree: true,
        status: 'published',
        learningObjectives: [
          'Follow the 10-step professional delivery sequence on every project.',
          'Track testing checklists and build a live portfolio clients actually trust.',
        ],
        content: {
          summary:
            'Each project in Module 8 follows the exact 10-stage professional agency workflow. Open the Projects tab in the top navigation bar to explore every project brief, copyable AI prompts, and interactive testing checklists.',
          keyConcepts: [
            {
              term: 'Progressive Mastery',
              definition:
                'Moving deliberately from static business pages (Salon) → database forms (Restaurant) → content admin (School) → authenticated role-based dashboards (Management App) → independent capstone (Portfolio).',
            },
          ],
          diagramType: 'dev-lifecycle',
          takeaways: [
            'Never skip the testing checklist—real clients care most about reliability on their own phones.',
          ],
        },
      },
    ],
  },
];

export const INITIAL_PROJECTS: PracticalProject[] = [
  {
    id: 'proj-1-salon',
    order: 1,
    level: 'Beginner',
    title: 'Project 1: Barbing Salon Website',
    subtitle: 'Modern grooming studio site with services, pricing, about story, and booking enquiry.',
    imageUrl: '/src/assets/images/project_barbing_salon_1798072657440.jpg',
    brief:
      'Build a refined, mobile-responsive business website for a modern barbing salon ("Oak & Steel Grooming"). The owner wants local walk-in and busy professional clients to browse haircut packages, inspect grooming standards, find the studio address effortlessly, and submit a booking request.',
    learningObjectives: [
      'Translate a local service business brief into a clear 4-page structure.',
      'Direct Google Stitch and Google AI Studio to maintain cohesive luxury grooming visuals.',
      'Build and test a validated booking enquiry form with clear confirmation feedback.',
    ],
    clientRequirements: [
      'Homepage with clear grooming value proposition and prominent Book Appointment CTA.',
      'About page sharing studio story, hygiene standards, and master barbers.',
      'Services page with transparent pricing in Naira (Haircut, Beard Sculpt, VIP Grooming, Kids Cut).',
      'Contact page with studio address, opening hours, phone/WhatsApp info, and location guidance.',
      'Service enquiry / booking request form (name, phone, service, preferred date/time).',
      'Smooth mobile-responsive experience for clients booking from their phones.',
    ],
    websitePlanning: [
      'Map 4 top-level pages: Home, About, Services, Contact + Booking Drawer or Section.',
      'Keep navigation single-row with 1 clear "Book Appointment" button.',
      'Prepare real service names, realistic durations (30–60 mins), and honest pricing.',
    ],
    designDirection:
      'Warm architectural minimalism: crisp neutral light background with matte charcoal ink, subtle oak/brass accents, generous whitespace, and clear service tables with aligned Naira pricing.',
    aiPrompts: [
      {
        id: 'p1-prompt-1',
        title: 'Salon Layout & Pages Prompt',
        tool: 'Google AI Studio',
        useCase: 'Build the complete 4-page structure and booking form.',
        prompt: `Build a mobile-responsive website for Oak & Steel Barbing Salon with 4 clean sections/pages: Homepage, About, Services (with Naira pricing), and Contact + Booking Request form.
Keep the aesthetic calm, editorial, and uncluttered—neutral stone background, charcoal typography, and warm brass primary actions.
Ensure the booking request validates name, phone, selected service, and preferred time, and displays an immediate booking confirmation summary.`,
      },
    ],
    stepByStepImplementation: [
      'Draft the client brief and service price list in ChatGPT or Claude.',
      'Generate a clean desktop and mobile visual reference in Google Stitch.',
      'Build the navigation shell, hero, and Services page first in Google AI Studio.',
      'Add the About section, Contact info, and interactive Booking Request form.',
      'Test every form validation state and check layout at 375px mobile width.',
    ],
    testingChecklist: [
      'Homepage communicates what the salon offers and where it is located within 5 seconds.',
      'All navigation links work cleanly on both desktop and mobile menus.',
      'Services display clear Naira prices with aligned numerals.',
      'Booking form rejects empty required fields and confirms valid submissions.',
      'No horizontal overflow or cramped buttons on mobile screens.',
    ],
    deployment: [
      'Push verified project milestone to a dedicated GitHub repository.',
      'Deploy live preview URL and verify HTTPS works cleanly.',
      'Test booking submission on a real smartphone before client walkthrough.',
    ],
    finalDeliverables: [
      'Live deployed mobile-responsive salon website URL.',
      'Clean GitHub repository with project README.',
      '1-page client handover summary explaining how to update prices and hours.',
    ],
  },
  {
    id: 'proj-2-restaurant',
    order: 2,
    level: 'Intermediate',
    title: 'Project 2: Restaurant Website',
    subtitle: 'Full dining showcase with categorised menu, food gallery, and database-backed table reservations.',
    imageUrl: '/src/assets/images/project_restaurant_bistro_1798072658303.jpg',
    brief:
      'Create an appetizing, high-trust website for an upscale contemporary restaurant ("Zaria Table Bistro"). Diners must be able to filter menu categories, browse a crisp food gallery, read the culinary story, and submit real table reservations or takeaway order requests saved permanently to a database.',
    learningObjectives: [
      'Structure interactive category filtering for a multi-section restaurant menu.',
      'Connect a frontend reservation/order form to a backend API and PostgreSQL/Supabase table.',
      'Verify that submitted reservations persist safely across page refreshes.',
    ],
    clientRequirements: [
      'Homepage with hero culinary showcase, opening hours, and Reserve a Table CTA.',
      'Categorised Menu (Starters, Mains, Grills, Drinks, Desserts) with dietary tags and Naira prices.',
      'About section highlighting chef philosophy and sourcing.',
      'Food Gallery showcasing signature dishes cleanly across grid breakpoints.',
      'Contact information with address, reservation line, and hours.',
      'Order or table reservation request saved to a real database with server validation.',
    ],
    websitePlanning: [
      'Design two core data structures: menu_items (or static curated menu) and reservations (id, guest_name, phone, guests_count, date, time, notes, status).',
      'Plan smooth category filter tabs so diners never scroll through an endless wall of dishes.',
    ],
    designDirection:
      'Editorial hospitality: dark stoneware photography framed against clean off-white pages, refined serif or architectural display headings, scannable menu typography, and subtle warm amber accents.',
    aiPrompts: [
      {
        id: 'p2-prompt-1',
        title: 'Restaurant Database & Reservation Prompt',
        tool: 'Google AI Studio',
        useCase: 'Wire the backend reservation API and database persistence.',
        prompt: `Add a Table Reservation & Order Request backend endpoint for Zaria Table Bistro.
Store each reservation (guest name, phone, party size, date, time, special notes, status) in the database via a server-side API route.
Validate guest count (1-20), required contact details, and future date on the server. Return a clear reservation confirmation reference to the user.`,
      },
    ],
    stepByStepImplementation: [
      'Plan the menu categories and database table fields in Claude or ChatGPT.',
      'Create the visual direction in Google Stitch focusing on menu readability.',
      'Build Homepage, Filterable Menu, About, Food Gallery, and Contact sections.',
      'Connect the backend API and PostgreSQL/Supabase table for reservations.',
      'Verify new reservations persist in the database after reloading the browser.',
    ],
    testingChecklist: [
      'Menu category filter buttons switch dishes smoothly without page jump.',
      'Food gallery images load cleanly with consistent aspect ratios.',
      'Reservation form validates invalid guest counts or missing phone numbers.',
      'Submitted reservations are saved on the server and remain persisted after refresh.',
      'Private database keys remain strictly on the server.',
    ],
    deployment: [
      'Confirm `.env` database credentials are excluded from GitHub.',
      'Configure production environment variables in your hosting dashboard.',
      'Run a live end-to-end reservation test after deployment.',
    ],
    finalDeliverables: [
      'Live restaurant website with working database-backed reservations.',
      'Documented database schema for reservations/orders.',
      'GitHub repository and client usage notes.',
    ],
  },
  {
    id: 'proj-3-school',
    order: 3,
    level: 'Intermediate',
    title: 'Project 3: School Website',
    subtitle: 'Public institutional website paired with a protected Admin Dashboard for managing announcements and programmes.',
    imageUrl: '/src/assets/images/project_school_campus_1798072659147.jpg',
    brief:
      'Build a trustworthy institutional website for "Crescent Ridge Academy". Parents and prospective students need clear admissions guidance, academic programme details, and timely school announcements—while school administrators need a protected admin dashboard to publish and edit news without touching code.',
    learningObjectives: [
      'Architect a dual-audience platform: public parent portal + authenticated staff CMS.',
      'Protect admin content mutations with server-side authentication.',
      'Ensure newly published announcements appear immediately on the public site.',
    ],
    clientRequirements: [
      'Homepage communicating academic vision, key dates, and admissions CTA.',
      'About the school (mission, leadership, campus facilities).',
      'Academic programmes (Primary, Junior Secondary, Senior Secondary, STEM & Arts).',
      'Admissions information (process steps, requirements, enquiry form).',
      'News and announcements feed.',
      'Contact page with campus address and admissions office hours.',
      'Protected Admin Dashboard for creating, editing, and removing news and announcements.',
    ],
    websitePlanning: [
      'Separate public routes (Home, About, Programmes, Admissions, News, Contact) from protected Admin routes.',
      'Define the announcements table (id, title, category, summary, published_at, published).',
    ],
    designDirection:
      'Scholarly institutional clarity: crisp paper-white canvas, deep navy/slate ink, clean architectural grids, clear academic timelines, and calm cobalt primary actions.',
    aiPrompts: [
      {
        id: 'p3-prompt-1',
        title: 'School Admin Content Dashboard Prompt',
        tool: 'Google AI Studio',
        useCase: 'Implement authenticated staff management for school announcements.',
        prompt: `Create a protected Admin Dashboard for Crescent Ridge Academy allowing authenticated administrators to create, edit, and delete News & Announcements.
Enforce authentication on every server-side write route (POST, PUT, DELETE).
Public visitors can read published announcements on the News page, while unauthenticated requests to admin endpoints must be rejected with HTTP 401/403.`,
      },
    ],
    stepByStepImplementation: [
      'Outline public parent journeys and staff CMS permissions.',
      'Design the institutional homepage and admissions steps in Google Stitch.',
      'Build the 6 public pages with realistic academic content.',
      'Add server-side authentication and the Admin Announcements Dashboard.',
      'Test that unauthenticated visitors cannot modify announcements, while signed-in admins can publish live updates.',
    ],
    testingChecklist: [
      'Admissions steps and contact details are easy to find on mobile.',
      'Creating an announcement in the Admin Dashboard immediately updates the public News page.',
      'Editing and deleting announcements work reliably with confirmation.',
      'Direct API calls to admin endpoints without login are blocked by the server.',
      'All forms display clear validation and error states.',
    ],
    deployment: [
      'Set admin authentication secrets via hosting environment variables.',
      'Push final verified version to GitHub and deploy.',
      'Walk the school administrator through publishing their first live announcement.',
    ],
    finalDeliverables: [
      'Live school website + protected Admin CMS.',
      'Staff quick-start guide for publishing news and updating admissions dates.',
      'Clean GitHub repository.',
    ],
  },
  {
    id: 'proj-4-management',
    order: 4,
    level: 'Advanced',
    title: 'Project 4: Management Website',
    subtitle: 'Full-stack authenticated operations platform with database records, search, filters, RBAC, and data visualisation.',
    imageUrl: '/src/assets/images/project_management_workspace_1798072659391.jpg',
    brief:
      'Design and build a functional operations management web application (for example, an Inventory, Client Projects, or Staff Operations Manager). Users must register and sign in, manage structured records stored in a database, search and filter efficiently, experience role-based access controls, and review live visual analytics.',
    learningObjectives: [
      'Implement complete user registration, login, and role-based access control (Admin vs. Staff).',
      'Build real-time search, multi-criteria filtering, and full record CRUD against a database.',
      'Present live KPIs and visual charts derived accurately from real database records.',
    ],
    clientRequirements: [
      'User registration and login with secure server-side password/token verification.',
      'Role-based access controls (e.g., Admin can delete records and manage users; Staff can view/add records).',
      'Database-backed record creation, editing, status updates, and deletion.',
      'Fast search and category/status filtering.',
      'Clean Admin Dashboard with summary metrics and data visualisation charts.',
    ],
    websitePlanning: [
      'Define users table (id, name, email, role) and operations_records table (id, title, category, status, amount, assigned_to, created_at).',
      'Specify exact permissions matrix: who can view, create, edit, and delete each record.',
    ],
    designDirection:
      'Precision operational dashboard: sidebar navigation, crisp tabular numerals, high-legibility data tables, clean single-elevation cards, and semantic status labels paired with icons (never hue-only).',
    aiPrompts: [
      {
        id: 'p4-prompt-1',
        title: 'Role-Based Management App Specification',
        tool: 'Claude',
        useCase: 'Specify strict permissions and data visualisations before implementation.',
        prompt: `Plan the database schema, API routes, and RBAC permission matrix for a business Operations Management web application with two roles: Admin and Staff.
Include:
1. Secure auth routes (register, login, current user)
2. Records CRUD routes with search and status filtering
3. Analytics summary endpoint returning counts and totals for charts
4. Explicit server-side checks ensuring Staff cannot access Admin-only user management or delete actions.`,
      },
    ],
    stepByStepImplementation: [
      'Write the role permissions matrix and database schema first.',
      'Build authentication (register, sign in, sign out) and verify session handling.',
      'Implement database-backed record creation, editing, search, and filtering.',
      'Add live summary charts computed from actual database records.',
      'Audit every API route to verify role permissions are strictly enforced on the server.',
    ],
    testingChecklist: [
      'New users can register and sign in without exposing passwords or tokens in localStorage.',
      'Search and status filters return accurate database records.',
      'Charts and summary counts update immediately when records are created or updated.',
      'Staff accounts are denied Admin-only actions both in UI and on server endpoints.',
      'Tabular figures align cleanly in tables and summary cards.',
    ],
    deployment: [
      'Review `.env.example` and verify all secrets live in server environment settings.',
      'Commit tagged release to GitHub and deploy to production.',
      'Test both Admin and Staff accounts on the live deployed URL.',
    ],
    finalDeliverables: [
      'Live deployed Management Web Application.',
      'Role permissions documentation and database schema diagram.',
      'GitHub repository with deployment notes.',
    ],
  },
  {
    id: 'proj-5-portfolio',
    order: 5,
    level: 'Capstone',
    title: 'Final Project: Professional Portfolio Website',
    subtitle: 'Independently plan, design, build, and deploy your own agency-grade AI Web Builder portfolio.',
    brief:
      'Your graduation milestone: independently apply the entire AI-assisted website development workflow from blank page to live launch. Showcase your 4 completed course projects with clear case studies, explain your process to prospective clients, and include a working project enquiry form.',
    learningObjectives: [
      'Execute the complete end-to-end workflow independently without hand-holding.',
      'Present technical and business case studies that convert visitors into paying clients.',
      'Deploy a fast, custom-branded personal portfolio backed by GitHub version control.',
    ],
    clientRequirements: [
      'Distinct personal brand identity (not a generic template).',
      'Clear positioning statement explaining how you plan, design, and deliver websites.',
      'Case study showcase featuring Projects 1–4 with live links, goals, and outcomes.',
      'Clear Services & Process section explaining how clients work with you.',
      'Working Client Project Enquiry form with server-side storage or email notification.',
      'Custom metadata, clean mobile responsiveness, and fast load performance.',
    ],
    websitePlanning: [
      'Audit all 4 completed projects and write 3-line Problem → Process → Outcome summaries for each.',
      'Choose 1 clear primary CTA across the entire portfolio (e.g., "Start a Project").',
    ],
    designDirection:
      'Editorial personal studio: unmistakable typographic voice, disciplined 60-30-10 neutral palette, real screenshots of your completed projects, and zero vanity metrics or fake testimonials.',
    aiPrompts: [
      {
        id: 'p5-prompt-1',
        title: 'Independent Portfolio Architecture Prompt',
        tool: 'Google AI Studio',
        useCase: 'Kick off your custom portfolio after finishing your Stitch visual reference.',
        prompt: `Build my personal Professional Web Builder Portfolio website based on my attached planning brief and visual direction.
Include:
1. Editorial Hero introducing my name, focus, and primary Start a Project action
2. Selected Work showcasing my 4 case studies (Barbing Salon, Restaurant, School, Management App) with clickable case-study details
3. My 4-Step Delivery Process (Discovery, Design, Build & Verify, Launch)
4. Working Client Enquiry Form with validation and confirmation.
Keep the design crisp, authentic, mobile-responsive, and completely free of placeholder lorem ipsum.`,
      },
    ],
    stepByStepImplementation: [
      'Write your own personal brand positioning and case study notes.',
      'Design your unique layout reference in Google Stitch and critique it ruthlessly.',
      'Build iteratively in Google AI Studio, verifying desktop and mobile at every milestone.',
      'Connect your enquiry form to persistent storage or transactional email.',
      'Run a full pre-launch QA check and deploy to your live portfolio domain.',
    ],
    testingChecklist: [
      'Every project link and case study opens cleanly with zero broken images.',
      'Copy reads authentically in your own voice with zero placeholder text.',
      'Enquiry form works reliably on desktop and mobile.',
      'Page title, OpenGraph preview, and favicon/branding look sharp when shared on WhatsApp/LinkedIn.',
      'Code is safely committed to GitHub with zero exposed secrets.',
    ],
    deployment: [
      'Publish live portfolio to production hosting and connect your custom domain if available.',
      'Share your live URL in your student dashboard and with prospective clients.',
    ],
    finalDeliverables: [
      'Live deployed Professional Portfolio Website.',
      'Four documented case studies linked from your portfolio.',
      'Complete GitHub portfolio showcasing clean project structure.',
    ],
  },
];
