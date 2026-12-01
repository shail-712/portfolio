/**
 * Projects data layer
 * Schema defined in PRD v2.0
 * Each project follows: { id, title, description, techStack, githubLink, liveLink, image, category, featured }
 */

const projects = [
  {
    id: 'investment-research-assistant',
    title: 'Investment Research Assistant',
    description:
      'AI-powered research assistant that aggregates financial data, analyzes market trends, and generates investment insights using ML models and NLP.',
    techStack: ['Python', 'FastAPI', 'AWS Lambda', 'React', 'TensorFlow'],
    githubLink: 'https://github.com/shail-712/investment-research-assistant',
    liveLink: null,
    image: null,
    category: 'ML',
    featured: true,
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description:
      'This very portfolio — a modern, recruiter-focused site built with React + Vite, featuring dark mode, project filtering, and EmailJS contact integration.',
    techStack: ['React', 'Vite', 'Framer Motion', 'EmailJS'],
    githubLink: 'https://github.com/shail-712/portfolio',
    liveLink: null,
    image: null,
    category: 'Web',
    featured: false,
  },
];

/**
 * Get all projects
 * @returns {Array} All projects
 */
export const getAllProjects = () => projects;

/**
 * Get projects filtered by category
 * @param {string} category - 'All' | 'Web' | 'ML' | 'Other'
 * @returns {Array} Filtered projects
 */
export const getProjectsByCategory = (category) => {
  if (category === 'All') return projects;
  return projects.filter((p) => p.category === category);
};

/**
 * Get featured projects (for Home page)
 * @returns {Array} Featured projects only
 */
export const getFeaturedProjects = () =>
  projects.filter((p) => p.featured);

/**
 * Get a single project by its ID
 * @param {string} id - Project slug
 * @returns {Object|undefined} The project or undefined
 */
export const getProjectById = (id) =>
  projects.find((p) => p.id === id);

/**
 * Get all unique categories
 * @returns {string[]} ['All', ...unique categories]
 */
export const getCategories = () => {
  const cats = [...new Set(projects.map((p) => p.category))];
  return ['All', ...cats];
};

export default projects;
