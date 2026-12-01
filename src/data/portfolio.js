export const profile = {
  name: 'Kushiram Gadde',
  shortName: 'KUSHIRAM',
  title: 'Software Developer',
  email: 'kushiram1245@gmail.com',
  githubUsername: '11U19H9R1M',
  links: {
    github: 'https://github.com/11U19H9R1M',
    linkedin: 'https://www.linkedin.com/in/kushiram-gadde/',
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
  { number: '05', label: 'Services', href: '/services' },
  { number: '06', label: 'Experience', href: '/experience' },
  { number: '07', label: 'Achievements', href: '/achievements' },
  { number: '08', label: 'Activity', href: '/activity' },
  { number: '09', label: 'Resume', href: '/resume' },
  { number: '10', label: 'Contact', href: '/contact' },
  { number: '11', label: 'GitHub', href: '/github' },
  { number: '12', label: 'LinkedIn', href: '/linkedin' },
]

export const services = [
  {
    number: '01',
    title: 'Full-stack web applications',
    summary: 'Responsive product interfaces connected to dependable application logic and data.',
    focus: ['React interfaces', 'REST API integration', 'Authentication and data flows'],
    icon: 'layers',
  },
  {
    number: '02',
    title: 'Backend services & APIs',
    summary: 'Structured server-side features with clear endpoints, validation, and persistence.',
    focus: ['Java / Spring Boot', 'API design', 'SQL and document databases'],
    icon: 'server',
  },
  {
    number: '03',
    title: 'AI-enabled prototypes',
    summary: 'Focused experiments that bring listed AI, retrieval, or computer-vision tools into a useful workflow.',
    focus: ['LLM and RAG workflows', 'AI agent concepts', 'YOLO / OpenCV prototypes'],
    icon: 'sparkles',
  },
]

export const skillGroups = [
  { number: '01', title: 'Programming', description: 'Languages used across software, APIs, and data workflows.', appliedTo: 'Java and SQL support service work; JavaScript, TypeScript, and Python support web and AI experiments.', skills: ['Java', 'JavaScript', 'Python', 'TypeScript', 'SQL'] },
  { number: '02', title: 'Frontend Development', description: 'Responsive interfaces and modern web experiences.', appliedTo: 'Component-driven screens, client-side routing, form interactions, and responsive layout work.', skills: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'] },
  { number: '03', title: 'Backend Development', description: 'Application logic, APIs, and secure service layers.', appliedTo: 'REST endpoints, request validation, token-based authentication, and persistence workflows.', skills: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT Authentication', 'Hibernate', 'JPA'] },
  { number: '04', title: 'Databases', description: 'Structured and document data for application needs.', appliedTo: 'Relational records in MySQL and PostgreSQL, plus document-oriented data with MongoDB.', skills: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { number: '05', title: 'AI & Intelligent Applications', description: 'Exploring intelligent workflows and computer vision.', appliedTo: 'Language model and agent experiments alongside YOLO and OpenCV computer vision workflows.', skills: ['Large Language Models', 'Retrieval-Augmented Generation (RAG)', 'AI Agents', 'YOLO', 'OpenCV', 'Machine Learning'] },
  { number: '06', title: 'Tools & Technologies', description: 'Tools that support development, collaboration, and delivery.', appliedTo: 'Version control, API inspection, service documentation, container workflows, and daily development.', skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Swagger', 'VS Code'] },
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
    number: '01', slug: 'candihire', name: 'CandiHire', category: 'AI career platform', visual: 'candihire', screenshot: '/assets/projects/candihire.png', repoUrl: '', demoUrl: '',
    description: 'An AI-assisted career platform bringing mock interview practice, ATS-oriented resume feedback, and job discovery into one guided experience.',
    overview: 'The supplied landing page positions CandiHire as a career toolkit: prepare for interviews, improve a resume, then move into a faster job search.',
    projectNotes: ['The home screen gives interview preparation, resume review, and job search equal weight.', 'The experience is framed around helping a job seeker move from preparation to application.', 'The project record lists React / Next.js, Java Spring Boot, a Python agent, and PostgreSQL.'],
    features: ['AI mock interview preparation', 'ATS resume scoring and application optimization', 'Job search in the same career workflow'],
    workflow: ['Prepare with a mock interview.', 'Review a resume against ATS-style feedback.', 'Use the job-search experience to find opportunities.'],
    technologies: ['React / Next.js', 'Java Spring Boot', 'Python Agent', 'PostgreSQL'],
  },
  {
    number: '02', slug: 'healthsync', name: 'HealthSync', category: 'Digital healthcare portal', visual: 'healthsync', screenshot: '/assets/projects/healthsync.png', repoUrl: '', demoUrl: '',
    description: 'A patient-focused healthcare portal that brings doctor discovery, appointment booking, departments, and medical records into one digital front door.',
    overview: 'The supplied interface introduces HealthSync as a smart healthcare portal, with appointment booking and access to doctors and care information at the center.',
    projectNotes: ['The landing page prioritizes booking an appointment and discovering care.', 'Doctor, patient, and department statistics appear as product interface content in the screenshot.', 'The project record lists React, Spring Boot, MySQL, and JWT authentication.'],
    features: ['Doctor and department discovery', 'Appointment booking entry points', 'Patient records and care workflows'],
    workflow: ['Find a doctor or department.', 'Start an appointment booking.', 'Manage patient-facing information in one portal.'],
    technologies: ['React', 'Spring Boot', 'MySQL', 'JWT'],
  },
  {
    number: '03', slug: 'voice-pdf-magic', name: 'Voice PDF Magic', category: 'Voice-controlled PDF workspace', visual: 'voice-pdf', screenshot: '/assets/projects/voice-pdf-magic.png', repoUrl: '', demoUrl: '',
    description: 'A document workspace pairing a PDF canvas with voice controls for common editing, organizing, and conversion tasks.',
    overview: 'The provided editor screenshot shows a document canvas beside a voice assistant, with sample commands for editing and managing PDFs.',
    projectNotes: ['The editor layout pairs page navigation and document tools with a persistent voice-assistant panel.', 'The visible command examples include adding text, highlighting content, merging PDFs, and converting files.', 'The project record lists JavaScript, the Web Speech API, and PDF.js.'],
    features: ['Voice command interface', 'Text edits, highlighting, signatures, merge and split tools', 'PDF conversion and OCR actions shown in the editor'],
    workflow: ['Open a document in the editor.', 'Issue a supported command through the voice assistant.', 'Review the document and use the available PDF tools.'],
    technologies: ['JavaScript', 'Web Speech API', 'PDF.js'],
  },
  {
    number: '04', slug: 'rescue-drone-control', name: 'Rescue Drone Control', category: 'Disaster-response dashboard concept', visual: 'rescue', screenshot: '/assets/projects/rescue-drone-control.png', repoUrl: '', demoUrl: '',
    description: 'A mission-control dashboard concept that brings a simulated rescue flight, map, telemetry, control states, and data capture into one view.',
    overview: 'The screenshot presents a drone mission console with a mission timeline, live-tracking map, telemetry panel, mission controls, and capture status.',
    projectNotes: ['The mission flow is presented as standby, takeoff, en route, data capture, return, and landed states.', 'Battery, altitude, speed, and signal are grouped as readable telemetry.', 'Map positions and telemetry in the screenshot are interface examples, not live flight data.'],
    features: ['Mission-state timeline and map markers', 'Battery, altitude, speed, and signal readouts', 'Mission controls and photo, video, and log capture status'],
    workflow: ['Review mission status and map context.', 'Monitor the telemetry panel.', 'Use the control area to represent mission and data-capture actions.'],
    technologies: ['Python', 'YOLO', 'OpenCV', 'WebRTC'],
  },
  {
    number: '05', slug: 'vape-editor', name: 'VAPE Editor', category: 'AI voice document editor', visual: 'voice-pdf', screenshot: '/assets/projects/vape-editor.png', repoUrl: '', demoUrl: '',
    description: 'A voice-first document editor concept for working with PDF and Word files through AI-assisted commands.',
    overview: 'The supplied landing page introduces voice editing for PDF and Word documents, with an entry point into an editor and a short product demonstration.',
    projectNotes: ['The landing page keeps the value proposition focused on hands-free document editing.', 'A demo section provides a clear route from product introduction to seeing the editor in action.', 'The screenshot does not identify a confirmed implementation stack, so the capability tags below describe the product scope.'],
    features: ['Voice-led document editing', 'PDF and Word document workflows', 'AI-assisted command experience'],
    workflow: ['Open the editing experience.', 'Use a voice command to direct a document action.', 'Review the updated document.'],
    technologies: ['Voice interface', 'AI-assisted workflow', 'PDF and Word documents'],
    technologyLabel: 'CAPABILITY TAGS',
    technologyNote: 'Product scope from the supplied screen; implementation technologies were not identified.',
  },
  {
    number: '06', slug: 'timevault', name: 'TimeVault', category: 'Secure digital time capsule', visual: 'timevault', repoUrl: '', demoUrl: '',
    description: 'A digital time-capsule application for preserving personal messages and documents.',
    overview: 'TimeVault is a private archive concept centered on saving personal messages and documents for a later moment.',
    projectNotes: ['The project is represented as a focused, personal archive rather than a general file manager.', 'Its recorded feature set includes message and document preservation with encryption.', 'The supplied material does not include a product screenshot, so this project uses the portfolio’s original interface illustration.'],
    features: ['Personal messages', 'Document preservation', 'AES-256 encryption'],
    workflow: ['Create a private archive item.', 'Preserve its message or document.', 'Return to it when the chosen moment arrives.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AES-256'],
  },
]

export const workflowSteps = [
  { number: '01', title: 'Discovery', detail: 'Understand the people, problem, constraints, and outcomes that matter.' },
  { number: '02', title: 'Planning', detail: 'Break the work into a clear scope, milestones, and technical decisions.' },
  { number: '03', title: 'Design', detail: 'Map the key journeys, information, and interface states before implementation.' },
  { number: '04', title: 'Development', detail: 'Build in connected pieces with readable code and regular progress checkpoints.' },
  { number: '05', title: 'Testing', detail: 'Check functionality, accessibility, responsive behavior, and performance.' },
  { number: '06', title: 'Delivery', detail: 'Share the finished work, document what matters, and identify the next iteration.' },
]

export const learningTopics = [
  'Advanced Java', 'Spring Boot architecture', 'System Design', 'Data Structures & Algorithms',
  'AI Engineering', 'RAG & AI Agents', 'Scalable application development',
]
