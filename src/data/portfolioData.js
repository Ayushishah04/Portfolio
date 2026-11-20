export const portfolioData = {
  personal: {
    name: "Ayushi Shah",
    role: "Fresher Software Developer",
    subtitle: "BCA Graduate | J.C. Bose UST (YMCA)",
    headline: "Building modern, accessible web applications and solving problems with clean code.",
    aboutShort: "Enthusiastic and detail-oriented fresher software developer with a strong foundation in Data Structures, Algorithms, and Modern Web Technologies (React.js, JavaScript, HTML5/CSS3). Solved 200+ LeetCode problems and eager to contribute to impactful software engineering teams.",
    location: "Ballabgarh, Faridabad, Haryana, India",
    email: "ayushishah.0409@gmail.com",
    phone: "+91-8851225875",
    github: "https://github.com/Ayushishah04",
    githubUsername: "Ayushishah04",
    linkedin: "https://linkedin.com/in/ayushi-shah-89b7092a8",
    statusBadge: "Available for Immediate Fresher Roles",
    stats: [
      { label: "LeetCode Solved", value: "200+", subtext: "DSA & Problem Solving" },
      { label: "Graduation CGPA", value: "8.02", subtext: "BCA @ YMCA" },
      { label: "Degree", value: "BCA", subtext: "Completed @ YMCA UST" },
      { label: "Web Sites Built", value: "10+", subtext: "Internship & Practice" }
    ]
  },

  skills: {
    categories: [
      {
        name: "Programming Languages",
        id: "languages",
        description: "Core languages used for algorithmic problem solving and system development",
        items: [
          { name: "Java", level: "Proficient", icon: "coffee", highlight: true },
          { name: "C++", level: "Proficient", icon: "code", highlight: true },
          { name: "Python", level: "Proficient", icon: "terminal", highlight: true },
          { name: "JavaScript (ES6+)", level: "Proficient", icon: "zap", highlight: true },
          { name: "C", level: "Foundational", icon: "cpu" }
        ]
      },
      {
        name: "Web Technologies",
        id: "web",
        description: "Modern frontend and web development stack for interactive user interfaces",
        items: [
          { name: "React.js", level: "Proficient", icon: "layers", highlight: true },
          { name: "HTML5", level: "Advanced", icon: "layout" },
          { name: "CSS3 / Tailwind", level: "Advanced", icon: "palette" },
          { name: "JavaScript (ES6+)", level: "Proficient", icon: "zap" },
          { name: "Node.js (Basics)", level: "Familiar", icon: "server" },
          { name: "Responsive Design", level: "Advanced", icon: "smartphone" },
          { name: "REST APIs & JSON", level: "Intermediate", icon: "refresh-cw" }
        ]
      },
      {
        name: "Core CS Fundamentals",
        id: "core-cs",
        description: "Strong theoretical and practical bedrock essential for software engineers",
        items: [
          { name: "Data Structures & Algorithms", level: "Strong", icon: "git-branch", highlight: true },
          { name: "Object-Oriented Programming (OOP)", level: "Proficient", icon: "box", highlight: true },
          { name: "Operating Systems (OS)", level: "Core", icon: "hard-drive" },
          { name: "DBMS & SQL", level: "Core", icon: "database" },
          { name: "Computer Networks (CN)", level: "Core", icon: "globe" }
        ]
      },
      {
        name: "Databases & Tools",
        id: "tools",
        description: "Development tools, databases, version control, and platforms",
        items: [
          { name: "MySQL", level: "Intermediate", icon: "database" },
          { name: "Git & GitHub", level: "Proficient", icon: "git-pull-request", highlight: true },
          { name: "Linux Basics", level: "Familiar", icon: "terminal" },
          { name: "Google Cloud (Basic)", level: "Certified/Trained", icon: "cloud" },
          { name: "VS Code", level: "Primary IDE", icon: "monitor" },
          { name: "WordPress", level: "Experienced", icon: "file-text" }
        ]
      }
    ]
  },

  placeholderProject: {
    id: "devpulse-tracker",
    title: "DevPulse — Developer Streak & Sprint Hub",
    tagline: "A clean, modern workspace for fresher engineers to manage daily coding sprints, track LeetCode problem solving, and organize technical milestones.",
    type: "Featured React Application",
    badge: "Placeholder Project Showcase",
    summary: "Built as a modular client-side application with dynamic state management, interactive progress tracking, and accessible responsive design.",
    techStack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Local Storage", "Responsive Grid"],
    features: [
      "Interactive LeetCode topic checklist with live progress indicators",
      "Dynamic Sprint Board (To-Do, In Progress, Solved) with instant state updates",
      "Daily coding streak counter with local data persistence",
      "Optimized client-side rendering with zero external backend dependencies"
    ],
    highlights: [
      "Designed clean component hierarchy using modern React functional components and hooks",
      "Implemented responsive mobile-first UI with dark/light theme compatibility",
      "Optimized DOM rendering and state transitions for a snappy 60fps experience"
    ],
    githubUrl: "https://github.com/Ayushishah04",
    liveDemoNote: "Click 'Launch Interactive Demo' to test this project directly in your browser!",
    interactiveDemoData: {
      initialStreak: 14,
      solvedCount: 204,
      targetCount: 250,
      initialTasks: [
        { id: 1, title: "Solve Two Sum & 3Sum (Arrays)", category: "DSA", status: "completed" },
        { id: 2, title: "Implement Binary Tree Inorder Traversal", category: "DSA", status: "completed" },
        { id: 3, title: "Practice Dynamic Programming (0/1 Knapsack)", category: "DSA", status: "in-progress" },
        { id: 4, title: "Revise Computer Networks (OSI & TCP/IP Layers)", category: "Core CS", status: "pending" },
        { id: 5, title: "Build React Portfolio Component Architecture", category: "Frontend", status: "completed" }
      ]
    }
  },

  experience: [
    {
      role: "Web Developer Intern",
      company: "EA IMMIGRATIONS",
      period: "Internship Experience",
      location: "Faridabad / Remote",
      type: "Internship",
      description: "Contributed to production client web applications with a focus on UI responsiveness, page load speed, and user acquisition.",
      points: [
        "Developed and maintained 10+ responsive websites using HTML, CSS, JavaScript, improving page load speed by 65%.",
        "Integrated lead-generation forms and SEO tools, boosting website inquiries by 80%.",
        "Deployed and managed websites on WordPress, achieving 99.9% uptime and smooth user experience."
      ],
      skillsLearned: ["HTML5", "CSS3", "JavaScript", "WordPress", "SEO", "Responsive UI", "Page Optimization"]
    }
  ],

  education: [
    {
      institution: "J.C. Bose University of Science and Technology, YMCA",
      degree: "Graduation (BCA - Bachelor of Computer Applications)",
      period: "Graduated",
      score: "8.02 / 10 CGPA",
      location: "Faridabad, Haryana",
      status: "Completed",
      description: "Rigorous curriculum encompassing core Computer Science principles, algorithms, system design fundamentals, and practical software engineering.",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Operating Systems (OS)",
        "Database Management Systems (DBMS)",
        "Computer Networks (CN)",
        "Software Engineering"
      ]
    },
    {
      institution: "Rawal Convent School",
      degree: "Intermediate - Science (CBSE Class XII)",
      period: "2023",
      score: "85.2%",
      location: "Ballabgarh, Faridabad",
      status: "Completed",
      description: "Physics, Chemistry, Mathematics, and Computer Science."
    },
    {
      institution: "Rawal Convent School",
      degree: "Matriculation (CBSE Class X)",
      period: "2021",
      score: "90.4%",
      location: "Ballabgarh, Faridabad",
      status: "Completed",
      description: "Distinction in Science and Mathematics."
    }
  ],

  certifications: [
    {
      title: "Software Engineer Intern",
      issuer: "HackerRank",
      badge: "Skill Verified",
      description: "Demonstrated competencies in core software engineering problem solving, algorithmic logic, and data structure manipulation."
    },
    {
      title: "Google Cloud Gen AI",
      issuer: "GDSC JCBOSEUST",
      badge: "Cloud & AI",
      description: "Hands-on foundation in Google Cloud services, foundational AI APIs, and cloud concepts."
    },
    {
      title: "Web Development for Beginners",
      issuer: "Simplilearn | SkillUp",
      badge: "Web Dev",
      description: "Practical frontend development covering HTML5, CSS3, DOM manipulation, and responsive web architecture."
    },
    {
      title: "Python for Beginners",
      issuer: "Simplilearn | SkillUp",
      badge: "Programming",
      description: "Core syntax, data types, procedural and object-oriented programming patterns in Python."
    },
    {
      title: "WordPress",
      issuer: "Coursera",
      badge: "CMS & Web",
      description: "Deployment, theme customization, content management, and plugin integration."
    }
  ],

  achievements: [
    {
      category: "Problem Solving",
      title: "200+ LeetCode Problems Solved",
      icon: "code",
      description: "Strengthened algorithmic reasoning and time/space complexity optimization across arrays, strings, linked lists, trees, graphs, and dynamic programming."
    },
    {
      category: "Cloud Recognition",
      title: "Google Facilitator Program — Arcade Champion",
      icon: "cloud",
      description: "Consistent participant and milestone earner in the Google Cloud Facilitator Program, securing arcade champion status and hands-on cloud badges."
    },
    {
      category: "Leadership & Organization",
      title: "House Captain & Discipline Captain",
      icon: "users",
      description: "Led a student body of 100+ members at Rawal Convent School, managed inter-house competitions, cultural fests, and demonstrated discipline and teamwork."
    }
  ]
};
