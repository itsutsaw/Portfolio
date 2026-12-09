/*
 * PORTFOLIO CONTENT
 * Edit this file to update projects, skills, experience, or education.
 * The page layout is generated automatically from this data.
 */
window.portfolioData = {
  expertise: [
    {
      number: "01",
      title: "Web development",
      description: "Responsive interfaces and full-stack applications built with modern web technologies.",
      skills: ["Next.js", "React", "TypeScript", "REST APIs", "SQL"],
    },
    {
      number: "02",
      title: "Systems engineering",
      description: "Networked and low-level software with attention to performance, concurrency, and reliability.",
      skills: ["C++", "C", "TCP/IP", "Socket programming", "Linux"],
    },
    {
      number: "03",
      title: "AI & ML research",
      description: "Researching reliable multi-agent LLM systems through graph optimization and topology design.",
      skills: ["Python", "Multi-agent systems", "LLM systems", "Graph optimization"],
    },
    {
      number: "04",
      title: "Android development",
      description: "Native Android applications delivered end-to-end from requirements to final implementation.",
      skills: ["Java", "Kotlin", "Android Studio"],
    },
  ],

  // Add `client: true` to a project built for a freelance client to show a "Client project" tag on its card.
  projects: [
    {
      id: "pagecite",
      title: "PageCite — Chat with your PDF",
      category: "ai-ml",
      categoryLabel: "AI/ML & Research",
      date: "October 2026 – December 2026",
      description: "A retrieval-augmented PDF question-answering app that returns short answers with verified quotes and page numbers, and says “Not found” instead of guessing.",
      highlights: ["Every quote is checked word-for-word against the cited page", "96.3% answer accuracy and 0% hallucination on a labelled evaluation set", "Streamlit app, FastAPI service, Docker image, and 60 offline tests in CI"],
      technologies: ["Python", "LangChain", "FAISS", "Gemini API", "Streamlit", "FastAPI", "Docker"],
      github: "https://github.com/itsutsaw/pdf-qa-assistant",
      live: "https://chat-from-pdf.streamlit.app/",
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
      github: "https://github.com/itsutsaw/connection-manager",
      live: null,
      featured: false,
    },
    {
      id: "morfynx",
      title: "Morfynx",
      category: "web",
      categoryLabel: "Web & SaaS",
      date: "September 2026 – Ongoing",
      description: "A web-based SaaS platform where authenticated users upload, transform, and optimize images or videos with Cloudinary’s AI-driven processing.",
      highlights: ["Secure authentication and protected routes with Clerk", "Image and video transformation workflow", "Deployed as a usable web application"],
      technologies: ["Next.js", "TypeScript", "Cloudinary", "Clerk"],
      github: "https://github.com/itsutsaw/AI-powered-saas",
      live: "https://morfynx.vercel.app/",
      featured: true,
    },
    {
      id: "fault-tolerant-llm",
      title: "Fault-Tolerant Multi-Agent LLM Systems",
      category: "ai-ml",
      categoryLabel: "AI/ML & Research",
      date: "August 2026 – Ongoing",
      description: "An M.Tech research project on minimum-cost multi-agent LLM topologies that continue completing tasks even when agents fail.",
      highlights: ["Generalizes the Steiner Network problem", "Models dynamic, history-dependent token costs", "Includes an interactive topology visualizer"],
      technologies: ["Python", "Multi-agent systems", "Graph optimization", "Reliability theory"],
      github: "https://github.com/itsutsaw/Fault-tolerence-topology-visualizer",
      live: null,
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
      github: "https://github.com/itsutsaw/P2p-chat",
      live: null,
      featured: true,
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
      github: "https://github.com/itsutsaw/FIFO-and-Critical-Path-Aware-schduling",
      live: null,
      featured: false,
    },
  ],

  /*
   * FREELANCING
   * Numbers and quotes are copied from the public Fiverr profile.
   * Update them here when the profile changes.
   */
  freelance: {
    profileUrl: "https://www.fiverr.com/sunnyjaiswalwor",
    stats: [
      { value: "4.9", suffix: "★", label: "Fiverr rating" },
      { value: "21", label: "Five-star reviews" },
      { value: "24", label: "Orders completed" },
    ],
    services: [
      {
        number: "01",
        title: "Android apps",
        description: "Native apps in Kotlin and Jetpack Compose with Firebase backends, from a single feature to a finished app.",
        skills: ["Kotlin", "Jetpack Compose", "Firebase", "Java"],
      },
      {
        number: "02",
        title: "Web apps",
        description: "Responsive full-stack web apps with authentication, APIs, and a database, deployed and ready to use.",
        skills: ["Next.js", "React", "MERN", "TypeScript"],
      },
      {
        number: "03",
        title: "AI features",
        description: "In-app chatbots and document Q&A that answer from your own data, with sources you can check.",
        skills: ["LLM APIs", "RAG", "LangChain", "Python"],
      },
    ],
    extra: "Also on Fiverr: 2D character animation videos.",
    reviews: [
      { quote: "Excellent code in record time! Thank you!", country: "United States" },
      { quote: "I asked him to make me an app and he made it within an hour!", country: "Morocco" },
      { quote: "Excellent Service! Went above and beyond to help me with my project!", country: "Australia" },
    ],
  },

  experience: [
    {
      title: "Freelance Developer",
      organization: "Fiverr · Self-employed",
      date: "2023 – Present",
      description: "Built and delivered more than ten native Android applications based on client requirements, including notification, breathing exercise, and technical calculator applications. 24 Fiverr orders completed with a 4.9/5 rating across 21 five-star reviews.",
    },
    {
      title: "Teaching Assistant — Operating Systems Lab",
      organization: "IIT Bhubaneswar",
      date: "Current",
      description: "Guide students through systems programming exercises and debugging, with feedback on assignments and problem-solving approaches.",
    },
  ],

  education: [
    { title: "M.Tech, Computer Science & Engineering", organization: "Indian Institute of Technology Bhubaneswar", date: "2025 – 2027", detail: "CPI: 8.00/10" },
    { title: "B.Tech, Computer Science & Engineering", organization: "Mahatma Gandhi Central University, Motihari", date: "2021 – 2025", detail: "CPI: 8.88/10" },
    { title: "Senior Secondary (XII)", organization: "M.S. College, Motihari", date: "2021", detail: "85.8%" },
    { title: "Matriculation (X)", organization: "Arya Vidyapith, Motihari", date: "2019", detail: "90.2%" },
  ],

  skillGroups: [
    { title: "Languages", items: ["C++", "C", "Python", "TypeScript", "SQL"] },
    { title: "Web development", items: ["Next.js", "React", "REST APIs"] },
    { title: "Networking & systems", items: ["TCP/IP", "Socket programming", "Non-blocking I/O", "Concurrency", "Linux"] },
    { title: "Core computer science", items: ["Data structures & algorithms", "Operating systems", "DBMS", "Computer networks", "OOP", "Computer architecture"] },
    { title: "Mobile & tools", items: ["Java", "Kotlin", "Android Studio", "Git"] },
    { title: "Problem solving", items: ["350+ DSA problems", "Trees", "Graphs", "Binary search", "Dynamic programming", "Complexity analysis"] },
  ],
};
