/**
 * Projects data layer
 * Schema: { id, order, title, tagline, description, techStack, githubLink, liveLink, image, category, featured }
 *
 * - `order` sets the display position (1 = first). Every list below is sorted by it,
 *   so the order never depends on array position or any other field.
 * - `tagline` is the one-line summary shown on the card; `description` is shown in the modal.
 * - `image: null` shows the card's initials placeholder (no screenshot committed in that repo).
 */

const projects = [
  {
    id: 'altinvest',
    order: 1,
    title: 'AltInvest',
    tagline: 'Crypto and NFT analytics platform that rates each asset with one combined AAI score.',
    description:
      'AltInvest is a final-year team project: an analytics platform for crypto and blue-chip NFT collections that combines price prediction, news sentiment and risk into one Alternative Asset Index (AAI) score per asset. An ML number is only served if it beat a simple baseline on held-out data; otherwise the baseline is served and the app says so. I built the ML side: feature and label pipelines with leakage tests, a walk-forward evaluation harness, the price, direction and risk models, the NFT data pipeline and fair-value model, and the ML serving API, plus the asset and NFT collection pages that display them.',
    techStack: ['Python', 'FastAPI', 'LightGBM', 'scikit-learn', 'PyTorch', 'React', 'MongoDB', 'Docker'],
    githubLink: 'https://github.com/shayaanamir/AltInvest',
    liveLink: null,
    image: '/projects/altinvest.webp',
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'research-desk',
    order: 2,
    title: 'Research Desk',
    tagline: 'AI stock research assistant where every number and claim cites its source.',
    description:
      'Research Desk answers questions about a stock with a short answer in which every number and claim cites its source: a live quote, a news headline or a passage from an SEC filing. Quick mode runs the tools a question needs in parallel and makes one Gemini call; Deep mode has a Gemini supervisor send the question to market, news and filings specialists, and a fact-checker checks every number in the final answer against their evidence. It runs serverless on AWS (Lambda, API Gateway, DynamoDB, S3, EventBridge, SQS, SNS), with a Watchdog that sends a Telegram alert when a watchlist stock moves 3% or more. The live demo needs an access code.',
    techStack: ['Python', 'Gemini API', 'AWS Lambda', 'DynamoDB', 'AWS SAM', 'FAISS', 'Streamlit'],
    githubLink: 'https://github.com/shail-712/research-desk',
    liveLink: 'https://research-desk-pnivvnmyzvtsqizfwgbxuz.streamlit.app/',
    image: null, // placeholder: no screenshot in the repo
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'flood-alert-system',
    order: 3,
    title: 'Flood Alert System',
    tagline: 'MERN dashboard to help communities monitor, prepare for and respond to floods.',
    description:
      'A team-built MERN app that brings live weather and rainfall data, nearby shelters, flood alerts and community damage reports into one dashboard. I built the Home dashboard with its Leaflet map, the Shelters page with search, filters and a map, the damage-report page, the About and Help pages and the rainfall risk-zone chart, plus the recent-alerts feature and the backend damage-report endpoints.',
    techStack: ['React', 'Vite', 'Leaflet', 'Node.js', 'Express', 'MongoDB', 'Open-Meteo API'],
    githubLink: 'https://github.com/shayaanamir/flood-alert-system',
    liveLink: 'https://flood-alert-system-dkru.onrender.com',
    image: null, // placeholder: no screenshot in the repo
    category: 'Web',
    featured: true,
  },
  {
    id: 'civintel',
    order: 4,
    title: 'civINTEL',
    tagline: 'Real-time civic issue intelligence platform for the Mumbai Metropolitan Region.',
    description:
      'civINTEL is a team-built, microservice-based platform that aggregates, clusters and visualises urban issue reports from social media, citizen Telegram submissions and simulated IVR calls. I built civicbot, the citizen-facing intake service: a Telegram bot that accepts text or photo complaints, Gemini Vision to classify the issue from a photo, Cloudinary image storage, a node-cron SLA engine that flags complaints past their deadline, IVR call webhooks and a React complaints dashboard. I also restructured the repo into separate services.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Telegram Bot API', 'Cloudinary'],
    githubLink: null, // repo is private
    liveLink: null,
    image: '/projects/civintel.webp',
    category: 'Web',
    featured: false,
  },
  {
    id: 'coldstart',
    order: 5,
    title: 'coldstart',
    tagline: 'Multi-agent AI that maps your career DNA, finds where you fit and drafts the pitch.',
    description:
      "coldstart was built by a team of four during KJSCE Codecell HackX '26. It builds a \"Career DNA\" profile from a candidate's skills, interests and experience, scores job and startup opportunities against it, and generates tailored outreach. I built the LLM skill matching and opportunity generation, the opportunities and opportunity-detail pages, target selection and contact-plan generation, the networking, pitch and multi-channel outreach message generators, and the outreach hub dashboard with its backend controllers.",
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'OpenAI SDK'],
    githubLink: 'https://github.com/ritzardous/hackx-main',
    liveLink: null,
    image: '/projects/coldstart.webp',
    category: 'AI/ML',
    featured: false,
  },
  {
    id: 'learnwise',
    order: 6,
    title: 'LearnWise',
    tagline: 'iOS app that turns a topic and skill level into curated resources and a learning roadmap.',
    description:
      'LearnWise is a SwiftUI app: enter a topic, your skill level and an optional goal, and Gemini recommends YouTube videos, PDFs, courses, LeetCode problems and notes, which it can arrange into a step-by-step roadmap you save and track. Gemini returns structured JSON, and AI-suggested links are only used if they are HTTPS and on a trusted domain. With no network, API key or quota, it falls back to an offline catalog and an optional Core ML topic classifier.',
    techStack: ['Swift', 'SwiftUI', 'SwiftData', 'Gemini API', 'Core ML'],
    githubLink: 'https://github.com/shail-712/LearnWise',
    liveLink: null,
    image: null, // placeholder: README links screenshots that are not committed
    category: 'Mobile',
    featured: false,
  },
  {
    id: 'truth-weaver',
    order: 7,
    title: 'Truth Weaver',
    tagline: 'Multi-agent system that fact-checks LLM output against real-world sources.',
    description:
      'Truth Weaver (Project Helo) is a multi-agent AI system for fact verification and hallucination detection. It extracts claims from LLM-generated content and cross-references them against Wikipedia, arXiv, Open Library and DuckDuckGo search, using the ReAct pattern for tool use. It falls back from Groq (Llama 3.3 70B) to Google Gemini and logs each session\'s agent trace.',
    techStack: ['Python', 'FastAPI', 'LangChain', 'Groq', 'Gemini API', 'React', 'TypeScript'],
    githubLink: 'https://github.com/ShounakShelke/Project-Helo-Hallucination-Aware-Agent',
    liveLink: null,
    image: null, // placeholder: no screenshot in the repo
    category: 'AI/ML',
    featured: false,
  },
  {
    id: 'logic-lens',
    order: 8,
    title: 'LogicLens',
    tagline: 'Debug your thinking before you debug your code.',
    // [VERIFY] The repo README is only the demo URL, so this overview comes from the app's code.
    description:
      'LogicLens is a practice app for coding problems: you explain your approach in text or by voice, and an LLM (via Groq) analyses the reasoning, breaking it into logic steps and flagging missed edge cases. It has a timed practice mode, an AI interviewer mode and a stats view of past sessions.',
    techStack: ['Expo', 'React Native', 'TypeScript', 'Groq'],
    githubLink: 'https://github.com/shail-712/logic-lens',
    liveLink: 'https://logic-lens-beige.vercel.app/',
    image: null, // placeholder: no screenshot in the repo
    category: 'AI/ML',
    featured: false,
  },
  {
    id: 'filmsphere',
    order: 9,
    title: 'FilmSphere',
    tagline: 'Social movie tracker: discover films, keep a watchlist, review and follow friends.',
    description:
      "FilmSphere is a Flutter and Firebase app, built as a team project for K.J. Somaiya's Honors in Mobile & Software App Development programme, for discovering films from TMDB, tracking a watchlist, writing reviews and seeing what the people you follow are watching. I built the initial app scaffold and UI prototype (models, navigation and the first versions of the main screens), the browse screen with infinite-scroll pagination, and the movie-detail screen with its Firestore service for list status, favourites, personal scores and a friends-activity panel.",
    techStack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'TMDB API'],
    githubLink: 'https://github.com/shail-712/film_sphere',
    liveLink: null,
    image: null, // placeholder: README links screenshots that are not committed
    category: 'Mobile',
    featured: false,
  },
  {
    id: 'pixellab',
    order: 10,
    title: 'PixelLab',
    tagline: 'Flask image-processing studio shipped through a Docker and GitHub Actions pipeline.',
    description:
      'PixelLab is a Flask web app for uploading an image, applying one of six operations (grayscale, blur, sharpen, edge detection, brightness, sepia) and downloading the result, packaged with Docker and published to GitHub Container Registry by GitHub Actions. My part was the CI/CD pipeline: a Docker build and smoke-test job on pull requests that must pass before an image is published, and a Trivy vulnerability scan, which led to upgrading Pillow to fix the critical CVEs it found.',
    techStack: ['Python', 'Flask', 'Pillow', 'pytest', 'Docker', 'GitHub Actions'],
    githubLink: 'https://github.com/san-cha/PixelLab',
    liveLink: null,
    image: null, // placeholder: no screenshot in the repo
    category: 'DevOps',
    featured: false,
  },
];

const byOrder = (a, b) => a.order - b.order;
const ordered = [...projects].sort(byOrder);

/**
 * Get all projects, in display order
 * @returns {Array} All projects
 */
export const getAllProjects = () => ordered;

/**
 * Get projects filtered by category, in display order
 * @param {string} category - 'All' or a category from getCategories()
 * @returns {Array} Filtered projects
 */
export const getProjectsByCategory = (category) => {
  if (category === 'All') return ordered;
  return ordered.filter((p) => p.category === category);
};

/**
 * Get featured projects (for Home page), in display order
 * @returns {Array} Featured projects only
 */
export const getFeaturedProjects = () =>
  ordered.filter((p) => p.featured);

/**
 * Get a single project by its ID
 * @param {string} id - Project slug
 * @returns {Object|undefined} The project or undefined
 */
export const getProjectById = (id) =>
  projects.find((p) => p.id === id);

/**
 * Get all unique categories, in order of first appearance
 * @returns {string[]} ['All', ...unique categories]
 */
export const getCategories = () => {
  const cats = [...new Set(ordered.map((p) => p.category))];
  return ['All', ...cats];
};

export default ordered;
