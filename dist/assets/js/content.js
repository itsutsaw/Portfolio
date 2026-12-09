/*
 * PORTFOLIO CONTENT
 * Edit this file to update projects, skills, experience, or education.
 * The page layout is generated automatically from this data.
 *
 * Anything still to be filled in is written as "[PLACEHOLDER: ...]".
 * Search this file for "PLACEHOLDER" to find them all.
 */
window.portfolioData = {
  // Skills shown in the scrolling ticker under the hero.
  ticker: [
    "Python", "LangChain", "FAISS", "RAG", "LLM APIs (Gemini)", "FastAPI", "Docker", "Streamlit",
    "Next.js", "TypeScript", "Kotlin", "Jetpack Compose", "Firebase", "C++",
  ],

  expertise: [
    {
      number: "01",
      title: "AI & LLM engineering",
      description: "RAG pipelines, document Q&A with verified citations, and multi-agent LLM systems, measured with evaluations and built to say “not found” instead of guessing.",
      skills: ["Python", "LangChain", "RAG", "FAISS", "Gemini API", "Evaluation", "Multi-agent systems"],
    },
    {
      number: "02",
      title: "Full-stack web",
      description: "The product around the model: APIs, authentication, databases, and responsive interfaces, deployed and usable.",
      skills: ["Next.js", "React", "TypeScript", "FastAPI", "REST APIs", "SQL"],
    },
    {
      number: "03",
      title: "Android",
      description: "Native Android apps delivered end to end for international clients, from requirements to release.",
      skills: ["Kotlin", "Jetpack Compose", "Firebase", "Java", "Android Studio"],
    },
    {
      number: "04",
      title: "Systems",
      description: "I understand what happens under the hood: networking, concurrency, and the operating system.",
      skills: ["C++", "C", "TCP/IP", "Socket programming", "Concurrency", "Linux"],
    },
  ],

  /*
   * PROJECTS
   * Order here is the order on the site. `featured: true` puts a project on the homepage.
   * media: { src, alt } shows an image or GIF. Until you have one, mediaPlaceholder shows a labelled slot.
   * Add `client: true` to a project built for a freelance client to show a "Client project" tag.
   */
  projects: [
    {
      id: "pagecite",
      title: "PageCite — Chat with your PDF",
      category: "ai-ml",
      categoryLabel: "AI/ML & Research",
      date: "October 2026 – December 2026",
      description: "A retrieval-augmented PDF question-answering app that returns short answers with verified quotes and page numbers, and says “Not found” instead of guessing.",
      highlights: ["Every quote is checked word-for-word against the cited page", "96.3% answer accuracy and 0 fabricated quotes on a 27-question labelled evaluation set", "Streamlit app, FastAPI service, Docker image, and 60 offline tests in CI"],
      technologies: ["Python", "LangChain", "FAISS", "Gemini API", "Streamlit", "FastAPI", "Docker"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: PageCite demo GIF or screenshot]",
      mediaAlt: "PageCite answering a question about a PDF, with the verified quote and page number shown under the answer",
      github: "https://github.com/itsutsaw/pdf-qa-assistant",
      live: "https://chat-from-pdf.streamlit.app/",
      caseStudy: "pagecite.html",
      featured: true,
    },
    {
      id: "fault-tolerant-llm",
      title: "Fault-Tolerant Multi-Agent LLM Systems",
      category: "ai-ml",
      categoryLabel: "M.Tech research",
      date: "August 2026 – Ongoing",
      description: "My own M.Tech research at IIT Bhubaneswar: I formulated a new optimization problem for minimum-cost multi-agent LLM topologies that keep completing tasks even when agents fail.",
      highlights: ["Original problem formulation that generalizes the Steiner Network problem", "Models dynamic, history-dependent token costs", "Interactive web-based topology visualizer that demonstrates the problem"],
      technologies: ["Python", "Multi-agent systems", "Graph optimization", "Reliability theory"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: topology visualizer screenshot or GIF]",
      mediaAlt: "Interactive topology visualizer showing a multi-agent LLM network that stays connected when agents fail",
      github: "https://github.com/itsutsaw/Fault-tolerence-topology-visualizer",
      live: null,
      livePlaceholder: "[PLACEHOLDER: live demo of the topology visualizer]",
      featured: true,
    },
    {
      id: "morfynx",
      title: "Morfynx",
      category: "web",
      categoryLabel: "Full-stack SaaS",
      date: "September 2026 – Ongoing",
      description: "A full-stack SaaS I built and deployed: signed-in users upload images or videos and transform and optimize them with Cloudinary’s AI-driven processing.",
      highlights: ["Authentication and protected routes with Clerk middleware", "Media pipeline: upload, transform, and optimize images and videos", "Deployed and live on Vercel"],
      technologies: ["Next.js", "TypeScript", "Cloudinary", "Clerk"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: Morfynx screenshot]",
      mediaAlt: "Morfynx dashboard with an uploaded image and its transformation options",
      github: "https://github.com/itsutsaw/AI-powered-saas",
      live: "https://morfynx.vercel.app/",
      featured: true,
    },
    {
      id: "p2p-chat",
      title: "Decentralized P2P Chat Application",
      category: "systems",
      categoryLabel: "Systems & Networking",
      date: "January 2026 – February 2026",
      description: "A decentralized chat application where every peer acts as both client and server while maintaining multiple TCP connections.",
      highlights: ["Single-threaded non-blocking I/O", "Private and broadcast messaging", "Peer discovery and connection management"],
      technologies: ["C++", "TCP/IP", "Socket programming", "Non-blocking I/O"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: terminal recording of peers chatting]",
      mediaAlt: "Terminal windows of several peers exchanging private and broadcast messages",
      github: "https://github.com/itsutsaw/P2p-chat",
      live: null,
      featured: true,
    },
    {
      id: "machine-failure-prediction",
      title: "Machine Failure Prediction",
      category: "ai-ml",
      categoryLabel: "AI/ML & Research",
      date: "November 2026",
      description: "An end-to-end predictive-maintenance pipeline on the AI4I 2020 dataset that ranks machines by failure risk so maintenance teams know what to inspect first.",
      highlights: ["Physics-based features lifted PR-AUC from 0.717 to 0.899", "Removed leaky failure-type columns and tuned the threshold for maintenance cost", "Catches 88% of failures; riskiest 5% of machines hold 88% of failures"],
      technologies: ["Python", "scikit-learn", "pandas", "Gradient boosting"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: precision-recall or risk-ranking chart]",
      mediaAlt: "Chart of machines ranked by predicted failure risk",
      github: "https://github.com/itsutsaw/machine-failure-prediction",
      live: null,
      featured: false,
    },
    {
      id: "customer-churn-prediction",
      title: "Customer Churn Prediction",
      category: "ai-ml",
      categoryLabel: "AI/ML & Research",
      date: "November 2026",
      description: "An end-to-end machine learning pipeline that predicts which telecom customers are likely to cancel, so a retention team knows who to contact first.",
      highlights: ["0.845 ROC-AUC and 0.79 recall on a held-out test set", "Leakage-free scikit-learn pipeline with cross-validated model comparison", "Top 20% riskiest customers contain over half of all churners"],
      technologies: ["Python", "scikit-learn", "pandas", "Gradient boosting"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: ROC curve or lift chart]",
      mediaAlt: "Chart showing how many churners are found in the riskiest customers",
      github: "https://github.com/itsutsaw/customer-churn-prediction",
      live: null,
      featured: false,
    },
    {
      id: "connection-manager",
      title: "Connections — Personal Connection Manager",
      category: "web",
      categoryLabel: "Web & SaaS",
      date: "November 2026",
      description: "A private, single-user web app for keeping a profile of each person you know, the conversations you have had with them, and what they like and dislike.",
      highlights: ["Google sign-in restricted to a single allowed account", "Conversation log with follow-ups, tags, and a dashboard", "Every query scoped per user; one-click JSON backup export"],
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind CSS"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: Connections dashboard screenshot]",
      mediaAlt: "Connections dashboard listing people, recent conversations, and follow-ups",
      github: "https://github.com/itsutsaw/connection-manager",
      live: null,
      featured: false,
    },
    {
      id: "simplescalar-scheduling",
      title: "FIFO and Critical-Path-Aware Scheduling",
      category: "systems",
      categoryLabel: "Computer Architecture",
      date: "August 2025 – September 2025",
      description: "A SimpleScalar scheduler modification implementing FIFO and critical-path-aware instruction scheduling in the sim-outorder module.",
      highlights: ["Redesigned RUU ready-queue handling", "Benchmarked across five SPEC-style workloads", "Measured IPC, latency, and simulation cycles"],
      technologies: ["C", "SimpleScalar", "Computer architecture", "Benchmarking"],
      media: null,
      mediaPlaceholder: "[PLACEHOLDER: benchmark results chart]",
      mediaAlt: "Chart comparing IPC and latency of the schedulers against the baseline",
      github: "https://github.com/itsutsaw/FIFO-and-Critical-Path-Aware-schduling",
      live: null,
      featured: false,
    },
  ],

  /*
   * CLIENT WORK (Android freelance)
   * Facts and quotes come only from the public Fiverr profile. No client names.
   * Fill in the placeholders when you have the details; add `media: { src, alt }` for a phone screenshot.
   */
  clientWork: {
    trustLine: ["10+ apps delivered", "24 orders", "4.9★", "clients in the US, Australia, Morocco and India"],
    cases: [
      {
        title: "Calendar app",
        client: "Fiverr client · India",
        need: "A well-designed, functional calendar app.",
        built: "[PLACEHOLDER: stack and key features]",
        delivered: "1 day",
        quote: "Had a great experience working with Utsaw. Delivered exactly what I needed—a well-designed and functional calendar app.",
        mediaPlaceholder: "[PLACEHOLDER: calendar app screenshot]",
        mediaAlt: "Calendar app month view on an Android phone",
        playStore: "[PLACEHOLDER: Play Store link, if published]",
      },
      {
        title: "[PLACEHOLDER: app name]",
        client: "Repeat Fiverr client · Australia",
        need: "[PLACEHOLDER: what the client needed]",
        built: "[PLACEHOLDER: stack and key features]",
        delivered: "3 days per order, across an ongoing collaboration",
        quote: "Excellent Service! Went above and beyond to help me with my project! Really impressed with his skills!!",
        mediaPlaceholder: "[PLACEHOLDER: app screenshot or screen recording]",
        mediaAlt: "[PLACEHOLDER: describe the screenshot]",
        playStore: "[PLACEHOLDER: Play Store link, if published]",
      },
      {
        title: "[PLACEHOLDER: app name]",
        client: "Fiverr client · Morocco",
        need: "[PLACEHOLDER: what the client needed]",
        built: "[PLACEHOLDER: stack and key features]",
        delivered: "1 day",
        quote: "I asked him to make me an app and he made it within an hour! Excellent dev with great communication",
        mediaPlaceholder: "[PLACEHOLDER: app screenshot or screen recording]",
        mediaAlt: "[PLACEHOLDER: describe the screenshot]",
        playStore: "[PLACEHOLDER: Play Store link, if published]",
      },
    ],
  },

  /*
   * FREELANCING
   * Numbers and quotes are copied from the public Fiverr profile.
   * Update them here when the profile changes.
   */
  freelance: {
    profileUrl: "https://www.fiverr.com/sunnyjaiswalwor",
    // Set to your booking link (for example a Cal.com page) to show the "Book a 15-min call" button.
    bookingUrl: null,
    stats: [
      { value: "4.9", suffix: "★", label: "Fiverr rating" },
      { value: "21", label: "Five-star reviews" },
      { value: "24", label: "Orders completed" },
    ],
    services: [
      {
        number: "01",
        title: "AI features",
        offer: "AI chatbot on your documents, with cited answers",
        description: "Chatbots and document Q&A that answer from your own data, show the source for every answer, and say “not found” instead of making things up.",
        skills: ["RAG", "LangChain", "LLM APIs", "Python", "FastAPI"],
      },
      {
        number: "02",
        title: "Web apps",
        offer: "Full-stack web app, deployed and ready to use",
        description: "Responsive web apps with authentication, APIs, and a database, deployed so your users can start right away.",
        skills: ["Next.js", "React", "TypeScript", "REST APIs"],
      },
      {
        number: "03",
        title: "Android apps",
        offer: "Native Android app, including Android apps with AI features",
        description: "Kotlin and Jetpack Compose apps with Firebase backends, from a single feature to a finished app, with in-app AI features when you need them.",
        skills: ["Kotlin", "Jetpack Compose", "Firebase", "Java"],
      },
    ],
    terms: "Pricing and timeline agreed per project, after a short chat about what you need.",
    // Ready-made gigs that visitors can order directly on Fiverr.
    gigs: [
      {
        title: "AI chatbot on your documents",
        description: "A chatbot that answers from your PDFs or docs with the source quote and page for every answer.",
        tag: "AI",
        url: null,
        urlPlaceholder: "[PLACEHOLDER: Fiverr gig link for an AI chatbot, if you create one]",
      },
      {
        title: "Android app in Kotlin and Jetpack Compose with Firebase",
        description: "A native Android app built in Kotlin and Jetpack Compose with a Firebase backend.",
        tag: "Android",
        url: "https://www.fiverr.com/sunnyjaiswalwor/make-a-simple-android-app",
      },
      {
        title: "Web development or web app developer",
        description: "A web app or website built to your requirements, or ongoing help as your web developer.",
        tag: "Web",
        url: "https://www.fiverr.com/sunnyjaiswalwor/android-app-development-or-be-your-app-developer",
      },
      {
        title: "Android app for notifications and notices",
        description: "An Android app that sends notifications and notices to your users.",
        tag: "Android",
        url: "https://www.fiverr.com/sunnyjaiswalwor/make-a-android-app-for-giving-notification-and-notice",
      },
    ],
    review: { quote: "Excellent code in record time! Thank you!", country: "United States" },
  },

  experience: [
    {
      title: "Freelance Software Engineer",
      organization: "Fiverr · Self-employed",
      date: "Feb 2023 – Present",
      bullets: [
        "Delivered 10+ production Android apps (Kotlin, Jetpack Compose, Firebase) for international clients, from requirements to release.",
        "4.9/5 rating across 24 orders.",
        "Owned scoping, client communication, and delivery end to end.",
      ],
    },
    {
      title: "Teaching Assistant — Operating Systems Lab",
      organization: "IIT Bhubaneswar",
      date: "Current",
      description: "Guide students through systems programming exercises and debugging, with feedback on assignments and problem-solving approaches.",
    },
  ],

  education: [
    {
      title: "M.Tech, Computer Science & Engineering",
      organization: "Indian Institute of Technology Bhubaneswar",
      date: "2025 – 2027",
      detail: "CPI: 8.00/10",
      notes: ["Thesis: Minimum-cost Fault-Tolerant Multi-Agent LLM Systems", "Supervisor: Dr. Joy Chandra Mukherjee"],
    },
    { title: "B.Tech, Computer Science & Engineering", organization: "Mahatma Gandhi Central University, Motihari", date: "2021 – 2025", detail: "CPI: 8.88/10" },
  ],

  skillGroups: [
    { title: "AI / LLM", items: ["Python", "LangChain", "RAG", "FAISS", "LLM APIs (Gemini)", "Evaluation", "Multi-agent systems"] },
    { title: "Backend & deployment", items: ["FastAPI", "REST APIs", "Docker", "SQL", "CI", "Vercel"] },
    { title: "Web", items: ["Next.js", "React", "TypeScript"] },
    { title: "Mobile", items: ["Kotlin", "Jetpack Compose", "Java", "Firebase", "Android Studio"] },
    { title: "Systems", items: ["C++", "C", "TCP/IP", "Socket programming", "Non-blocking I/O", "Concurrency", "Linux"] },
    { title: "Core CS", items: ["Operating systems", "DBMS", "Computer networks", "Computer architecture", "DSA"] },
  ],
};
