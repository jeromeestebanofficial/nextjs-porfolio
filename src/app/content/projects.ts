export type Project = {
  slug: string;
  name: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  repoVisibility: "public" | "private";
  repoUrl?: string;
  websiteUrl?: string;
  privateNote?: string;
  images?: string[];
  proofUrl?: string;
  proofLabel?: string;
  testingUrl?: string;
};

const folder = (dir: string, files: string[]) =>
  files.map((file) => `/${dir}/${encodeURIComponent(file)}`);

const CLAW_IMAGES = folder("claw", [
  "Dashboard Page (Admin Side Only).png",
  "Live Monitoring Page (Bettors View).png",
  "Event Matches Page.png",
  "Create Match Page.png",
  "Accept Bet Page.png",
  "Payout Page.png",
  "Print Receipt.png",
  "Remittance Page.png",
  "Report Generator Page.png",
  "Request Credit Page.png",
  "Send User Credit Modal.png",
  "User Credit Management.png",
  "Cancel Bet Page.png",
  "Void Page.png",
  "Event Management Page.png",
  "User Management Page.png",
  "Role and Permission Management.png",
  "Profile Management.png",
  "Settings Page.png",
  "About Page.png",
  "Login Page.png",
]);

const TEACH_RATER_IMAGES = folder("teachRater", [
  "AI Generate Feedback Results (Evaluation Result).png",
  "AI Generate Feedback Results 2 (Evaluation Result).png",
  "Evaluation Results.png",
  "Teacher Evaluation Form Page (Student Side).png",
  "Teacher Evaluation Page (Student Side).png",
  "Review Assessment Page (Student Side).png",
  "Peer Evaluation Page (Teacher Side).png",
  "Evaluation Category Management.png",
  "Evaluation Question Management.png",
  "Enrollment Management.png",
  "Semester Management.png",
  "Subject Management.png",
  "User Management.png",
  "Report Page.png",
  "Notification.png",
  "Profile Page.png",
  "Update Account Details Page.png",
  "Update Account Level Page.png",
  "Update Personal Detail Page.png",
  "Login Page.png",
]);

const HEALTH_NUT_IMAGES = folder("healthNut", [
  "Home Screen Section 1.png",
  "Home Screen Section 2.png",
  "Home Screen Section 3.png",
  "Home Screen Section 4.png",
  "Home Screen Section 5.png",
  "Home Screen Section 6.png",
  "Home Screen Section 7.png",
  "BMI Calculator Page.png",
  "BMI Result Page.png",
  "BMI Record Page.png",
  "Calorie Food Selector Page.png",
  "Sugar Level Page.png",
  "Health Blood Sugar Result Page.png",
  "Meal Pattern Page (Admin Side).png",
  "Add Food list Page (Admin Side).png",
  "Account Management Page.png",
  "Profile Page.png",
]);

const DIGIDINING_IMAGES = [3, 4, 5, 6, 7, 8, 9, 10, 1, 2].map(
  (n) => `/digidining/Screenshot_${n}.png`,
);

export const PROJECTS: Project[] = [
  {
    slug: "tuluyan",
    name: "Tuluyan",
    title: "Boarding house and bedspace finder",
    kind: "Student housing marketplace",
    description:
      "A boarding house and bedspace finder for students in the Philippines. Browse listings near a school or city and filter by budget.",
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/tuluyan",
    websiteUrl: "https://tuluyan-two.vercel.app/",
    images: ["/projects/tuluyan.webp"],
  },
  {
    slug: "digidining",
    name: "DigiDining",
    title: "Restaurant management platform",
    kind: "SaaS restaurant POS",
    description:
      "A restaurant SaaS with a real-time point of sale, a live floor view of every table, and a mobile menu guests order from at the table.",
    tags: ["SvelteKit", "Laravel", "Tailwind", "MySQL", "Redis", "Docker"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/digi-dining",
    images: DIGIDINING_IMAGES,
  },
  {
    slug: "teachrater",
    name: "TeachRater",
    title: "Teacher evaluation system",
    kind: "AI-assisted evaluation platform",
    description:
      "Student and peer evaluations for a college, with AI-written feedback that turns scores into strengths, areas to improve and recommendations.",
    tags: ["Laravel", "OpenAI API", "HTML", "CSS", "JavaScript"],
    repoVisibility: "private",
    websiteUrl: "https://evaluation.holycross.edu.ph",
    privateNote: "Private (client repository)",
    proofUrl:
      "https://news.holycross.edu.ph/empowering-voices-enhancing-quality-hcc-opens-student-teacher-evaluations-for-ay-2025-2026/",
    proofLabel: "Read the announcement",
    images: TEACH_RATER_IMAGES,
  },
  {
    slug: "claw",
    name: "Claw",
    title: "Local arena wagering system",
    kind: "Betting management system",
    description:
      "Event, match, payout and credit management with real-time updates for bettors and staff. It doubled the arena's operating efficiency.",
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "WebSockets"],
    repoVisibility: "private",
    websiteUrl: "https://claw-main-lnj1oh.free.laravel.cloud",
    privateNote: "Private (client repository)",
    images: CLAW_IMAGES,
  },
  {
    slug: "healthnut",
    name: "HealthNut",
    title: "Health and nutrition management",
    kind: "Capstone project, 2019",
    description:
      "A health tracker with a BMI calculator, blood sugar records, calorie-based food selection and meal patterns managed by an admin.",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    repoVisibility: "private",
    privateNote: "Private repository",
    images: HEALTH_NUT_IMAGES,
  },
  {
    slug: "dayboard",
    name: "Dayboard",
    title: "Day planner app",
    kind: "Flutter day planner · Closed testing",
    description: "A personal app for planning tasks on a daily timeline, with Clara, a chat and voice assistant.",
    tags: ["Flutter", "Dart", "Firebase", "SQLite"],
    repoVisibility: "private",
    privateNote: "Private repository",
    websiteUrl: "https://dayboard.web.app/",
    proofUrl: "https://www.facebook.com/profile.php?id=61597643122091",
    proofLabel: "Facebook",
    testingUrl: "https://play.google.com/apps/testing/com.jerome.dayboard",
  },
  {
    slug: "snhs",
    name: "SNHS",
    title: "Sibul National High School portal",
    kind: "School website and reports portal",
    description: "A school reports portal with role-based access and virus-scanned uploads.",
    tags: ["Laravel", "Inertia", "React", "Tailwind", "MySQL", "Docker"], websiteUrl: "https://snhs-production-elaiwt.laravel.cloud", images: ["/projects/snhs.svg"],
    repoVisibility: "private",
    privateNote: "Private repository",
  },
  {
    slug: "x-cleaner",
    name: "X Cleaner",
    title: "Post and like deleter",
    kind: "Chrome extension",
    description: "A Chrome extension that bulk-deletes your own posts and likes.",
    tags: ["JavaScript", "Chrome Extension", "Manifest V3"],
    repoVisibility: "private",
    privateNote: "Local project, not published",
  },
  {
    slug: "estatein",
    name: "Estatein",
    title: "Real estate WordPress theme",
    kind: "WordPress theme",
    description: "A custom WordPress theme for real estate listings.",
    tags: ["WordPress", "PHP", "CSS", "HTML", "JavaScript"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/real-estate-wordpress-theme",
    websiteUrl: "https://real-state-theme.42web.io",
  },
  {
    slug: "pyrotechnics",
    name: "Pyrotechnics",
    title: "Pyrotechnics company website",
    kind: "Marketing site",
    description: "A minimal site for a pyrotechnics and lighting firm.",
    tags: ["Next.js", "HTML", "CSS", "Tailwind"],
    repoVisibility: "private",
    websiteUrl: "https://pyrotechnics.vercel.app/",
    privateNote: "Private (for sale)",
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    title: "This website",
    kind: "Personal portfolio",
    description: "The site you are reading, built with Next.js.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/nextjs-portfolio",
    websiteUrl: "https://estebanjerome.vercel.app/",
  },
];

export const FEATURED = PROJECTS.filter((p) => p.images?.length);
export const MORE = PROJECTS.filter((p) => !p.images?.length);

/** "Accept%20Bet%20Page.png" -> "Accept bet page" */
export function screenLabel(src: string) {
  const file = decodeURIComponent(src.split("/").pop() ?? "");
  const base = file.replace(/\.[a-z]+$/i, "").replace(/_/g, " ");
  return base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();
}

export const CONTACT = {
  email: "jeromesteban.dev@gmail.com",
  github: "https://github.com/jeromeestebanofficial",
  linkedin: "https://www.linkedin.com/in/jeromeestebanofficial/",
  timezone: "GMT+8",
};

export const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;
