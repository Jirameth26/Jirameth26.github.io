export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  summary: string;
  image: string;
  imageAlt: string;
  tech: string[];
  githubUrl: string;
}

export interface EducationItem {
  period: string;
  school: string;
  url: string;
  location: string;
  degree: string;
  details?: string;
  coursework?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  thumbnail?: string;
  pdfUrl?: string;
  verifyUrl?: string;
  note?: string;
}

export const PROFILE = {
  name: "Jirameth Juikumjorn",
  role: "Computer Science Student, Year 3",
  tagline: "Building applied ML models and full-stack web systems.",
  availability: "Open for ML and software engineering internships",
  location: "Pathum Thani, Thailand",
  email: "jirameth.juikumjorn@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=jirameth.juikumjorn@gmail.com",
  phone: "+66 92-587-7117",
  phoneHref: "tel:+66925877117",
  github: "https://github.com/Jirameth26",
  instagram: "https://www.instagram.com/jiiramethh/",
  resumeUrl: "/resume.html",
};

export const NAV_SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "evsense-th",
    title: "EVSense TH",
    role: "Senior Capstone Project",
    period: "Nov 2026 – Present",
    summary:
      "Offline-first Android app and ML pipeline that predicts EV energy consumption in Thailand without OBD-II hardware, using an OMODA C5 EV 2026 testbed.",
    image: "/projects/evsense.jpg",
    imageAlt: "OMODA C5 EV 2026 testbed vehicle for EVSense TH",
    tech: [
      "Flutter",
      "FastAPI",
      "SQLite",
      "Python",
      "XGBoost",
      "LightGBM",
      "Weather & Elevation APIs",
    ],
    githubUrl: "https://github.com/Jirameth26/Project-EVSense",
  },
  {
    id: "smart-recycling-bin",
    title: "SmartRecyclingBin",
    role: "AI / ML Team Project",
    period: "Sep 2026 – Nov 2026",
    summary:
      "Real-time camera waste classifier built with MobileNetV2 and OpenCV, enforcing a 95% confidence threshold inside a live Streamlit interface.",
    image: "/projects/smartbin-og.jpg",
    imageAlt: "SmartRecyclingBin live Streamlit camera classification screen",
    tech: [
      "Python",
      "MobileNetV2",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Streamlit",
    ],
    githubUrl: "https://github.com/Jirameth26/SmartRecyclingBin",
  },
  {
    id: "foundit",
    title: "FoundIT",
    role: "Full-Stack Web Application",
    period: "Sep 2026 – Nov 2026",
    summary:
      "Campus lost-and-found web app for reporting, filtering, and tracking item claims, backed by UML workflows and a normalized MySQL schema.",
    image: "/projects/foundit.png",
    imageAlt: "FoundIT campus lost-and-found web application",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "UML & ER", "XAMPP"],
    githubUrl: "https://github.com/Jirameth26/FoundIT",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2024 – Present",
    school: "Rajamangala University of Technology Thanyaburi (RMUTT)",
    url: "https://www.rmutt.ac.th/",
    location: "Pathum Thani, Thailand",
    degree: "B.Sc. in Computer Science (Year 3)",
    details:
      "Coursework focused on machine learning, software engineering, UML and ER system design, relational databases, and full-stack web development.",
    coursework: [
      "Machine Learning",
      "Software Engineering",
      "UML & ER System Design",
      "Relational Databases",
      "Full-Stack Web Development",
    ],
  },
  {
    period: "2018 – 2024",
    school: "Suankularb Wittayalai Rangsit School",
    url: "https://main.skr.ac.th/",
    location: "Pathum Thani, Thailand",
    degree: "Lower & Upper Secondary, Math–English Program",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Python", "Java", "JavaScript", "PHP", "HTML", "CSS", "SQL"],
  },
  {
    category: "AI & ML",
    items: [
      "TensorFlow",
      "Keras",
      "OpenCV",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
    ],
  },
  {
    category: "Web & Mobile",
    items: ["FastAPI", "Streamlit", "Flutter"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQLite", "phpMyAdmin"],
  },
  {
    category: "Tools & Cloud",
    items: ["Git", "GitHub", "UML & ER Diagrams", "XAMPP", "AWS"],
  },
  {
    category: "Languages",
    items: ["Thai", "English", "Japanese"],
  },
];

export interface OrbitSkillInput {
  name: string;
  category: string;
  iconUrl?: string;
}

export const ORBIT_SKILLS: OrbitSkillInput[] = [
  {
    name: "Python",
    category: "Programming",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
  {
    name: "Java",
    category: "Programming",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "JavaScript",
    category: "Programming",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "PHP",
    category: "Programming",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  },
  {
    name: "HTML / CSS",
    category: "Programming",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    name: "TensorFlow",
    category: "AI & ML",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "OpenCV",
    category: "AI & ML",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
  },
  {
    name: "scikit-learn",
    category: "AI & ML",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    name: "FastAPI",
    category: "Web & Mobile",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "Streamlit",
    category: "Web & Mobile",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg",
  },
  {
    name: "Flutter",
    category: "Web & Mobile",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
  },
  {
    name: "MySQL",
    category: "Databases",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "SQLite",
    category: "Databases",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  },
  {
    name: "Git",
    category: "Tools & Cloud",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    name: "AWS",
    category: "Tools & Cloud",
    iconUrl: "/logos/aws.svg",
  },
  {
    name: "UML & ER",
    category: "Tools & Cloud",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "aws-ml",
    title: "AWS Academy Graduate: Machine Learning Foundations",
    issuer: "AWS Academy",
    date: "Oct 2026",
    thumbnail: "/certificates/aws-ml-foundations.jpg",
    pdfUrl: "/certificates/aws-ml-foundations.pdf",
    verifyUrl: "https://www.credly.com/go/PPwbsHRd",
    note: "20-hour training badge covering ML pipelines, feature engineering, and AWS SageMaker, Rekognition, and Lex fundamentals.",
  },
  {
    id: "pearson-genai",
    title: "Generative AI Foundations",
    issuer: "Pearson / Certiport",
    date: "Aug 2026",
    thumbnail: "/certificates/pearson-genai-foundations.jpg",
    pdfUrl: "/certificates/pearson-genai-foundations.pdf",
    note: "Certification covering generative model concepts, prompt design, and responsible AI practices.",
  },
];
