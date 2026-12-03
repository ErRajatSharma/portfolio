// Saara content yahin edit karo — page isi file se render hota hai.
export const profile = {
  name: "Rajat Sharma",
  firstName: "Rajat",
  role: "Backend Team Lead · AI Engineer",
  company: "uEngage",
  location: "Karnal, Haryana · India",
  status: "Open to opportunities",
  headline: "I build backends that hold up on Friday night.",
  intro:
    "7+ years turning PHP, Node.js and SQL into ordering, payments and delivery systems that real customers depend on — now bringing LLMs into those products, and leading the team that keeps it all fast.",
  email: "you@example.com", // TODO: apna email daalo
  resumeUrl: "", // e.g. "/resume.pdf" (file public/ folder mein daalo)
  links: [
    { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" }, // TODO
    { label: "GitHub", href: "https://github.com/your-handle" }, // TODO
  ],
};

export const stats = [
  { value: "7+", label: "years shipping backends" },
  { value: "1.75s → ~0", label: "serviceability API latency" },
  { value: "4", label: "teams, junior dev to lead" },
  { value: "1,600+", label: "engineers follow my writing" },
];

export const about = [
  "I lead the backend team at uEngage, the platform behind direct online ordering and delivery for restaurant brands across India. In this space, backend issues show up fast: if checkout slows down or a delivery ETA is wrong, a customer notices within seconds.",
  "I've grown from building PHP/Laravel apps to owning the architecture of ordering, payments and delivery systems — with stops in hospital management, file storage and gamified apps along the way.",
  "Lately I work as an AI engineer too: prompt engineering, embeddings and integrating LLMs into real backends — with the same rule as any other code: never ship what you can't explain.",
];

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
      "Lead the backend team building uEngage's direct-ordering platform for restaurants",
      "Own backend architecture, API design and code reviews across core services",
      "Drive sprint planning and technical decisions, balancing speed with reliability",
    ],
  },
  {
    company: "Dazos",
    role: "Senior Software Engineer",
    period: "Jan 2025 — Nov 2025",
    place: "Noida",
    points: [
      "Built and maintained backend features and APIs in PHP, with React on the frontend",
      "Improved performance and code quality across core modules",
    ],
  },
  {
    company: "Mind Roots",
    role: "Senior Software Developer",
    period: "Nov 2020 — Dec 2024",
    place: "Chandigarh",
    points: [
      "Built hospital management and file storage products in PHP, C/C++ and MySQL",
      "Grew from developer to senior; mentored juniors and worked directly with clients",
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

export const skills = [
  { group: "Languages", items: ["PHP", "JavaScript", "Node.js", "SQL", "C/C++"] },
  { group: "Frameworks", items: ["Laravel", "CodeIgniter", "React"] },
  { group: "AI / LLM", items: ["Prompt engineering", "LLM integration", "Embeddings", "Semantic search", "AI-assisted dev"] },
  { group: "Data", items: ["MySQL", "MongoDB", "Redis"] },
  { group: "Platform", items: ["AWS SNS", "REST APIs", "Git"] },
  { group: "Practice", items: ["System design", "Query tuning", "Code review", "Team leadership"] },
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
  degree: "B.Tech, Computer & Information Sciences",
  period: "2014 — 2018",
};
