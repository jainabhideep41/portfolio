// =============================================================================
// data/portfolio.ts — Single source of truth for all personal content.
// Hobby content lives in data/hobbies.ts; social URLs in config/socialLinks.ts.
// =============================================================================
import { SOCIAL_LINKS } from '../config/socialLinks'

export interface Project {
  id: string
  name: string
  category: string
  description: string
  tech: string[]
  url: string   // live demo ('' if none)
  repo: string  // source code ('' if none)
  featured: boolean
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export interface Education {
  id: string
  school: string
  degree: string
  field?: string
  period?: string
  score?: string // shown as written, e.g. "CGPA 8.89" or "90.4%"
  details: string[]
}

export interface Skill {
  name: string
  docsUrl: string
}

export interface SkillCategory {
  label: string
  color: string // accent used for the category heading / hover state
  skills: Skill[]
}

export interface Achievement {
  result: string      // e.g. "Winner", "2nd Position"
  event: string
  note?: string       // extra context shown under the event
  organizer: string
  place?: 1 | 2 | 3   // podium finish → medal icon
  certificateUrl?: string // public link to the certificate
}

export interface Publication {
  title: string
  venue: string
  date: string
  url: string
  highlights: string[]
}

export interface Portfolio {
  name: string
  title: string
  subtitle: string
  location: string
  email: string
  availability: string
  focus: string[]
  bio: string[]
  social: {
    github: string
    linkedin: string
    leetcode: string
    website: string
  }
  skills: SkillCategory[]
  achievements: Achievement[]
  publications: Publication[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  /**
   * Path or URL of your resume PDF. Put the file in /public (e.g. public/resume.pdf)
   * and set this to '/resume.pdf'. Leave '' to hide the download buttons.
   */
  resumeUrl: string
}

export const portfolio: Portfolio = {
  // ── Personal ─────────────────────────────────────────────────────────────────
  name: 'Abhideep Jain',
  title: 'Software Engineer',
  subtitle: 'B.E. Computer Science · Chandigarh University · Third year',
  location: 'Chandigarh, IND',
  email: 'abhideepjain39@gmail.com',
  availability: 'Open to SDE roles',
  focus: ['Full-stack Web', 'React', 'Node.js', 'Spring Boot', 'DSA'],
  // One entry per paragraph (the About page and the `about` terminal command both use this)
  bio: [
    "I'm a third-year Computer Science student at Chandigarh University, working towards a Software Development Engineer role. I build full-stack web applications, and I like owning the whole path from the database and API to the screen people use.",
    "Two projects show that best. Loan Approval System uses React, Spring Boot and MySQL to check loan applications against eligibility rules, with JWT sign-in and separate applicant and admin roles. PrepStack uses React, Node.js and Express to bring a student's coding profiles, problem sheets and GitHub activity into one placement readiness score.",
    "I've also completed two internships at Hindustan Aeronautics Limited, where I built internal web tools with React, Next.js, Express and MongoDB. Outside of that, I was a National Semi-Finalist in Flipkart GRiD 8.0, won Best UI/UX at Hackshastra 2.0, and practise data structures and algorithms on LeetCode.",
    "Away from the keyboard, I play badminton and have competed up to district level.",
  ],

  // ── Achievements ─────────────────────────────────────────────────────
  // Shown on the Achievements, About and Resume pages.
  achievements: [
    {
      result: 'National Semi-Finalist',
      event: 'Flipkart GRiD 8.0',
      note: 'September 2026',
      organizer: 'Flipkart',
      certificateUrl: 'https://drive.google.com/file/d/1o_SCGlcm-echP7NLsy5fCADgyD8CR7If/view',
    },
    {
      result: '1st Prize',
      event: 'Student Research Symposium',
      note: 'IoT track, Build Summit 2026',
      organizer: 'Chandigarh University',
      certificateUrl: 'https://drive.google.com/file/d/18dgcinYWI8Klf6uJfGMuvasd5EECvMJF/view',
      place: 1,
    },
    {
      result: 'Elite + Gold Certificate, Top 1%',
      event: 'NPTEL Big Data Computing',
      note: 'Score 91%, 8-week course, 11,504 candidates registered',
      organizer: 'IIT Kanpur',
      certificateUrl: 'https://nptel.ac.in/verify/NOC-6CQ5-QAAF-CFZJT',
    },
    {
      result: 'Elite + Silver Certificate, Top 1%',
      event: 'NPTEL Introduction to Machine Learning',
      note: 'Score 78%, 12-week course, 8,354 candidates certified',
      organizer: 'IIT Madras',
      certificateUrl: 'https://nptel.ac.in/noc/E_Certificate/NOC26CS74S25280130604272026',
    },
    {
      result: 'Best UI/UX Award',
      event: 'Hackshastra 2.0',
      note: '30-hour hackathon, March 2026',
      organizer: 'Chandigarh University',
      certificateUrl: 'https://drive.google.com/file/d/1o7uQxFxyjkW5dYiLNPcsRUFMBKeetL8M/view',
    },
  ],

  // ── Research ──────────────────────────────────────────────────────────────────
  // Shown on the Achievements and Resume pages.
  publications: [
    {
      title: 'Neuro-Ensemble Architecture for Real-Time Credit Card Fraud Detection',
      venue: 'IEEE ICICI 2026',
      date: 'July 2026',
      url: 'https://ieeexplore.ieee.org/document/11581202',
      highlights: [
        'Proposed ANEFDF, which fuses gradient boosting ensembles and deep neural networks through meta-learning. It reached 99.76% accuracy and 0.9467 AUPRC on 284,807 highly imbalanced transactions.',
        'Outperformed XGBoost (0.8894 AUPRC) and hybrid CNN-RNN baselines (0.8812 AUPRC) with 47.3 ms inference latency, validated through ablation studies and SHAP.',
      ],
    },
  ],

  // ── Social Links ──────────────────────────────────────────────────────────────
  social: {
    github: SOCIAL_LINKS.GITHUB,
    linkedin: SOCIAL_LINKS.LINKEDIN,
    leetcode: SOCIAL_LINKS.LEETCODE,
    website: 'https://abhideepjain.tech',
  },

  // ── Skills ───────────────────────────────────────────────────────────────────
  // Used by the Skills panel, Resume panel and the `skills` terminal command.
  // Icons are looked up by name in SkillsPanel.tsx (SKILL_ICONS).
  skills: [
    {
      label: 'Languages',
      color: '#569cd6',
      skills: [
        { name: 'JavaScript', docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
        { name: 'TypeScript', docsUrl: 'https://www.typescriptlang.org/docs/' },
        { name: 'Java', docsUrl: 'https://docs.oracle.com/en/java/' },
        { name: 'C++', docsUrl: 'https://en.cppreference.com/w/cpp' },
        { name: 'Python', docsUrl: 'https://docs.python.org/3/' },
      ],
    },
    {
      label: 'Frontend',
      color: '#4ec9b0',
      skills: [
        { name: 'React.js', docsUrl: 'https://react.dev' },
        { name: 'Next.js', docsUrl: 'https://nextjs.org/docs' },
        { name: 'Vite', docsUrl: 'https://vite.dev/guide/' },
        { name: 'HTML', docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
        { name: 'CSS', docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
        { name: 'Tailwind CSS', docsUrl: 'https://tailwindcss.com/docs' },
      ],
    },
    {
      label: 'Backend',
      color: '#dcdcaa',
      skills: [
        { name: 'Node.js', docsUrl: 'https://nodejs.org/en/docs' },
        { name: 'Express.js', docsUrl: 'https://expressjs.com/' },
        { name: 'Spring Boot', docsUrl: 'https://spring.io/projects/spring-boot' },
        { name: 'Spring Security', docsUrl: 'https://spring.io/projects/spring-security' },
        { name: 'REST APIs', docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
      ],
    },
    {
      label: 'AI / ML',
      color: '#c586c0',
      skills: [
        { name: 'RAG', docsUrl: 'https://en.wikipedia.org/wiki/Retrieval-augmented_generation' },
        { name: 'Ollama', docsUrl: 'https://docs.ollama.com/' },
        { name: 'Tesseract OCR', docsUrl: 'https://tesseract-ocr.github.io/' },
        { name: 'Vector Embeddings', docsUrl: 'https://en.wikipedia.org/wiki/Word_embedding' },
        { name: 'XGBoost', docsUrl: 'https://xgboost.readthedocs.io/' },
        { name: 'Deep Neural Networks', docsUrl: 'https://en.wikipedia.org/wiki/Deep_learning' },
      ],
    },
    {
      label: 'Databases',
      color: '#ce9178',
      skills: [
        { name: 'MongoDB', docsUrl: 'https://www.mongodb.com/docs/' },
        { name: 'MySQL', docsUrl: 'https://dev.mysql.com/doc/' },
      ],
    },
    {
      label: 'Tools',
      color: '#9cdcfe',
      skills: [
        { name: 'Git/GitHub', docsUrl: 'https://docs.github.com/' },
        { name: 'VS Code', docsUrl: 'https://code.visualstudio.com/docs' },
        { name: 'Postman', docsUrl: 'https://learning.postman.com/docs/getting-started/introduction/' },
        { name: 'LaTeX', docsUrl: 'https://www.latex-project.org/help/documentation/' },
      ],
    },
  ],

  // ── Projects ──────────────────────────────────────────────────────────────────
  // Category order on the Projects page follows the order categories first appear here.
  projects: [
    // ── Main projects ──
    {
      id: 'loan-approval',
      name: 'Loan Approval System',
      category: 'Full-stack',
      description: 'A loan application platform that checks each request against eligibility rules for income, credit score and amount. Applicants track their status, while admins review, approve or reject applications with remarks. Access is role-based and secured with JWT.',
      tech: ['React', 'Spring Boot', 'Spring Security', 'Java', 'MySQL', 'JWT'],
      url: '',
      repo: 'https://github.com/jainabhideep41/Loan-Approval-System',
      featured: true,
    },
    {
      id: 'prepstack',
      name: 'PrepStack',
      category: 'Full-stack',
      description: 'A placement preparation dashboard that turns DSA, web development, system design and GitHub activity into one readiness score. An Express REST API collects data from several coding platforms and caches the responses, while the React interface tracks problem sheets with spaced repetition and points out weak areas.',
      tech: ['React', 'Node.js', 'Express', 'JavaScript', 'REST APIs', 'Tailwind CSS'],
      url: 'https://placement-preparation-dashboard-five.vercel.app',
      repo: 'https://github.com/jainabhideep41/placement-preparation-dashboard',
      featured: true,
    },

    // ── Other projects ──
    {
      id: 'doc-ai',
      name: 'Doc AI',
      category: 'AI',
      description: 'An offline document workspace for private networks. Upload PDFs, Word and Excel files or scans, then ask questions across all of them using local LLMs through Ollama. It runs OCR in nine languages, translates foreign text to English, and keeps audit logs, with no data sent to the cloud.',
      tech: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Ollama', 'Tesseract.js'],
      url: '',
      repo: 'https://github.com/jainabhideep41/DOC_AI_Offline-Intelligence-System',
      featured: false,
    },
    {
      id: 'stash',
      name: 'Stash',
      category: 'Full-stack',
      description: 'An academic vault where students keep notes, syllabus guides, past papers and lecture slides in one place, with Google sign-in and a dashboard for courses and deadlines.',
      tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Prisma', 'Supabase'],
      url: 'https://stash-academic.vercel.app',
      repo: 'https://github.com/jainabhideep41/stash-academic',
      featured: false,
    },
  ],

  // ── Experience ────────────────────────────────────────────────────────────────
  experience: [
    {
      id: 'exp-1',
      company: 'Hindustan Aeronautics Limited (HAL), Avionics Division',
      role: 'Summer Intern',
      period: 'May 2026 — Jul 2026',
      location: 'Korwa, India · On-site',
      bullets: [
        'Built Doc AI, an offline document workspace that lets users summarise, translate and question their files without sending any data to the cloud.',
        'Developed a retrieval pipeline that splits documents into chunks, ranks them by embedding similarity and answers questions with local LLMs running on Ollama, falling back to keyword matching when embeddings are unavailable.',
        'Added text extraction for PDF, Word and Excel files, plus offline Tesseract OCR for scanned documents in nine languages.',
        'Built the React and TypeScript interface and the Express and MongoDB backend, with JWT sign-in, an admin console for users and models, and audit logs.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Hindustan Aeronautics Limited (HAL), Avionics Division',
      role: 'Summer Intern',
      period: 'Jun 2025 — Jul 2025',
      location: 'Korwa, India',
      bullets: [
        'Co-developed an information security awareness website covering 25 cybersecurity topics, using React.js and Next.js.',
        'Built an FAQ chatbot for instant guidance and a community Q&A forum where employees can share knowledge.',
      ],
    },
  ],

  // ── Education ─────────────────────────────────────────────────────────────────
  education: [
    {
      id: 'edu-1',
      school: 'Chandigarh University',
      degree: 'Bachelor of Engineering',
      field: 'Computer Science and Engineering',
      period: '2024 — 2028',
      score: 'CGPA 8.89',
      details: [
        '1st Prize: Student Research Symposium (IoT track), Build Summit 2026, Chandigarh University',
        'Best UI/UX Award: Hackshastra 2.0, a 30-hour hackathon, Chandigarh University',
        'Class Representative for the department in the 3rd and 5th semesters',
        'Relevant Coursework: Data Structures & Algorithms, Object Oriented Programming, Operating Systems, Computer Networks, Database Management Systems, System Design, Software Engineering',
      ],
    },
    {
      id: 'edu-2',
      school: 'HAL School, Korwa',
      degree: 'Class XII (CBSE)',
      period: '2024',
      score: '90.4%',
      details: [],
    },
    {
      id: 'edu-3',
      school: 'HAL School, Korwa',
      degree: 'Class X (CBSE)',
      period: '2022',
      score: '94.2%',
      details: [],
    },
  ],

  // ── Resume ───────────────────────────────────────────────────────────────────
  resumeUrl: '',
}
