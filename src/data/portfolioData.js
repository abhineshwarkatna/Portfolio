export const portfolioConfig = {
  personalInfo: {
    name: "KATNA ABHINESHWAR",
    headline: "Hi, I'm KATNA ABHINESHWAR",
    subheadline: "Creative Developer • AI/ML Enthusiast • Embedded Systems Explorer • Designer",
    typingRoles: [
      "Full Stack Developer",
      "AI/ML Enthusiast",
      "Embedded Systems Developer",
      "UI/UX Designer",
      "Photographer",
      "Creative Technologist",
      "Entrepreneur"
    ],
    introduction: "I'm passionate about building meaningful technology, exploring AI and embedded systems, creating visually engaging digital experiences, and turning innovative ideas into real-world solutions.",
    aboutNarrative: "I'm a technology enthusiast who enjoys combining engineering, creativity, design, and innovation. My interests span software development, artificial intelligence, embedded systems, web technologies, photography, visual design, and entrepreneurship.",
    interestsList: [
      "Building projects",
      "Learning new technologies",
      "Participating in hackathons",
      "Designing interfaces",
      "Photography",
      "Video editing",
      "Creating innovative solutions",
      "Exploring business ideas"
    ],
    resumePath: "/resume/abhineshwar-resume.pdf", // Placeholder resume path
    stats: [
      { label: "Projects Built", value: "15+", description: "Full stack, embedded & ML" },
      { label: "Hackathons Participated", value: "5+", description: "Competitive coding & building" },
      { label: "Technologies Explored", value: "20+", description: "Languages, IDEs & frameworks" },
      { label: "Creative Projects", value: "50+", description: "Photography & video works" }
    ]
  },

  socials: {
    github: "https://github.com/abhineshwar-placeholder",
    linkedin: "https://linkedin.com/in/abhineshwar-placeholder",
    instagram: "https://instagram.com/abhineshwar-placeholder",
    youtube: "https://youtube.com/c/abhineshwar-placeholder",
    email: "mailto:abhineshwar.placeholder@gmail.com"
  },

  skills: [
    {
      category: "Programming",
      items: [
        { name: "C", level: 80 },
        { name: "C++", level: 75 },
        { name: "Java", level: 70 },
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 80 }
      ]
    },
    {
      category: "Web Development",
      items: [
        { name: "HTML5 / CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 80 },
        { name: "React.js", level: 85 },
        { name: "Node.js", level: 75 },
        { name: "Vite & Tooling", level: 80 }
      ]
    },
    {
      category: "AI / Machine Learning",
      items: [
        { name: "Python (ML Stack)", level: 85 },
        { name: "NumPy & Pandas", level: 80 },
        { name: "Scikit-Learn", level: 80 },
        { name: "Data Preprocessing", level: 85 },
        { name: "Classification Models", level: 80 },
        { name: "PCA (Dimensionality Reduction)", level: 75 }
      ]
    },
    {
      category: "Embedded Systems",
      items: [
        { name: "STM32 Microcontrollers", level: 75 },
        { name: "GPIO Programming", level: 80 },
        { name: "HAL Libraries", level: 75 },
        { name: "Clock Configuration", level: 70 },
        { name: "Embedded C", level: 80 },
        { name: "Hardware Interfacing", level: 75 }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "STM32CubeIDE", level: 75 },
        { name: "Adobe After Effects", level: 70 },
        { name: "Figma", level: 80 }
      ]
    },
    {
      category: "Creative Skills",
      items: [
        { name: "Photography", level: 85 },
        { name: "Graphic Design", level: 75 },
        { name: "UI/UX Design", level: 80 },
        { name: "Video Editing", level: 80 },
        { name: "Motion Graphics", level: 70 }
      ]
    }
  ],

  projects: [
    {
      id: "project-1",
      name: "AI-Based CKD Risk Stratification Model",
      category: "Artificial Intelligence / Machine Learning / Healthcare",
      shortDescription: "An AI-powered system designed to classify patients into Chronic Kidney Disease risk categories using clinical and historical health indicators.",
      longDescription: "This project represents a complete machine learning pipeline developed during the ALGOMATH DATATHON. It processes multiple medical input parameters to stratify patients into low, medium, or high CKD risk categories, enabling preemptive clinical intervention.",
      problem: "Chronic Kidney Disease is often diagnosed in late stages due to subtle initial symptoms. Manual evaluation of multi-dimensional clinical parameters is error-prone and time-consuming for clinicians.",
      solution: "An automated ML classification pipeline that analyzes clinical values, handles missing metrics, normalizes distributions, and uses ensemble techniques to accurately categorize risk profiles.",
      features: [
        "Interactive patient health dashboard for data input",
        "Clinical metric inputs: Age, Blood Pressure, Sugar Level, Hemoglobin, Hypertension, WBC, RBC, Sodium, Potassium",
        "Data preprocessing: Median/Mode imputation for missing data, IQR-based outlier detection, Label encoding, and StandardScaler normalization",
        "Model training: Comparative testing of Logistic Regression vs. Random Forest models",
        "Risk Output: Color-coded classification (Low, Medium, High Risk)",
        "Fully explanatory evaluation metrics dashboard"
      ],
      technologies: ["Python", "Pandas", "Scikit-learn", "NumPy", "React", "CSS Modules"],
      githubLink: "https://github.com/abhineshwar-placeholder/ckd-risk-stratification",
      liveDemoLink: null,
      context: "Built for ALGOMATH DATATHON (Winner)",
      image: "placeholder_ckd"
    },
    {
      id: "project-2",
      name: "ABHITUBE",
      category: "Web Development",
      shortDescription: "A YouTube-inspired video streaming platform featuring dynamic content loading, customizable layouts, and modal interfaces.",
      longDescription: "ABHITUBE is a fully-featured mock video platform that replicates the core UI/UX of modern media platforms. Built with responsive vanilla styling, it supports video categories, direct searches, video player pages, a mock upload layout, and dynamic sidebar controls.",
      problem: "Creating rich streaming applications requires highly fluid layouts that adapt immediately to client viewports while maintaining visual consistency.",
      solution: "Used clean semantic HTML structure combined with vanilla CSS glassmorphic cards and lightweight JavaScript state management to render smooth scroll, hover animations, and modals.",
      features: [
        "Fully responsive YouTube-like Grid layout",
        "Interactive Sidebar with navigation and toggle modes",
        "Dynamic search filters for matching tags and titles",
        "Popout Watch page containing mock video player and dynamic Recommended sidebar",
        "Interactive Upload Modal and Login Modal interfaces",
        "Stateful Like/Dislike count updates and Subscribe status toggles"
      ],
      technologies: ["HTML5", "CSS3 (Vanilla)", "JavaScript (ES6)"],
      githubLink: "https://github.com/abhineshwar-placeholder/abhitube",
      liveDemoLink: "https://abhitube-demo.placeholder.io",
      image: "placeholder_abhitube"
    },
    {
      id: "project-3",
      name: "STM32 Embedded Projects",
      category: "Embedded Systems",
      shortDescription: "Firmware routines developed for STM32 microcontrollers demonstrating hardware clock configuration, GPIO programming, and timer delay controls.",
      longDescription: "A collection of embedded software projects using the STM32 microcontroller. The primary focus is bare-metal/HAL configurations demonstrating registers management, clock system calibration, hardware interrupts, and precision LED modulation at varied frequencies.",
      problem: "Interfacing bare silicon with firmware requires exact timing systems, stable clock alignments, and optimized register routines to prevent hardware crashes.",
      solution: "Utilized STM32CubeIDE to write optimized Embedded C files utilizing the HAL (Hardware Abstraction Layer) libraries, setting up dedicated clock trees and controlling GPIO registers directly.",
      features: [
        "Custom SysTick delay configuration and validation",
        "GPIO port toggling and configuration for on-board LEDs",
        "Dynamic clock configuration (PLL, HSI, HSE selection)",
        "Varied LED blink frequencies based on timer interrupts",
        "Hardware simulation visualizer showing GPIO pin states"
      ],
      technologies: ["Embedded C", "STM32CubeIDE", "HAL Libraries", "GPIO Registers", "ARM Cortex-M"],
      githubLink: "https://github.com/abhineshwar-placeholder/stm32-embedded",
      liveDemoLink: null,
      image: "placeholder_stm32"
    },
    {
      id: "project-4",
      name: "Window Integrated Air Purification System",
      category: "Design Thinking & Innovation",
      shortDescription: "A physical system design and mechanical prototype conceptualized to integrate air purification directly into home window frames.",
      longDescription: "Developed under the principles of Design Thinking, this project details a system layout integrating mechanical ventilation and multi-layer filtration (HEPA + Carbon) directly within window architectures, utilizing wind pressure and miniature active fans to filter incoming outdoor air.",
      problem: "Indoors suffer from stale air, but opening windows introduces particulate matter (PM2.5), pollen, and external pollutants directly into living spaces.",
      solution: "An innovative, space-saving window integration containing an active fan array, mechanical shutter gates, a HEPA filtration membrane, and low-noise air flow pathways.",
      features: [
        "Structured Design Thinking roadmap: Empathize, Define, Ideate, Prototype, Test",
        "Detailed physical cross-section layout schematics",
        "Smart automated shutter controls relying on air quality indexes (AQI)",
        "Optimized modular filters for easy user replacement",
        "Aesthetic CAD mockup integrations with modern window systems"
      ],
      technologies: ["Design Thinking", "CAD Modeling", "Aerosol Physics", "Innovation prototyping"],
      githubLink: null,
      liveDemoLink: null,
      image: "placeholder_airpurifier"
    },
    {
      id: "project-5",
      name: "PCA Image Compression",
      category: "Python / Machine Learning / Image Processing",
      shortDescription: "An interactive image compression tool implementing Principal Component Analysis (PCA) for image data dimensionality reduction.",
      longDescription: "This Python application implements Principal Component Analysis (PCA) algorithms from scratch and using Scikit-Learn to compress color and grayscale images. It demonstrates the math behind Eigenvalues, Eigenvectors, Covariance Matrices, and reconstruction quality based on the selected principal component threshold.",
      problem: "Raw high-resolution image assets consume substantial bandwidth and memory storage, creating a need for lossy compression techniques that retain critical semantic elements.",
      solution: "Utilized singular value decomposition (SVD) and matrix projection to reduce image matrix dimensions down to a specified percentage of explained variance, reconstructing the compressed result on demand.",
      features: [
        "Interactive slider to select number of Principal Components",
        "Graphical pipeline showing: Original Image → Gray scaling → Covariance Matrix → PCA Projection → Dimension Reduction → Compressed Reconstruction",
        "Real-time calculations of explained variance ratio and file-size reduction percentage",
        "Side-by-side PSNR (Peak Signal-to-Noise Ratio) quality metrics output"
      ],
      technologies: ["Python", "NumPy", "Scikit-learn", "OpenCV / Pillow", "Matplotlib"],
      githubLink: "https://github.com/abhineshwar-placeholder/pca-image-compression",
      liveDemoLink: null,
      image: "placeholder_pca"
    }
  ],

  achievements: [
    {
      id: "achieve-1",
      title: "Hackathon Winner - 1st Place",
      event: "ALGOMATH DATATHON",
      organizer: "[Add Event Organizer Placeholder]",
      date: "[Add Event Date Placeholder]",
      project: "AI-Based Chronic Kidney Disease Risk Stratification Model",
      description: "Led the development and algorithmic optimization of the winning ML model. Delivered the mathematical foundation, clean data preprocessing pipeline, and presented the functional prototype to a panel of expert judges.",
      skillsHighlighted: ["Mathematical Foundations", "Machine Learning", "Data Analysis", "Team Collaboration", "Technical Presentation", "Rapid Prototyping"],
      certificateLink: "[Add Certificate Link Placeholder]",
      teamMembers: ["[Add Team Member 1]", "[Add Team Member 2]"]
    }
  ],

  education: [
    {
      institution: "KL University (Koneru Lakshmaiah University)",
      campus: "Hyderabad",
      degree: "[Add Exact Degree / Major e.g., B.Tech in Computer Science & Engineering]",
      duration: "[Add Start Year] - [Add Graduation Year]",
      cgpa: "[Add CGPA / Grades Placeholder]",
      relevantAreas: [
        "Computer Science",
        "Programming (C, C++, Java, Python)",
        "Web Development",
        "AI / Machine Learning",
        "Embedded Systems",
        "Design Thinking",
        "Entrepreneurship"
      ]
    }
  ],

  experience: [
    {
      role: "AI / ML Developer (Project-based)",
      organization: "Research & Datathons",
      duration: "[Add Timeline Placeholder]",
      description: "Designed, tested, and optimized an automated healthcare risk classifier using statistical modeling, outliers preprocessing, and ensemble learning.",
      achievements: [
        "Achieved 1st place in ALGOMATH DATATHON with the CKD Risk Stratification Model",
        "Developed automated preprocessing routines utilizing IQR and StandardScaler pipelines"
      ]
    },
    {
      role: "Frontend Developer (Project-based)",
      organization: "Personal Projects & Web Labs",
      duration: "[Add Timeline Placeholder]",
      description: "Constructed responsive, modern single-page applications and streaming clones utilizing glassmorphism designs, pure styling protocols, and dynamic state scripts.",
      achievements: [
        "Created ABHITUBE, a YouTube clone built completely with raw HTML, CSS, and JS",
        "Designed flexible, reusable layout utilities utilizing CSS Custom Properties"
      ]
    },
    {
      role: "Embedded Firmware Engineer (Project-based)",
      organization: "Hardware Design Lab",
      duration: "[Add Timeline Placeholder]",
      description: "Programmed ARM Cortex-M microcontrollers to perform clock trees configurations, GPIO control operations, and sensor integration sequences.",
      achievements: [
        "Implemented STM32 LED blinking controller routines using HAL delay hooks",
        "Configured phase-locked loop (PLL) registers to control system frequencies"
      ]
    },
    {
      role: "Innovation & Design Thinker (Project-based)",
      organization: "Product Incubation Hub",
      duration: "[Add Timeline Placeholder]",
      description: "Applied Design Thinking methodologies to conceptualize domestic purification mechanisms. Created prototype architectures and CAD diagrams.",
      achievements: [
        "Designed an integrated active air purifier built directly into standard window frame channels"
      ]
    }
  ],

  certifications: [
    {
      id: "cert-1",
      name: "[Add Certification Name Placeholder]",
      issuer: "[Add Issuing Organization Placeholder]",
      date: "[Add Date Placeholder]",
      credentialId: "[Add Credential ID Placeholder]",
      credentialLink: "#"
    },
    {
      id: "cert-2",
      name: "[Add Certification Name Placeholder]",
      issuer: "[Add Issuing Organization Placeholder]",
      date: "[Add Date Placeholder]",
      credentialId: "[Add Credential ID Placeholder]",
      credentialLink: "#"
    },
    {
      id: "cert-hackathon",
      name: "Algomath Datathon Winner Certificate",
      issuer: "Algomath Organization Committee",
      date: "[Add Date Placeholder]",
      credentialId: "ALGOMATH-WINNER-2026-ABHI",
      credentialLink: "#"
    }
  ],

  creativeInterests: {
    heading: "Beyond Code",
    tagline: "Combining Engineering Rigor with Artistic Expression",
    description: "I believe that the most impactful technologies exist at the intersection of engineering and creativity. When I'm not writing firmware or coding AI pipelines, I channels my energy into visual design, photography, and video systems.",
    items: [
      { id: "creative-photo", icon: "Camera", title: "Photography", desc: "Capturing visual stories, architectural symmetry, and dynamic lighting. Specializing in urban, street, and close-up perspective photography." },
      { id: "creative-design", icon: "Palette", title: "Art & Design", desc: "Crafting beautiful, user-centered layouts, wireframes, and corporate visual systems inside Figma and Illustrator." },
      { id: "creative-video", icon: "Video", title: "Video Editing", desc: "Assembling narrative stories, color grading raw footages, and pacing edits to build high-impact videos." },
      { id: "creative-motion", icon: "Cpu", title: "Motion Graphics", desc: "Synthesizing vector animations, kinetics typography, and visual transitions inside After Effects." },
      { id: "creative-innovate", icon: "Lightbulb", title: "Innovation", desc: "Applying structural design-thinking methodologies to daily life hurdles and prototyping physical answers." },
      { id: "creative-entrepreneur", icon: "Rocket", title: "Entrepreneurship", desc: "Analyzing business potentials, scaling digital models, and pitching innovative systems to mentors." }
    ],
    gallery: [
      { id: "gal-1", category: "Photography", title: "Architectural Symmetry", placeholderText: "📷 Photography - City Skyscraper", detail: "Street capture focusing on perspective lines and sunset shadows." },
      { id: "gal-2", category: "Design", title: "Glassmorphic Dashboard Design", placeholderText: "🎨 Figma UI - Healthcare Analytics", detail: "Mockup interface built with glassmorphic cards and glowing metrics." },
      { id: "gal-3", category: "Technology", title: "STM32 Lab Setup", placeholderText: "💻 Embedded - STM32 Development Board", detail: "Active testing of GPIO lines hooked to an oscilloscope." },
      { id: "gal-4", category: "Photography", title: "Long Exposure Night Lights", placeholderText: "📷 Photography - Traffic Light Trails", detail: "A study of motion and light painting in urban spaces." },
      { id: "gal-5", category: "Projects", title: "ABHITUBE Dashboard UI", placeholderText: "💻 Web Dev - ABHITUBE Mockup", detail: "Clean desktop feed of the YouTube clone project." },
      { id: "gal-6", category: "Design", title: "Motion Graphics Vector Asset", placeholderText: "✨ Design - Vector Circuit Overlay", detail: "Futuristic digital overlay pattern designed for video integrations." }
    ]
  },

  githubActivity: {
    username: "abhineshwar-placeholder",
    profileLink: "https://github.com/abhineshwar-placeholder",
    pinnedRepos: [
      { name: "ckd-risk-stratification", desc: "AI-based Chronic Kidney Disease risk stratification pipeline using Random Forest and preprocessing.", lang: "Python", stars: 12, forks: 2 },
      { name: "abhitube", desc: "A YouTube-inspired media streaming interface created using modular, semantic HTML5, CSS3, and ES6 JS.", lang: "JavaScript", stars: 15, forks: 4 },
      { name: "stm32-embedded", desc: "C routines for STM32 microcontrollers, registers settings, and custom delay loops.", lang: "C", stars: 8, forks: 1 },
      { name: "pca-compression", desc: "Principal Component Analysis image compression tool built using NumPy and Scikit-Learn.", lang: "Python", stars: 9, forks: 3 }
    ]
  }
};
