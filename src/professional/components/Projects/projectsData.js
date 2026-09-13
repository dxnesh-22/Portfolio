/**
 * Structured project catalog data for Dinesh N.'s portfolio
 */
const clueboxThumb = '/assets/professional/projects/cluebox-thumbnail.png';
const readmeThumb = '/assets/professional/projects/readme-thumbnail.png';
const hungersyncThumb = '/assets/professional/projects/hungersync-thumbnail.png';

export const PROJECT_CATEGORIES = [
  'All Projects',
  'Web Development',
  'AI / ML',
  'Data',
  'Other'
];

export const PROJECTS = [
  {
    id: 'cluebox',
    number: '#01',
    title: 'ClueBox',
    subtitle: 'Campus Lost & Found Portal',
    iconType: 'box',
    description: 'A web portal for students to report and recover misplaced campus items. Enables user authentication, item categorization, search/filter, and direct communication between finders and owners.',
    image: clueboxThumb,
    categories: ['Web Development'],
    technologies: ['HTML', 'CSS', 'Flask', 'MySQL'],
    projectUrl: 'https://github.com/dxnesh-22/Cluebox',
    githubUrl: 'https://github.com/dxnesh-22/Cluebox',
    direction: 'left',
    staggerDelay: 0
  },
  {
    id: 'readme-agent',
    number: '#02',
    title: 'ReadMe Agent',
    subtitle: 'AI-Powered Documentation Generator',
    iconType: 'bot',
    description: 'An AI platform that automatically generates README files by analyzing source code. Integrated with GitHub OAuth, repository management, and an interactive chatbot for explanations.',
    image: readmeThumb,
    categories: ['AI / ML', 'Web Development'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Gemini API'],
    projectUrl: 'https://github.com/dxnesh-22/Readme-Agent',
    githubUrl: 'https://github.com/dxnesh-22/Readme-Agent',
    direction: 'up',
    staggerDelay: 100
  },
  {
    id: 'hungersync',
    number: '#03',
    title: 'HungerSync',
    subtitle: 'Food Waste Management Platform',
    iconType: 'utensils',
    description: 'A platform to connect donors with NGOs to reduce food waste and help the needy in real time. Features include donor/NGO dashboards, food listings, and location-based matching.',
    image: hungersyncThumb,
    categories: ['Web Development', 'Data'],
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'MySQL'],
    projectUrl: 'https://github.com/dxnesh-22/hungersync',
    githubUrl: 'https://github.com/dxnesh-22/hungersync',
    direction: 'right',
    staggerDelay: 200
  }
];
