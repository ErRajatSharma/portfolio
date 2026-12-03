// Saara content yahin edit karo — page isi file se render hota hai.
export const profile = {
  name: "Er. Rajat Sharma",
  firstName: "Rajat",
  role: "Backend Team Lead · AI Engineer",
  company: "uEngage",
  location: "Karnal, Haryana · India",
  status: "Open to opportunities",
  roles: ["Backend Team Lead", "AI & LLM Engineer", "System Designer", "API Architect"],
  intro:
    "8+ years building ordering, payments, delivery and healthcare systems with Node.js, PHP/Laravel, React, MongoDB and AWS — and now wiring LLMs, embeddings and prompt pipelines into the same production backends. I lead the team that keeps it all fast.",
  email: "rajatsharma012345@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" (file public/ folder mein daalo)
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rajat-sharma-23a83912b/" },
    // { label: "GitHub", href: "https://github.com/your-handle" },
  ],
};

export const stats = [
  { value: "8+", label: "years shipping backends" },
  { value: "1.75s → ~0", label: "serviceability API latency" },
  { value: "100+", label: "hospitals on products I built" },
  { value: "20+", label: "products & platforms shipped" },
];

export const about = [
  "I lead the backend team at uEngage, the platform behind direct online ordering and delivery for restaurant brands across India. In this space, backend issues show up fast: if checkout slows down or a delivery ETA is wrong, a customer notices within seconds.",
  "Before that I built hospital-management products serving 100+ hospitals, file storage, video-calling, gamified and CRM platforms — 20+ products across healthcare, commerce and education.",
  "Today I also work as an AI engineer: prompt engineering, embeddings and integrating LLMs into real backends — with the same rule as any other code: never ship what you can't explain.",
];

export const ai = {
  title: "LLMs, built like backend code.",
  intro:
    "Most AI demos break on real data. I treat models like any other dependency: typed inputs, measured outputs, fallbacks, and a backend that still works when the model doesn't.",
  pipeline: ["Your data", "Embeddings", "Vector search", "Prompt", "LLM", "Guardrails", "API"],
  capabilities: [
    {
      icon: "✍️",
      title: "Prompt engineering",
      body: "Structured prompts, few-shot examples and output schemas that give the same answer on the 1,000th call as the first.",
    },
    {
      icon: "🧭",
      title: "Embeddings & semantic search",
      body: "Turning menus, documents and records into vectors so users find what they mean, not just what they typed.",
    },
    {
      icon: "🔌",
      title: "LLMs in production APIs",
      body: "Integrating LLM models into existing PHP / Node.js services — with timeouts, caching, cost control and fallbacks.",
    },
    {
      icon: "⏱️",
      title: "Learning from data",
      body: "Built a kitchen-prep-time engine that learns per-item prep times from order history to drive live delivery ETAs.",
    },
    {
      icon: "🤖",
      title: "AI-assisted engineering",
      body: "Using AI daily for code, reviews and debugging — with a hard rule: never ship a line you can't explain.",
    },
  ],
};

export const wins = [
  {
    title: "1.75s → near-zero",
    body: "Redesigned delivery-zone lookups behind the core outlet-serviceability API — the call every order starts with.",
    tags: ["Performance", "MySQL", "Geo"],
  },
  {
    title: "Guaranteed-time delivery",
    body: "Built the backend for guaranteed delivery and live order tracking, with ETAs driven by real kitchen-prep time.",
    tags: ["Real-time", "ETA", "AWS SNS"],
  },
  {
    title: "Zones & rider allocation",
    body: "Designed delivery-zone and rider-allocation logic for multi-outlet restaurant brands.",
    tags: ["System design", "Logistics"],
  },
  {
    title: "Payments you can trust",
    body: "Shipped payment settlement reconciliation and a secure bcrypt password-hashing migration on live users.",
    tags: ["Payments", "Security"],
  },
  {
    title: "EXPLAIN or it didn't ship",
    body: "Introduced a team rule: every PR with a new or changed query includes its EXPLAIN output, catching slow queries before production.",
    tags: ["Code review", "Culture"],
  },
];

export const principles = [
  { title: "Clear decisions", body: "Pick a direction, write down why, move." },
  { title: "Honest reviews", body: "One good review comment teaches more than any doc." },
  { title: "Business first", body: "A team that understands the customer, not just the ticket." },
];

export const kitchen = [
  { emoji: "🍳", scene: "Orders come in faster than chefs can cook", concept: "Request queue" },
  { emoji: "🔪", scene: "Vegetables chopped before the rush", concept: "Caching" },
  { emoji: "👨‍🍳", scene: "One chef on grill, one on fries, one on desserts", concept: "Microservices" },
  { emoji: "📢", scene: "“2 minutes on table 5!”", concept: "Monitoring" },
  { emoji: "🔥", scene: "Grill breaks, switch to the backup pan", concept: "Failover" },
  { emoji: "🧑‍🍳", scene: "Head chef tastes, guides, fixes", concept: "Tech leadership" },
];

export const experience = [
  {
    company: "uEngage",
    role: "Backend Team Lead",
    period: "Jan 2026 — Present",
    place: "Chandigarh",
    points: [
      "Lead the backend team building uEngage's direct-ordering platform for restaurant brands across India",
      "Own backend architecture, API design and code reviews across ordering, payments and delivery",
      "Built guaranteed delivery, live order tracking and a learned kitchen-prep-time ETA engine",
      "Drive sprint planning and technical decisions, balancing speed with reliability",
    ],
  },
  {
    company: "Dazos",
    role: "Senior Software Engineer",
    period: "Jan 2025 — Nov 2025",
    place: "Noida",
    points: [
      "Built features across 3 hospital-management products (CakePHP, Laravel, Vtiger CRM) used by 100+ hospitals",
      "Integrated Alleva, Godenzia and Zoom API to automate lead-to-discharge workflows",
      "Built REST APIs for internal and client modules with 99.9% uptime",
      "Reworked insurance & billing modules, cutting claim processing time by 28%",
    ],
  },
  {
    company: "Mind Roots",
    role: "Software Developer → Senior Software Developer",
    period: "Nov 2020 — Dec 2024",
    place: "Chandigarh",
    points: [
      "Joined as Software Developer and was promoted to Senior Software Developer",
      "Shipped 15+ client products: file storage, video calling, gamified, HR, booking and CMS platforms",
      "Designed database structures and third-party integrations (Stripe, Square, ZOHO)",
      "Mentored junior developers, ran code reviews and owned client requirements end to end",
    ],
  },
  {
    company: "Vismaad",
    role: "Junior Web Application Developer",
    period: "Apr 2019 — Oct 2020",
    place: "Mohali",
    points: ["Built web apps and REST APIs with PHP, Laravel, CodeIgniter, Node.js and MySQL"],
  },
];

export const projects = [
  { title: "File Management Portal", body: "Google Drive-like: encrypted storage for 1GB+ files, sharing, permissions, real-time search.", metric: "1GB+ files", tags: ["Laravel", "Security"] },
  { title: "Multi-site CMS + HTML Games", body: "One backend serving many websites, with quizzes, leaderboards and analytics.", metric: "+35% delivery speed", tags: ["APIs", "Caching"] },
  { title: "School & College Meetup Portal", body: "Video-calling platform with scheduling, class management and dashboards.", metric: "5,000+ users", tags: ["RTC", "APIs"] },
  { title: "Talent & Learner Platform", body: "Courses, live training and secure RTC sessions with optimised signalling.", metric: "+40% stability", tags: ["WebRTC"] },
  { title: "Eco Challenge & Rewards", body: "Gamified portal awarding points, badges and ranks for eco-friendly actions.", metric: "+60% engagement", tags: ["Gamification"] },
  { title: "Employee Management System", body: "Attendance, leave, payroll, tasks and role-based access with automated reports.", metric: "−70% HR workload", tags: ["RBAC"] },
  { title: "Stock Management", body: "Inventory movement, purchase/sales tracking and analytics with smart validations.", metric: "−85% mismatches", tags: ["Analytics"] },
  { title: "Hotel Management System", body: "Bookings, check-in/out, billing, housekeeping and staff modules.", metric: "+45% efficiency", tags: ["Ops"] },
  { title: "Nanny Booking System", body: "Booking, scheduling and caregiver management with automated payments.", metric: "Stripe + Square", tags: ["Payments"] },
  { title: "ZOHO Inventory Sync", body: "Custom ZOHO APIs for product syncing and stock reconciliation.", metric: "ZOHO APIs", tags: ["Integration"] },
  { title: "Volunteer Matching Portal", body: "Auto-matches volunteers to tasks by location and skills.", metric: "Auto-assign", tags: ["Matching"] },
  { title: "Music App Backend", body: "Playlists, artists, subscriptions, payments and streaming APIs.", metric: "Streaming APIs", tags: ["Node.js"] },
];

// tone: "ai" = blue, "core" = amber, "ops" = green, "muted" = dimmed.
export const skills = [
  { group: "AI / LLM", tone: "ai", items: ["Prompt engineering", "LLM integration", "Embeddings", "Semantic search", "AI-assisted dev"] },
  { group: "Core stack", tone: "core", items: ["React", "Next.js", "Node.js", "NestJS", "MongoDB", "AWS"] },
  { group: "Backend", tone: "", items: ["Node.js", "NestJS", "Express.js", "PHP", "Laravel", "CodeIgniter", "CakePHP", "Vtiger CRM"] },
  { group: "DevOps & AWS", tone: "ops", items: ["EC2", "S3", "IAM", "CloudWatch", "SNS", "SQS", "Lambda", "RDS", "Route 53", "Linux", "Nginx", "Docker", "CI/CD", "Git / GitHub"] },
  { group: "Data", tone: "", items: ["MongoDB", "MySQL", "Redis", "MS SQL Server"] },
  { group: "APIs & Integrations", tone: "", items: ["REST APIs", "OSRM", "Google Distance Matrix", "Google Maps", "EMR APIs (Alleva)", "F&B POS & delivery APIs", "Stripe", "Square", "Zoom API", "ZOHO"] },
  { group: "Practice", tone: "", items: ["System design", "Query tuning", "Code review", "Agile", "Team leadership"] },
  { group: "Also worked with", tone: "muted", items: ["jQuery", "C/C++"] },
];

export const writing = [
  {
    hook: "AI made writing code cheap. It did not make understanding code cheap.",
    body: "Use AI every day. But never ship a line you can't explain.",
    tag: "#AI",
  },
  {
    hook: "The best system design lesson isn't in a book.",
    body: "It's in a busy restaurant kitchen on a Friday night. Build for Friday night.",
    tag: "#SystemDesign",
  },
  {
    hook: "Every bug that reaches production first passed through a code review.",
    body: "If your PR has a new or changed query, add the EXPLAIN result.",
    tag: "#CodeReview",
  },
];

export const recommendations = [
  {
    quote:
      "Rajat excels in problem-solving, delivering high-quality solutions, and leading projects effectively. His ability to collaborate with cross-functional teams and mentor others makes him an invaluable asset.",
    name: "Vinay Raheja",
    title: "Full-stack engineer · worked with Rajat",
  },
  {
    quote: "Rajat is hardworking, skilled in PHP as a backend developer, and has also worked with freelance firms as a MERN stack developer.",
    name: "Yug Tyagi",
    title: "SDE @ Zomato · studied together",
  },
];

export const education = {
  school: "Kurukshetra University",
  degree: "B.Tech, Computer Science",
  period: "2014 — 2018",
};
