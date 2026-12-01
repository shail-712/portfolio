/**
 * Experience data layer (newest first).
 * `description` may be a string (rendered as a paragraph) or an array of
 * strings (rendered as bullet points).
 */
const experience = [
  {
    id: 'vfs-global',
    role: 'Software Development Intern',
    company: 'VFS Global',
    duration: 'Jun 2026 – Jul 2026',
    description: [
      'Engineered a reverse tax calculation REST API in Go covering 5 countries and 16 rule entries, enforcing effective-dated, cascading tax rules.',
      'Developed a Python/FastAPI LLM agent on a local model (Ollama) with 12 function-calling tools, and built 13+ TypeScript REST API endpoints for a React/Next.js financial adjustment platform.',
    ],
  },
  {
    id: 'mindgate-solutions',
    role: 'Software Development Intern',
    company: 'Mindgate Solutions',
    duration: 'Jun 2025 – Jul 2025',
    description: [
      'Developed a Java Spring Boot batch-processing engine running automated end-to-end tests across 24 CBDC/HDFC payment microservice endpoints (KYC, wallet onboarding, UPI transfers) in a single run.',
      'Built config-driven dynamic routing that maps the endpoints at runtime, plus field-level SHA-256 re-hash verification on every server response.',
    ],
  },
  {
    id: 'microdot-softwares',
    role: 'Software Development Intern',
    company: 'MicroDot Softwares',
    duration: 'Dec 2024 – Jan 2025',
    // [VERIFY] Your brief said "PHP/JS web portals", but your resume lists
    // JavaScript, Bootstrap and HTML/CSS with no PHP. Add PHP here if it applies.
    description: [
      'Shipped production web apps for a shipping-container sales client using JavaScript, Bootstrap and HTML/CSS.',
    ],
  },
];

export const getExperience = () => experience;
export default experience;
