export const profile = {
  name: 'Kushiram Gadde',
  shortName: 'KUSHIRAM',
  title: 'Software Developer',
  email: 'kushiram1245@gmail.com',
  links: {
    github: '',
    linkedin: 'https://linkedin.com/in/kushiram-gadde',
    leetcode: '',
  },
  resumeUrl: '/Kushiram-Gadde-Resume.pdf',
  objective: 'Software developer focused on building scalable backend systems, modern web applications, and intelligent solutions. Enjoys problem solving, learning emerging technologies, and turning ideas into practical products.',
  education: {
    degree: 'B.Tech – Electronics and Communication Engineering',
    institution: 'MLR Institute of Technology',
    location: 'Hyderabad',
    period: '2022 — 2026',
    result: 'CGPA: 7.96 / 10',
  },
}

export const navigation = [
  { number: '01', label: 'Home', href: '/' },
  { number: '02', label: 'About', href: '/about' },
  { number: '03', label: 'Skills', href: '/skills' },
  { number: '04', label: 'Projects', href: '/projects' },
  { number: '05', label: 'Experience', href: '/experience' },
  { number: '06', label: 'Achievements', href: '/achievements' },
  { number: '07', label: 'Activity', href: '/activity' },
  { number: '08', label: 'Resume', href: '/resume' },
  { number: '09', label: 'Contact', href: '/contact' },
]

export const skillGroups = [
  { number: '01', title: 'Programming', description: 'Languages used across software, APIs, and data workflows.', skills: ['Java', 'JavaScript', 'Python', 'TypeScript', 'SQL'] },
  { number: '02', title: 'Frontend Development', description: 'Responsive interfaces and modern web experiences.', skills: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'] },
  { number: '03', title: 'Backend Development', description: 'Application logic, APIs, and secure service layers.', skills: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT Authentication', 'Hibernate', 'JPA'] },
  { number: '04', title: 'Databases', description: 'Structured and document data for application needs.', skills: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { number: '05', title: 'AI & Intelligent Applications', description: 'Exploring intelligent workflows and computer vision.', skills: ['Large Language Models', 'Retrieval-Augmented Generation (RAG)', 'AI Agents', 'YOLO', 'OpenCV', 'Machine Learning'] },
  { number: '06', title: 'Tools & Technologies', description: 'Tools that support development, collaboration, and delivery.', skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Swagger', 'VS Code'] },
]

export const experience = [
  {
    role: 'Backend Developer Intern',
    organization: 'CandiHire',
    organizationDescription: 'AI-powered interview and job search platform',
    period: 'Jan 2026 — Present',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    highlights: [
      'Designed and implemented 20+ REST APIs supporting authentication, candidate, resume, job search, interview, and assessment workflows.',
      'Managed PostgreSQL data with emphasis on accuracy, validation, consistency, and reliable retrieval.',
      'Investigated application issues and collaborated through Agile sprints, code reviews, and Git-based workflows.',
    ],
  },
]

export const certifications = [
  { name: 'Database Management Systems (DBMS)', issuer: 'NPTEL', date: 'Sep 2024' },
  { name: 'Data Analytics Course Completion', issuer: 'Cisco', date: 'Nov 2024' },
]

export const codingProfiles = [
  { name: 'LinkedIn', url: profile.links.linkedin, status: profile.links.linkedin ? 'Connected' : 'Link not provided' },
  { name: 'GitHub', url: profile.links.github, status: profile.links.github ? 'Connected' : 'Profile link not provided' },
  { name: 'LeetCode', url: profile.links.leetcode, status: profile.links.leetcode ? 'Connected' : 'Profile link not provided' },
]

export const projects = [
  {
    number: '01', slug: 'candihire', name: 'CandiHire', category: 'AI recruitment platform', visual: 'candihire', repoUrl: '', demoUrl: '',
    description: 'A recruitment platform for candidate management, resume processing, and AI-powered features.',
    features: ['Candidate management', 'Resume processing', 'AI-powered features'],
    technologies: ['React / Next.js', 'Java Spring Boot', 'Python Agent', 'PostgreSQL'],
  },
  {
    number: '02', slug: 'healthsync', name: 'HealthSync', category: 'Hospital management system', visual: 'healthsync', repoUrl: '', demoUrl: '',
    description: 'A full-stack hospital management system for healthcare operations and patient-related workflows.',
    features: ['Healthcare operations', 'Patient-related workflows', 'JWT authentication'],
    technologies: ['React', 'Spring Boot', 'MySQL', 'JWT'],
  },
  {
    number: '03', slug: 'voice-pdf-magic', name: 'Voice PDF Magic', category: 'Voice-controlled PDF editor', visual: 'voice-pdf', repoUrl: '', demoUrl: '',
    description: 'A PDF editor that lets people interact with documents using voice commands.',
    features: ['Voice commands', 'PDF document interaction', 'Browser speech recognition'],
    technologies: ['JavaScript', 'Web Speech API', 'PDF.js'],
  },
  {
    number: '04', slug: 'rescue-pathfinder', name: 'Rescue Pathfinder', category: 'Disaster-response concept', visual: 'rescue', repoUrl: '', demoUrl: '',
    description: 'A person-detection project for disaster response, with computer vision and drone simulation.',
    features: ['Person detection', 'Disaster-response scenarios', 'Drone simulation'],
    technologies: ['Python', 'YOLO', 'OpenCV', 'WebRTC'],
  },
  {
    number: '05', slug: 'timevault', name: 'TimeVault', category: 'Secure digital time capsule', visual: 'timevault', repoUrl: '', demoUrl: '',
    description: 'A digital time-capsule application for preserving personal messages and documents.',
    features: ['Personal messages', 'Document preservation', 'AES-256 encryption'],
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AES-256'],
  },
]

export const workflowSteps = [
  { number: '01', title: 'Understand the Problem', detail: 'Clarify the need, users, and constraints before shaping a solution.' },
  { number: '02', title: 'Design the Architecture', detail: 'Choose clear boundaries and a structure that supports the product.' },
  { number: '03', title: 'Develop the Solution', detail: 'Build the experience in small, connected, reviewable pieces.' },
  { number: '04', title: 'Test and Optimize', detail: 'Check behavior, accessibility, and performance across devices.' },
  { number: '05', title: 'Deploy and Improve', detail: 'Ship carefully, learn from use, and make the next iteration better.' },
]

export const learningTopics = [
  'Advanced Java', 'Spring Boot architecture', 'System Design', 'Data Structures & Algorithms',
  'AI Engineering', 'RAG & AI Agents', 'Scalable application development',
]
