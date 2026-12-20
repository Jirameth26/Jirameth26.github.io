export interface ProjectCaseStudy {
  id: string;
  name: string;
  badge: string;
  period: string;
  highlight: string;
  image: string;
  url?: string;
  liveUrl?: string;
  description: string;
  tech: readonly string[];
  caseStudy: {
    problem: string;
    approach: string;
    highlights: readonly string[];
    takeaway: string;
  };
}

export interface SkillItem {
  name: string;
  iconUrl?: string;
  fallbackIcon?: "database" | "workflow";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  meta: string;
  issued?: string;
  credentialId?: string;
  imagePath?: string;
  pdfPath?: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export const portfolioData = {
  name: "Jirameth Juikumjorn",
  shortName: "Jirameth",
  nickname: "Jui",
  initials: "JJ",
  avatarPath: "/avatar.jpg",
  role: "Computer Science Student @ RMUTT",
  status: "Open for ML & Software Engineering Internships",
  summary:
    "Third-year Computer Science student at RMUTT focused on training machine learning models, working with real-world data, system design, and building practical software applications.",
  location: "Pathum Thani, Thailand",
  email: "jirameth.juikumjorn@gmail.com",
  phone: "0925877117",
  githubUrl: "https://github.com/Jirameth26",
  githubHandle: "Jirameth26",
  cvPath: "/Jirameth_Juikumjorn_CV.pdf",

  languages: [
    { name: "Thai", level: "Native" },
    { name: "English", level: "Intermediate" },
    { name: "Japanese", level: "Basic (Listening & Speaking)" },
  ],

  featuredProject: {
    id: "evsense-th",
    name: "EVSense TH",
    badge: "Senior Project · In Progress",
    period: "2026 – Present",
    highlight: "OMODA C5 EV 2026 Case Study",
    image: "/projects/evsense.jpg",
    subtitle: "Offline-First EV Energy Tracking & ML Prediction",
    description:
      "Android application built without OBD-II hardware (OMODA C5 EV 2026 case study) that captures real-world driving data from smartphone sensors and external APIs to train machine learning models for EV energy consumption prediction.",
    pipeline: [
      {
        step: "01",
        title: "Real-World Data Collection",
        detail: "Smartphone sensors + Weather API + Elevation API",
      },
      {
        step: "02",
        title: "Offline-First Storage & API",
        detail: "Flutter client synced with SQLite & FastAPI backend",
      },
      {
        step: "03",
        title: "ML Model Training",
        detail: "Feature engineering & XGBoost / LightGBM prediction",
      },
    ],
    tech: ["Python", "FastAPI", "SQLite", "Flutter", "XGBoost / LightGBM"],
    caseStudy: {
      problem:
        "Most EV energy monitoring tools require physical OBD-II dongles and constant internet connectivity, making everyday real-world trip tracking inconvenient for typical drivers in Thailand.",
      approach:
        "Designed an offline-first Android data collection architecture (Flutter + SQLite + FastAPI) using the OMODA C5 EV 2026 as a real-world case study, enriching trip logs with smartphone sensors, Weather API, and Elevation API to train tabular ML models.",
      highlights: [
        "Offline-first local persistence in SQLite with structured sync to FastAPI backend.",
        "Feature engineering combining speed/acceleration profiles, road elevation gradients, and ambient weather conditions.",
        "Evaluating gradient-boosted trees (XGBoost / LightGBM) and researching Transfer Learning & Domain Adaptation across driving patterns.",
      ],
      takeaway:
        "Real-world ML accuracy depends heavily on clean sensor ingestion, consistent feature alignment, and reliable offline data capture before model tuning even begins.",
    },
  },

  projects: [
    {
      id: "smart-recycling-bin",
      name: "SmartRecyclingBin",
      badge: "AI / ML · Team Project",
      period: "Academic Project",
      highlight: "95% Confidence Threshold",
      image: "/projects/smartbin-og.jpg",
      url: "https://github.com/Jirameth26/SmartRecyclingBin",
      liveUrl: "https://smartrecyclingbin.streamlit.app/",
      description:
        "Real-time waste classification system using MobileNetV2 and OpenCV with an interactive Streamlit interface to accurately separate recyclable and non-recyclable items.",
      tech: ["Python", "MobileNetV2", "OpenCV", "TensorFlow / Keras", "Streamlit"],
      caseStudy: {
        problem:
          "Manual waste sorting is error-prone and inconsistent, while naive image classifiers frequently misclassify ambiguous objects when forced to guess at low confidence.",
        approach:
          "Trained and integrated a lightweight MobileNetV2 model with OpenCV video capture and a Streamlit web interface, enforcing a strict 95% confidence threshold to minimize false-positive recyclable classifications.",
        highlights: [
          "Lightweight MobileNetV2 backbone suitable for responsive real-time camera inference.",
          "95% confidence gate prevents uncertain items from contaminating recyclable bins.",
          "Clean Streamlit interface showing live frame predictions and classification status.",
        ],
        takeaway:
          "Pairing lightweight transfer-learning architectures with clear confidence thresholds makes ML prototypes much more reliable in real-world camera environments.",
      },
    },
    {
      id: "foundit",
      name: "FoundIT",
      badge: "Full-Stack Web",
      period: "Academic Project",
      highlight: "End-to-End CRUD & Search",
      image: "/projects/foundit.png",
      url: "https://github.com/Jirameth26/FoundIT",
      liveUrl: "https://foundit-online.infinityfreeapp.com/?i=1",
      description:
        "Full-stack lost-and-found web application for reporting, searching, filtering, and tracking item claims backed by a structured relational MySQL database.",
      tech: ["PHP", "HTML/CSS", "JavaScript", "MySQL", "XAMPP"],
      caseStudy: {
        problem:
          "Lost-and-found reports on campus are often scattered across chat groups and notice boards, making it difficult to search items or verify claim status.",
        approach:
          "Built a centralized full-stack web platform using PHP, HTML/CSS, JavaScript, and MySQL (phpMyAdmin on XAMPP) with structured relational tables and clear item lifecycle tracking.",
        highlights: [
          "Complete CRUD flows for posting lost/found items, filtering by category, and updating claim states.",
          "Normalized MySQL schema designed from ER & UML system diagrams.",
          "Straightforward, fast-loading interface for students and staff.",
        ],
        takeaway:
          "Solid upfront ER/UML modeling keeps full-stack feature iteration clean and prevents database inconsistencies as requirements grow.",
      },
    },
  ] satisfies ProjectCaseStudy[],

  skillGroups: [
    {
      title: "Languages",
      items: [
        {
          name: "Python",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        },
        {
          name: "Java",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
        },
        {
          name: "JavaScript",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
        },
        {
          name: "PHP",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
        },
        {
          name: "HTML/CSS",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        },
        {
          name: "SQL",
          fallbackIcon: "database",
        },
      ] satisfies SkillItem[],
    },
    {
      title: "AI & Machine Learning",
      items: [
        {
          name: "TensorFlow / Keras",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
        },
        {
          name: "OpenCV",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
        },
        {
          name: "scikit-learn",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
        },
        {
          name: "XGBoost / LightGBM (In Progress)",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        },
      ] satisfies SkillItem[],
    },
    {
      title: "Web & Mobile",
      items: [
        {
          name: "FastAPI",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
        },
        {
          name: "Streamlit",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg",
        },
        {
          name: "Flutter (Familiar)",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
        },
        {
          name: "MySQL",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
        },
        {
          name: "SQLite",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
        },
      ] satisfies SkillItem[],
    },
    {
      title: "Tools & Cloud",
      items: [
        {
          name: "Git / GitHub",
          iconUrl:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        },
        {
          name: "UML Diagrams",
          fallbackIcon: "workflow",
        },
        {
          name: "XAMPP",
          iconUrl: "https://cdn.simpleicons.org/xampp/FB7A24",
        },
        {
          name: "AWS (Foundations)",
          iconUrl: "/logos/aws.svg",
        },
      ] satisfies SkillItem[],
    },
  ],

  certifications: [
    {
      title: "AWS Academy Graduate — Machine Learning Foundations",
      issuer: "AWS Academy",
      meta: "Training Badge · 20 hours completed",
      issued: "Oct 2026",
      imagePath: "/certificates/aws-ml-foundations.jpg",
      pdfPath: "/certificates/aws-ml-foundations.pdf",
      verifyUrl: "https://www.credly.com/go/PPwbsHRd",
      verifyLabel: "Credly badge",
    },
    {
      title: "Generative AI Foundations",
      issuer: "Pearson · Certiport",
      meta: "Critical Career Skills · Mindstone",
      issued: "Aug 2026",
      credentialId: "h467-4wEr",
      imagePath: "/certificates/pearson-genai-foundations.jpg",
      pdfPath: "/certificates/pearson-genai-foundations.pdf",
      verifyUrl: "https://verify.certiport.com",
      verifyLabel: "Verify",
    },
    {
      title: "Generative AI Hackathon & X Campus",
      issuer: "Hackathon & Innovation Program",
      meta: "Participant · Applied AI Prototyping",
    },
  ] satisfies CertificationItem[],

  education: [
    {
      institution: "Rajamangala University of Technology Thanyaburi (RMUTT)",
      degree: "B.Sc. in Computer Science · Year 3",
      period: "2024 – Present",
      logo: "/logos/rmutt.png",
      detail:
        "Focused on Software Engineering, UML System Design, Machine Learning, and Full-Stack Web & Database Systems.",
    },
    {
      institution: "Suankularb Wittayalai Rangsit School",
      degree: "Lower & Upper Secondary · Math–English Program",
      period: "2018 – 2024",
      logo: "/logos/skr.jpg",
      detail:
        "Gold Medal Winner (68th) & 1st Runner-Up (69th) in Saw U Solo (Student Arts & Crafts); National Gold Medal Honorable Mention (2023); School Music Band & SKR FA Cup.",
    },
  ],

  interests: [
    { label: "Music Production & Guitar", type: "icon", icon: "music" },
    {
      label: "Football",
      type: "logo",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    },
    { label: "Consumer Tech & Gadgets", type: "icon", icon: "tech" },
    { label: "Automotive technology", type: "icon", icon: "ev" },
  ] as const,
} as const;
