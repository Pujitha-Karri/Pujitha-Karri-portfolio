/**
 * Centralized portfolio data for Karri Pujitha
 * All content is verified and no details are invented.
 * Empty fields use null or empty arrays as placeholders.
 */

export interface PersonalInfo {
  name: string;
  tagline: string;
  bio: string;
  profileChips: string[];
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  publication: string;
  resumeUrl: string | null;
  profilePhotoUrl?: string;
}

export interface Skill {
  name: string;
  category: string;
}

export interface ProjectOutput {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  type: "screenshot" | "output" | "diagram" | "ui" | "video";
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  outputs: ProjectOutput[];
  challenges: string;
  learning: string;
  futureImprovements: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  slug?: string;
  caseStudy?: ProjectCaseStudy;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  type: string;
  duration: string;
  mode: string;
  description: string;
  certificateUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  imageUrl?: string;
  link?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialLink?: string;
  certificateUrl?: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
  date?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Karri Pujitha",
  tagline: "Building practical software solutions through continuous learning, thoughtful engineering, and hands-on development.",
  bio: "I'm Karri Pujitha, a Computer Science and Engineering student at CMR University with interests in software development, full stack development, mobile application development, Artificial Intelligence, Machine Learning, and Computer Vision.\n\nI enjoy building practical applications that connect academic learning with real-world problem solving. My project work spans accessibility-focused sign language recognition, healthcare applications, prepaid electricity management, financial analytics, and other software development projects.\n\nThrough projects, internships, hackathons, technical events, and academic work, I have gained hands-on exposure to different stages of software development while continuing to strengthen my programming, problem-solving, teamwork, and technical communication skills.\n\nI am focused on continuously improving as a software developer, exploring modern technologies, and contributing to useful, scalable, and user-centered solutions.",
  profileChips: [
    "B.Tech CSE",
    "CMR University",
    "Class of 2026",
    "Bengaluru, India"
  ],
  email: "pujithak1905@gmail.com",
  phone: "+91 00000 00000",
  github: "https://github.com/Pujitha-Karri",
  linkedin: "https://www.linkedin.com/in/karripujitha",
  publication: "https://ieeexplore.ieee.org/document/11566647",
  resumeUrl: "/Karri_Pujitha.pdf",
  profilePhotoUrl: "/images/profile-photo.svg"
};

export const rotatingTitles = [
  "Software Developer",
  "Full Stack Development Enthusiast",
  "Flutter Developer",
  "Problem Solver",
  "Technology Enthusiast"
];

export const skillsData: Skill[] = [
  // Programming Foundations
  { name: "C", category: "Programming Foundations" },
  { name: "C++", category: "Programming Foundations" },
  { name: "Java", category: "Programming Foundations" },
  { name: "Python", category: "Programming Foundations" },
  { name: "JavaScript", category: "Programming Foundations" },
  { name: "TypeScript", category: "Programming Foundations" },
  { name: "Dart", category: "Programming Foundations" },
  { name: "SQL", category: "Programming Foundations" },

  // Frontend Development
  { name: "HTML5", category: "Frontend Development" },
  { name: "CSS3", category: "Frontend Development" },
  { name: "React.js", category: "Frontend Development" },
  { name: "Tailwind CSS", category: "Frontend Development" },
  { name: "Bootstrap", category: "Frontend Development" },
  { name: "Responsive Web Design", category: "Frontend Development" },

  // Backend & APIs
  { name: "Node.js", category: "Backend & APIs" },
  { name: "Express.js", category: "Backend & APIs" },
  { name: "REST APIs", category: "Backend & APIs" },
  { name: "API Integration", category: "Backend & APIs" },

  // Mobile Development
  { name: "Flutter", category: "Mobile Development" },
  { name: "Android Application Development", category: "Mobile Development" },
  { name: "Firebase Integration", category: "Mobile Development" },

  // AI / ML Project Experience
  { name: "TensorFlow", category: "AI / ML Project Experience" },
  { name: "Keras", category: "AI / ML Project Experience" },
  { name: "OpenCV", category: "AI / ML Project Experience" },
  { name: "MediaPipe", category: "AI / ML Project Experience" },
  { name: "CNN", category: "AI / ML Project Experience" },
  { name: "DNN", category: "AI / ML Project Experience" },
  { name: "LSTM", category: "AI / ML Project Experience" },
  { name: "Scikit-learn", category: "AI / ML Project Experience" },
  { name: "LightGBM", category: "AI / ML Project Experience" },
  { name: "SHAP", category: "AI / ML Project Experience" },

  // Databases & Services
  { name: "MySQL", category: "Databases & Services" },
  { name: "MongoDB", category: "Databases & Services" },
  { name: "Firebase", category: "Databases & Services" },
  { name: "Cloud Firestore", category: "Databases & Services" },
  { name: "SQLite", category: "Databases & Services" },

  // Developer Tools
  { name: "Git", category: "Developer Tools" },
  { name: "GitHub", category: "Developer Tools" },
  { name: "Visual Studio Code", category: "Developer Tools" },
  { name: "Android Studio", category: "Developer Tools" },
  { name: "Postman", category: "Developer Tools" },
  { name: "Jupyter Notebook", category: "Developer Tools" },
  { name: "Google Colab", category: "Developer Tools" }
];

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Real-Time Dual-Language Sign Language Recognition System",
    slug: "sign-language-recognition",
    category: "AI / Computer Vision / Academic Project",
    description: "Developed a real-time sign language recognition system focused on Indian Sign Language (ISL) and American Sign Language (ASL). The project explored deep learning and computer vision techniques for recognizing sign gestures and converting predictions into readable output, with work involving alphabet and word-level recognition models.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "MediaPipe", "CNN", "LSTM"],
    featured: true,
    githubUrl: "https://github.com/Pujitha-Karri",
    caseStudy: {
      slug: "sign-language-recognition",
      title: "Real-Time Dual-Language Sign Language Recognition System",
      category: "AI / Computer Vision / Academic Project",
      overview: "A real-time sign language recognition system that bridges communication gaps by converting sign gestures into readable text for both Indian Sign Language (ISL) and American Sign Language (ASL).",
      problem: "Sign language users face communication barriers in digital environments. Existing solutions are limited in supporting multiple sign language variants and real-time processing.",
      solution: "Developed a deep learning pipeline using MediaPipe for hand detection, CNN for feature extraction, and LSTM for temporal sequence modeling to recognize sign gestures in real-time.",
      keyFeatures: [
        "Real-time hand gesture recognition",
        "Support for ISL and ASL alphabets",
        "Word-level recognition capability",
        "Live video processing",
        "Prediction confidence scoring"
      ],
      technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "MediaPipe", "CNN", "LSTM"],
      outputs: [
        {
          id: "slr-demo-1",
          title: "Real-Time Sign Recognition Demo",
          description: "Live demonstration of real-time dual-language sign language recognition system showing ISL and ASL gesture recognition with predictions",
          imageUrl: "/manus-storage/signlanguageoutputrecording_14329f91.mp4",
          type: "video"
        }
      ],
      challenges: "Handling variable lighting conditions, managing hand occlusion, and achieving consistent accuracy across different hand sizes and positions.",
      learning: "Gained deep understanding of computer vision pipelines, temporal sequence modeling with LSTMs, and real-time processing constraints in ML applications.",
      futureImprovements: "Expand to full sentence recognition, add support for more sign language variants, optimize for mobile deployment, and improve accuracy with larger datasets."
    }
  },
  {
    id: "2",
    title: "MediGuide",
    slug: "mediguide",
    category: "Healthcare / Full Stack / Mobile Application",
    description: "MediGuide is a healthcare and medication management application designed to improve access to medicine-related information and everyday healthcare support. The project explores medication management, accessibility-focused features, prescription-related workflows, and user-friendly digital healthcare experiences.",
    technologies: [],
    featured: true,
    githubUrl: "https://github.com/Pujitha-Karri",
    caseStudy: {
      slug: "mediguide",
      title: "MediGuide",
      category: "Healthcare / Full Stack / Mobile Application",
      overview: "A comprehensive healthcare and medication management application that empowers users with accessible medicine information and streamlined prescription management.",
      problem: "Users struggle to manage medications, understand drug interactions, and access reliable healthcare information in a centralized, accessible manner.",
      solution: "Built a full-stack healthcare application with intuitive medication tracking, prescription management, and accessible healthcare information features.",
      keyFeatures: [
        "Medication management and reminders",
        "Prescription tracking and history",
        "Medicine information database",
        "Accessibility-focused design",
        "User-friendly interface"
      ],
      technologies: [],
      outputs: [
        {
          id: "mediguide-demo-1",
          title: "MediGuide App Preview",
          description: "Live demonstration of MediGuide healthcare and medication management application showing key features and user interface",
          imageUrl: "/manus-storage/preview_4e967993.mp4",
          type: "video"
        }
      ],
      challenges: "Ensuring HIPAA compliance, managing sensitive health data securely, and designing for accessibility standards.",
      learning: "Understanding healthcare domain requirements, implementing secure data handling, and designing for diverse user needs.",
      futureImprovements: "Integration with pharmacy systems, telemedicine features, and AI-powered drug interaction warnings."
    }
  },
  {
    id: "3",
    title: "Pre Power Pay (P3)",
    slug: "pre-power-pay",
    category: "Flutter / Mobile Application / Utility Management",
    description: "Pre Power Pay (P3) is a Flutter-based prepaid electricity management application designed to help users monitor electricity balance and usage, perform recharge workflows, review transaction history, estimate tariff-based bills, and generate downloadable PDF electricity summaries.",
    technologies: ["Flutter", "Dart", "Firebase Authentication", "SharedPreferences", "fl_chart", "pdf", "printing"],
    featured: true,
    githubUrl: "https://github.com/Pujitha-Karri/Pre_Power_Pay",
    caseStudy: {
      slug: "pre-power-pay",
      title: "Pre Power Pay (P3)",
      category: "Flutter / Mobile Application / Utility Management",
      overview: "A Flutter-based mobile application for managing prepaid electricity accounts with balance tracking, recharge workflows, and bill estimation.",
      problem: "Users need a convenient way to monitor electricity balance, perform recharges, and understand their consumption patterns and billing.",
      solution: "Developed a cross-platform Flutter application with real-time balance display, transaction history, tariff-based billing calculations, and PDF bill generation.",
      keyFeatures: [
        "Real-time balance display (₹ and kWh)",
        "Recharge workflow and transaction history",
        "Usage insights and analytics",
        "Tariff-based bill calculation",
        "PDF bill generation and download",
        "Authentication and user settings"
      ],
      technologies: ["Flutter", "Dart", "Firebase Authentication", "SharedPreferences", "fl_chart", "pdf", "printing"],
      outputs: [
        {
          id: "p3-demo-1",
          title: "App Demo - Working Prototype",
          description: "Live demonstration of Pre Power Pay Flutter application showing balance display, recharge workflow, and transaction history",
          imageUrl: "/manus-storage/prepowerpayworking_24741942.mp4",
          type: "video"
        }
      ],
      challenges: "Implementing accurate tariff calculations, handling offline scenarios, and ensuring smooth PDF generation on various devices.",
      learning: "Mastered Flutter development, state management, local data persistence, and PDF generation in mobile applications.",
      futureImprovements: "Real smart meter integration, push notifications for bill alerts, and multi-language support."
    }
  },
  {
    id: "4",
    title: "FinAgentix",
    slug: "finagentix",
    category: "Machine Learning / Financial Analytics",
    description: "FinAgentix is a machine-learning-focused financial analytics project exploring loan-related prediction and interpretable model insights.",
    technologies: ["Python", "LightGBM", "SHAP", "Scikit-learn", "Pandas", "NumPy"],
    featured: true,
    githubUrl: "https://github.com/Pujitha-Karri/Fin-Agentix",
    caseStudy: {
      slug: "finagentix",
      title: "FinAgentix",
      category: "Machine Learning / Financial Analytics",
      overview: "A machine learning project focused on financial analytics and loan prediction with emphasis on model interpretability and explainability.",
      problem: "Financial institutions need accurate loan prediction models with clear explanations for decision-making and regulatory compliance.",
      solution: "Developed an ML pipeline using LightGBM for prediction and SHAP for model interpretability to provide transparent financial insights.",
      keyFeatures: [
        "Loan prediction modeling",
        "Feature importance analysis",
        "SHAP-based model explainability",
        "Financial metrics dashboard",
        "Predictive analytics"
      ],
      technologies: ["Python", "LightGBM", "SHAP", "Scikit-learn", "Pandas", "NumPy"],
      outputs: [],
      challenges: "Handling imbalanced financial data, ensuring model fairness, and explaining complex ML decisions to non-technical stakeholders.",
      learning: "Advanced ML techniques, model interpretability methods, and financial domain knowledge.",
      futureImprovements: "Real-time prediction API, integration with banking systems, and enhanced risk assessment features."
    }
  },
  {
    id: "5",
    title: "Brain Tumor Detection",
    slug: "brain-tumor-detection",
    category: "Deep Learning / Medical Imaging",
    description: "Developed a CNN-based academic project exploring brain tumor classification from medical images, including image preprocessing, model training, evaluation, and prediction workflows.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN"],
    featured: true,
    githubUrl: "https://github.com/Pujitha-Karri/Brain-Tumor-detection",
    caseStudy: {
      slug: "brain-tumor-detection",
      title: "Brain Tumor Detection",
      category: "Deep Learning / Medical Imaging",
      overview: "A CNN-based deep learning project for automated brain tumor classification from medical imaging data with 82% accuracy.",
      problem: "Manual brain tumor detection from medical images is time-consuming and prone to human error. Automated systems can assist radiologists in diagnosis.",
      solution: "Built a CNN model with image preprocessing pipeline for accurate brain tumor classification from MRI/CT scan images, achieving 82% accuracy.",
      keyFeatures: [
        "Image preprocessing and augmentation",
        "CNN model training and evaluation",
        "Tumor classification with 82% accuracy",
        "Prediction confidence scoring",
        "Visualization of model predictions"
      ],
      technologies: ["Python", "TensorFlow", "Keras", "CNN"],
      outputs: [],
      challenges: "Working with limited medical imaging datasets, ensuring model generalization, and maintaining privacy of medical data.",
      learning: "Medical image processing, CNN architecture design, and healthcare ML applications.",
      futureImprovements: "3D tumor detection, integration with DICOM viewers, and deployment in clinical settings."
    }
  }
];

export const experienceData: Experience[] = [
  {
    id: "1",
    organization: "Codec Technologies",
    role: "Artificial Intelligence Intern",
    type: "Project Internship",
    duration: "16 June 2025 – 16 July 2025",
    mode: "Hybrid / India",
    description: "Selected for a one-month project internship as an Artificial Intelligence Intern, focused on completing assigned projects and training tasks under project guidance."
  },
  {
    id: "2",
    organization: "1M1B",
    role: "AI for Sustainability Virtual Internship",
    type: "Virtual Internship Program",
    duration: "8 December 2025 – 19 January 2026",
    mode: "Virtual",
    description: "Selected for a six-week AI for Sustainability Virtual Internship (AICTE & IBM SkillsBuild) focused on industry-relevant AI learning and sustainability challenges. Exposure to AI/ML concepts, LLMs, IBM Granite models, RAG frameworks, agentic AI systems, and AI-powered sustainability solution development."
  },
  {
    id: "3",
    organization: "GGS",
    role: "Details to be added",
    type: "Internship",
    duration: "Details to be added",
    mode: "Details to be added",
    description: "Details to be added from verified document"
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "1",
    title: "Chancellor's List Honour Ceremony",
    description: "Recognized for Academic Year 2025–26 at CMR University Lakeside Campus",
    date: "18 November 2025",
    category: "Academic Recognition"
  },
  {
    id: "2",
    title: "NPTEL Course Completion",
    description: "Introduction to Machine Learning — Elite + Silver — 75%",
    date: "2025",
    category: "Academic"
  },
  {
    id: "3",
    title: "IEEE Academic Publication",
    description: "Published research contribution in IEEE Xplore",
    date: "2025",
    category: "Research",
    link: "https://ieeexplore.ieee.org/document/11566647"
  },
  {
    id: "4",
    title: "Project Expo Participation",
    description: "Presented project work and engaged in technical demonstration and interaction",
    date: "2025",
    category: "Event"
  },
  {
    id: "5",
    title: "MIT HackVerse Participation",
    description: "Participated in MIT-organized hackathon event",
    date: "2025",
    category: "Hackathon"
  }
];

export const certificationsData: Certification[] = [
  {
    id: "1",
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    date: "2025",
    category: "AI / ML",
    certificateUrl: undefined // Placeholder for certificate image
  }
];

// Gallery images are served from client/public/images/.
// To replace these placeholders, add your own files there and update the imageUrl paths.
export const galleryData: GalleryItem[] = [
  {
    id: "gallery-1",
    imageUrl: "/images/chancellor 2025.jpeg",
    caption: "Chancellor's List Award 2025",
    category: "Chancellor's List",
    date: "2025",
  },
  {
    id: "gallery-2",
    imageUrl: "/images/project expo.jpeg",
    caption: "Project Expo showcase with live demo booth",
    category: "Project Expo",
    date: "2025",
  },
  {
    id: "gallery-3",
    imageUrl: "/images/MIT HACKATHON.jpg",
    caption: "MIT Hackathon teamwork and presentation",
    category: "Hackathons",
    date: "2025",
  },
  {
    id: "gallery-4",
    imageUrl: "/images/PES hackathon gallery1.jpg",
    caption: "PES Hackathon working session",
    category: "Hackathons",
    date: "2025",
  },
  {
    id: "gallery-5",
    imageUrl: "/images/paper publication.jpeg",
    caption: "Academic publication achievement",
    category: "Academic Journey",
    date: "2025",
  },
  {
    id: "gallery-6",
    imageUrl: "/images/HAL aerothon certificate.jpg",
    caption: "Technical event participation certificate",
    category: "Technical Events",
    date: "2024",
  },
  {
    id: "gallery-7",
    imageUrl: "/images/NPTEL.jpg",
    caption: "NPTEL course completion certificate",
    category: "Certificates",
    date: "2025",
  },
];

export const skillCategories = [
  "Programming Foundations",
  "Frontend Development",
  "Backend & APIs",
  "Mobile Development",
  "AI / ML Project Experience",
  "Databases & Services",
  "Developer Tools"
];

export const projectCategories = [
  "Featured Projects",
  "Other Projects"
];

export const achievementCategories = [
  "Academic Recognition",
  "Academic",
  "Research",
  "Event",
  "Hackathon"
];

export const certificationCategories = [
  "Academic",
  "AI / ML",
  "Internship",
  "Technical",
  "Hackathon / Event"
];

export const galleryCategories = [
  "All",
  "Chancellor's List",
  "Project Expo",
  "Hackathons",
  "Technical Events",
  "Academic Journey",
  "Project Work",
  "Certificates"
];
