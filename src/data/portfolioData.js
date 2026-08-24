/**
 * Portfolio Data for Shreyanka S. M.
 * Strict adherence to verified profile information.
 * Placeholders are cleanly exposed for easy updating.
 */

export const personalInfo = {
  name: "Shreyanka S. M.",
  shortName: "Shreyanka",
  title: "B.Tech Student | Artificial Intelligence & Data Science",
  tagline: "Passionate about Artificial Intelligence, Generative AI, Computer Vision, Data Science & Analytics, and building technology-driven solutions.",
  status: "Currently Pursuing",
  degree: "B.Tech – Artificial Intelligence and Data Science",
  email: "shreyanka023@gmail.com",
  phone: "7019950216",
  location: "India", // General regional placeholder
  // Social link placeholders - configured cleanly for adding real URLs later
  socialLinks: {
    github: null, // Replace with your GitHub profile URL (e.g. "https://github.com/username")
    linkedin: null, // Replace with your LinkedIn profile URL (e.g. "https://linkedin.com/in/username")
  },
};

export const aboutData = {
  summary:
    "Motivated and enthusiastic B.Tech student specializing in Artificial Intelligence and Data Science, with a strong interest in emerging technologies and practical problem-solving. Interested in exploring Generative AI, Computer Vision & Image Processing, and Data Science & Analytics. Possesses foundational programming skills in Python and C, with hands-on experience developing mini projects and an IoT-based automated toll system.",
  highlights: [
    {
      value: "B.Tech",
      label: "AI & Data Science",
      subtext: "Current Specialization",
      icon: "GraduationCap",
    },
    {
      value: "2+",
      label: "Programming Languages",
      subtext: "Python & C",
      icon: "Code2",
    },
    {
      value: "Multiple",
      label: "Mini Projects",
      subtext: "Foundational & Applied",
      icon: "FolderGit2",
    },
    {
      value: "1",
      label: "IoT Project",
      subtext: "Hardware & Automation",
      icon: "Cpu",
    },
  ],
  coreAttributes: [
    {
      title: "Problem Solver",
      desc: "Eager to tackle complex computational and analytical problems with structured logic.",
    },
    {
      title: "Continuous Learner",
      desc: "Passionate about keeping pace with modern Generative AI and Computer Vision advancements.",
    },
    {
      title: "Practical Builder",
      desc: "Bridging theoretical algorithms with hands-on IoT hardware and software solutions.",
    },
  ],
};

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Artificial Intelligence and Data Science",
    status: "Currently Pursuing",
    description:
      "Specialized undergraduate engineering coursework focused on core Artificial Intelligence concepts, Data Science paradigms, algorithm design, and applied computational systems.",
    isCurrent: true,
    // Placeholders clearly designated for future customization
    placeholders: {
      institution: "[College / University Name]",
      batch: "[Batch / Graduation Year]",
      academicFocus: "AI, Data Science, Machine Learning Foundations & Programming",
    },
  },
];

export const interestsData = [
  {
    id: "gen-ai",
    title: "Generative AI",
    description:
      "Exploring modern generative artificial intelligence technologies and their applications.",
    icon: "Sparkles",
    accentColor: "from-blue-500 to-indigo-500",
    tags: ["LLMs", "Deep Learning", "Generative Models"],
  },
  {
    id: "computer-vision",
    title: "Computer Vision & Image Processing",
    description:
      "Interested in computer vision, image understanding, and image-processing techniques.",
    icon: "ScanFace",
    accentColor: "from-cyan-500 to-blue-600",
    tags: ["Image Processing", "Feature Extraction", "Visual Recognition"],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    description:
      "Interested in extracting meaningful insights from data through analysis and visualization.",
    icon: "BarChart3",
    accentColor: "from-purple-500 to-pink-500",
    tags: ["Data Analysis", "Insights Extraction", "Visualization"],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Interested in intelligent systems and practical AI applications.",
    icon: "BrainCircuit",
    accentColor: "from-violet-500 to-indigo-600",
    tags: ["Intelligent Agents", "Algorithmic Logic", "AI Solutions"],
  },
  {
    id: "iot-systems",
    title: "IoT & Smart Systems",
    description:
      "Interested in automation, connected devices, and smart technology solutions.",
    icon: "Network",
    accentColor: "from-emerald-500 to-teal-600",
    tags: ["Hardware Automation", "Sensors", "Smart Tech"],
  },
];

export const skillsData = {
  programmingLanguages: [
    {
      name: "Python",
      badge: "Core Skill",
      category: "Programming",
      details: "Used for AI explorations, problem solving, data scripts, and mini project implementations.",
      icon: "Code2",
    },
    {
      name: "C",
      badge: "Core Skill",
      category: "Programming",
      details: "Used for system programming fundamentals, algorithmic logic, memory concepts, and foundational exercises.",
      icon: "Terminal",
    },
  ],
  technicalAreas: [
    {
      title: "Artificial Intelligence",
      label: "Core Domain",
      description: "Intelligent systems, heuristic search, foundational AI paradigms.",
      icon: "BrainCircuit",
    },
    {
      title: "Data Science",
      label: "Core Domain",
      description: "Data handling, pattern discovery, exploratory statistical analysis.",
      icon: "Database",
    },
    {
      title: "Computer Vision",
      label: "Specialization Interest",
      description: "Image processing, spatial features, visual pattern understanding.",
      icon: "Eye",
    },
    {
      title: "Image Processing",
      label: "Specialization Interest",
      description: "Filtering, transformations, digital image enhancement techniques.",
      icon: "Layers",
    },
    {
      title: "IoT (Internet of Things)",
      label: "Applied Hardware",
      description: "Sensor integration, embedded controllers, automated smart flows.",
      icon: "Cpu",
    },
    {
      title: "Problem Solving",
      label: "Analytical",
      description: "Algorithmic thinking, structured debugging, logical design.",
      icon: "Lightbulb",
    },
  ],
};

export const projectsData = [
  {
    id: "automated-toll-system",
    title: "Automated Toll System – IoT Project",
    category: "IoT & Hardware Automation",
    badge: "Featured IoT Project",
    description:
      "Developed an IoT-based automated toll system designed to automate the toll collection process using electronic components and sensors. The project provided practical experience in IoT concepts, hardware integration, automation, and system development.",
    extendedDetails: {
      highlights: [
        "Automated vehicle identification & barrier triggering mechanisms",
        "Integration of sensors for vehicle presence detection",
        "Practical hardware-to-logic interface design",
        "Demonstrated reduced queue wait times and manual toll dependency",
      ],
      keyLearning:
        "Hands-on sensor calibration, embedded hardware interfacing, and real-time event-driven automation.",
    },
    tags: ["IoT", "Automation", "Sensors", "Hardware Integration"],
    icon: "Radio",
    githubUrl: null, // Placeholder: Add your GitHub repo link when ready
    demoUrl: null, // Placeholder: Add live demo or video link when ready
  },
  {
    id: "python-c-mini-projects",
    title: "Python & C Mini Projects",
    category: "Software Development & Algorithms",
    badge: "Core Programming",
    description:
      "Completed several mini projects and programming exercises using Python and C, strengthening problem-solving abilities, programming fundamentals, logical thinking, and practical implementation skills.",
    extendedDetails: {
      highlights: [
        "Implemented data structures and algorithmic routines in C",
        "Built modular Python scripts for computational automation and logic testing",
        "Practiced structured debugging, file operations, and clean code principles",
        "Created console-based utility applications and arithmetic engines",
      ],
      keyLearning:
        "Solidified algorithmic foundation, memory allocation understanding, and structured Python scripting.",
    },
    tags: ["Python", "C", "Programming", "Problem Solving"],
    icon: "FolderGit2",
    githubUrl: null, // Placeholder: Add your GitHub repo link when ready
    demoUrl: null,
  },
];

export const careerObjective = {
  statement:
    "To build a strong career in Artificial Intelligence and Data Science by continuously developing technical and analytical skills, working on innovative projects, and applying emerging technologies such as Generative AI and Computer Vision to solve real-world problems.",
  targetRoles: [
    "AI & Data Science Engineer",
    "Computer Vision Enthusiast",
    "Generative AI Explorer",
    "IoT & Smart Systems Builder",
  ],
};

export const contactData = {
  heading: "Let's Connect",
  subheading:
    "I’m always interested in learning, building innovative projects, and exploring opportunities in Artificial Intelligence and Data Science.",
  email: "shreyanka023@gmail.com",
  phone: "7019950216",
  statusNote: "Open to discussions, project collaborations, and learning opportunities.",
};
