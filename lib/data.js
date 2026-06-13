// Centralised mock data for the POC. No API calls — everything is hardcoded.

export const SCORECARD = [
  { key: "communication", label: "Communication", weight: 20 },
  { key: "technical", label: "Technical Skills", weight: 30 },
  { key: "experience", label: "Experience Match", weight: 25 },
  { key: "culture", label: "Culture Fit", weight: 15 },
  { key: "leadership", label: "Leadership Potential", weight: 10 },
];

export const ROLE = {
  title: "Senior Product Designer",
  department: "Design",
  seniority: "Senior",
  salary: "₦650,000 – ₦850,000 / month",
  location: "Lagos, Nigeria · Hybrid",
};

export const STATS = [
  { label: "Open Roles", value: "8", delta: "+2 this month", trend: "up" },
  { label: "Active Candidates", value: "214", delta: "+38 this week", trend: "up" },
  { label: "Interviews This Week", value: "12", delta: "4 today", trend: "flat" },
  { label: "Avg. Time to Hire", value: "18 days", delta: "−6 days", trend: "down" },
];

export const ACTIVE_JOBS = [
  { id: "spd", title: "Senior Product Designer", dept: "Design", applicants: 47, status: "Screening", stagePct: 55 },
  { id: "befe", title: "Backend Engineer (Go)", dept: "Engineering", applicants: 63, status: "Sourcing", stagePct: 20 },
  { id: "pm", title: "Product Manager", dept: "Product", applicants: 38, status: "Interviewing", stagePct: 80 },
  { id: "gm", title: "Growth Marketer", dept: "Marketing", applicants: 29, status: "Sourcing", stagePct: 15 },
];

const avatarColors = [
  "#0f65ef", "#7c3aed", "#0891b2", "#db2777", "#ea580c",
  "#16a34a", "#9333ea", "#0d9488", "#dc2626",
];

export function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function colorFor(name) {
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return avatarColors[sum % avatarColors.length];
}

export const CANDIDATES = [
  {
    id: "adaeze-obi",
    name: "Adaeze Obi",
    role: "Senior Product Designer",
    company: "Paystack",
    location: "Lagos, NG",
    email: "adaeze.obi@email.com",
    score: 91,
    band: "Strong Match",
    reason: "Strong portfolio in fintech, 5 yrs exp, meets all scorecard criteria.",
    tags: ["Figma", "Design Systems", "Research", "B2B", "Fintech"],
    stage: "Shortlisted",
    scores: { communication: 92, technical: 95, experience: 90, culture: 88, leadership: 84 },
    notes: [
      { author: "AI Screener", text: "Top of pipeline. Portfolio shows mature systems thinking and measurable impact." },
    ],
    comments: {
      communication: "Articulate case studies; clearly frames problem → outcome.",
      technical: "Advanced Figma/auto-layout, owns a 200+ component design system.",
      experience: "5 yrs in regulated fintech, exactly the domain we need.",
      culture: "Collaborative, mentions cross-functional rituals repeatedly.",
      leadership: "Has mentored 2 juniors; not yet a formal lead.",
    },
    summary:
      "Adaeze is a strong fit for this role because she pairs deep fintech domain knowledge with proven design-system ownership. Her work at Paystack maps directly onto our needs, and she consistently demonstrates outcome-driven thinking. Lowest signal is formal leadership, which is acceptable at this level.",
  },
  {
    id: "chidi-okafor",
    name: "Chidi Okafor",
    role: "Product Designer",
    company: "Flutterwave",
    location: "Lagos, NG",
    email: "chidi.okafor@email.com",
    score: 88,
    band: "Strong Match",
    reason: "Deep B2B SaaS experience, excellent systems thinking, slightly junior.",
    tags: ["Figma", "Prototyping", "SaaS", "Design Ops"],
    stage: "Shortlisted",
    scores: { communication: 86, technical: 90, experience: 85, culture: 90, leadership: 78 },
    comments: {
      communication: "Clear written communication, strong async habits.",
      technical: "Excellent prototyping; component-driven workflow.",
      experience: "4 yrs B2B SaaS, slightly below the senior bar.",
      culture: "Great culture signals, values-aligned.",
      leadership: "Individual contributor focus so far.",
    },
    summary:
      "Chidi brings exceptional B2B SaaS craft and design-ops maturity. A touch junior for the senior band, but trajectory is steep and culture signals are excellent.",
  },
  {
    id: "zainab-bello",
    name: "Zainab Bello",
    role: "Lead Product Designer",
    company: "Kuda",
    location: "Abuja, NG",
    email: "zainab.bello@email.com",
    score: 85,
    band: "Strong Match",
    reason: "Strong leadership and mentoring track record, less hands-on lately.",
    tags: ["Leadership", "Strategy", "Figma", "Fintech"],
    stage: "Interview",
    scores: { communication: 90, technical: 80, experience: 88, culture: 84, leadership: 95 },
    comments: {
      communication: "Outstanding stakeholder communication.",
      technical: "Solid, though less hands-on in the last 18 months.",
      experience: "6 yrs incl. team leadership in fintech.",
      culture: "Strong, values mentorship.",
      leadership: "Has led a 6-person design team.",
    },
    summary:
      "Zainab offers the strongest leadership profile in the pool with real fintech depth. Hands-on craft has cooled slightly, so probe execution during interview.",
  },
  {
    id: "tunde-bakare",
    name: "Tunde Bakare",
    role: "Senior UX Designer",
    company: "Interswitch",
    location: "Lagos, NG",
    email: "tunde.bakare@email.com",
    score: 81,
    band: "Good Match",
    reason: "Solid UX research depth, portfolio lighter on visual polish.",
    tags: ["UX Research", "Wireframing", "Accessibility"],
    stage: "AI Screened",
    scores: { communication: 84, technical: 76, experience: 82, culture: 80, leadership: 72 },
    comments: {
      communication: "Research storytelling is strong.",
      technical: "Visual/UI polish is lighter than peers.",
      experience: "Relevant, payments-adjacent.",
      culture: "Good signals.",
      leadership: "IC focused.",
    },
    summary:
      "Tunde is a research-led designer with strong UX rigor. Visual polish trails the top of the pool, so weigh against role emphasis.",
  },
  {
    id: "fatima-yusuf",
    name: "Fatima Yusuf",
    role: "Product Designer",
    company: "Cowrywise",
    location: "Remote, NG",
    email: "fatima.yusuf@email.com",
    score: 78,
    band: "Good Match",
    reason: "Promising generalist, fewer years than the senior bar requires.",
    tags: ["Figma", "Branding", "Mobile"],
    stage: "AI Screened",
    scores: { communication: 80, technical: 79, experience: 70, culture: 85, leadership: 70 },
    comments: {
      communication: "Friendly, clear.",
      technical: "Good mobile + brand range.",
      experience: "3 yrs — below senior bar.",
      culture: "Excellent.",
      leadership: "Early.",
    },
    summary:
      "Fatima is a promising generalist with strong mobile and brand range. Experience is below the senior bar; consider for a mid-level pipeline.",
  },
  {
    id: "emeka-nwosu",
    name: "Emeka Nwosu",
    role: "Senior Designer",
    company: "PiggyVest",
    location: "Lagos, NG",
    email: "emeka.nwosu@email.com",
    score: 74,
    band: "Possible",
    reason: "Relevant industry, portfolio depth unclear from CV alone.",
    tags: ["Figma", "Fintech", "Illustration"],
    stage: "AI Screened",
    scores: { communication: 75, technical: 74, experience: 76, culture: 72, leadership: 70 },
    comments: {
      communication: "Adequate.",
      technical: "Capable; needs portfolio review.",
      experience: "Right industry.",
      culture: "Neutral signals.",
      leadership: "IC.",
    },
    summary:
      "Emeka is in the right industry with relevant tenure, but the CV alone leaves portfolio depth unclear. Worth a quick screen before deciding.",
  },
  {
    id: "ngozi-eze",
    name: "Ngozi Eze",
    role: "UI Designer",
    company: "TeamApt",
    location: "Lagos, NG",
    email: "ngozi.eze@email.com",
    score: 67,
    band: "Possible",
    reason: "Strong visual craft, limited B2B/product depth for this role.",
    tags: ["UI", "Motion", "Visual Design"],
    stage: "AI Screened",
    scores: { communication: 70, technical: 78, experience: 60, culture: 68, leadership: 60 },
    comments: {
      communication: "Fine.",
      technical: "Strong pure-UI and motion.",
      experience: "Limited product/B2B depth.",
      culture: "Neutral.",
      leadership: "Early.",
    },
    summary:
      "Ngozi has standout visual and motion craft, but limited B2B product depth for a senior product role. Better suited to a brand/UI track.",
  },
];

export function getCandidate(id) {
  return CANDIDATES.find((c) => c.id === id) || CANDIDATES[0];
}

export const TOP_THREE = ["adaeze-obi", "chidi-okafor", "zainab-bello"];

// Interviewers for evaluation / decision room
export const INTERVIEWERS = [
  { id: "tosin", name: "Tosin Adeyemi", role: "Head of Design" },
  { id: "kemi", name: "Kemi Salami", role: "Engineering Lead" },
  { id: "david", name: "David Mensah", role: "VP Product" },
];

// Pre-recorded team scores for the decision room (1–5 per criterion)
export const TEAM_SCORES = {
  "adaeze-obi": {
    tosin: { communication: 5, technical: 5, experience: 5, culture: 4, leadership: 4 },
    kemi: { communication: 4, technical: 5, experience: 5, culture: 5, leadership: 4 },
    david: { communication: 5, technical: 4, experience: 5, culture: 4, leadership: 4 },
  },
  "chidi-okafor": {
    tosin: { communication: 4, technical: 5, experience: 4, culture: 5, leadership: 4 },
    kemi: { communication: 4, technical: 4, experience: 4, culture: 5, leadership: 3 },
    david: { communication: 4, technical: 4, experience: 4, culture: 4, leadership: 4 },
  },
  "zainab-bello": {
    tosin: { communication: 5, technical: 4, experience: 5, culture: 4, leadership: 5 },
    kemi: { communication: 5, technical: 3, experience: 4, culture: 4, leadership: 5 },
    david: { communication: 4, technical: 4, experience: 4, culture: 4, leadership: 5 },
  },
};

export const KANBAN = {
  Applied: { count: 47, items: [] },
  "AI Screened": {
    count: 47,
    items: ["tunde-bakare", "fatima-yusuf", "emeka-nwosu"],
  },
  Shortlisted: { count: 12, items: ["adaeze-obi", "chidi-okafor"] },
  Interview: { count: 5, items: ["zainab-bello"] },
  Decision: { count: 2, items: [] },
  Hired: { count: 0, items: [] },
};
