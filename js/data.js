/**
 * Centralized portfolio data for Nusfat Jahan Jemi.
 * Powering Home, About, Technical Skills, Projects, 5-Phase Career Roadmap, and Contact.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Nusfat Jahan Jemi",
    monogram: "NJ",
    role: "CSE Student | Aspiring ML & AI Developer",
    institution: "Daffodil International University",
    location: "Dhaka, Bangladesh",
    heroIntro:
      "Hi, I’m Nusfat Jahan Jemi, a Computer Science and Engineering (CSE) student at Daffodil International University. Driven by curiosity and discipline, I am building my foundation in programming and exploring Machine Learning and Artificial Intelligence to create technology that solves real-world problems.",
    email: "jemi242-15-604@diu.edu.bd",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=jemi242-15-604@diu.edu.bd"
  },

  about: {
    paragraphs: [
      "I am an undergraduate student pursuing a BSc in Computer Science and Engineering at Daffodil International University. My academic journey—shaped by strong discipline and consistency at Cumilla Cantonment Board Madhyamik Bidyalaya (GPA 4.83) and Cumilla Cantonment College (GPA 5.00)—taught me that steady effort and patience are the keys to growth.",
      "As a tech enthusiast, I enjoy exploring how code works behind the scenes. I have a foundational grasp of C, C++, and Java, and I am currently focused on mastering Python to dive deeper into Machine Learning and AI. I believe in improving a little every day through consistent practice and hands-on learning.",
      "Beyond academics and coding, I am a Taekwondo Green Belt, which keeps me focused, resilient, and self-disciplined. I also love poetry recitation, an art that helps me communicate clearly, express ideas effectively, and speak with confidence."
    ],
    interests: [
      "Machine Learning (ML)",
      "Artificial Intelligence (AI)",
      "Problem Solving & Algorithms",
      "Software Engineering",
      "Research"
    ],
    facts: [
      {
        label: "University",
        value: "Daffodil International University"
      },
      {
        label: "Department",
        value: "Computer Science and Engineering"
      },
      {
        label: "Status",
        value: "Undergraduate student"
      }
    ]
  },

  skills: {
    marqueeItems: [
      "C",
      "C++",
      "Java",
      "Python",
      "Flex & Bison",
      "SQL",
      "Cisco Packet Tracer",
      "HTML & CSS",
      "Git & GitHub",
      "OOP",
      "Data Structures & Algorithms",
      "Public Speaking",
      "Taekwondo (Green Belt)"
    ],
    categories: [
      {
        id: "languages",
        number: "01",
        title: "Programming languages",
        summary:
          "Core imperative and object-oriented languages I use for coursework, problem solving, and building software applications.",
        items: ["C", "C++", "Java", "Python"],
        badge: "CORE CODE"
      },
      {
        id: "cs-core",
        number: "02",
        title: "Computer science",
        summary:
          "Academic foundations in formal language design, structured algorithms, relational data modeling, and network architecture.",
        items: [
          "Object-Oriented Programming (OOP)",
          "Data Structures and Algorithms",
          "Compiler Design",
          "Database Management Systems",
          "Computer Networking"
        ],
        badge: "THEORY & SYSTEMS"
      },
      {
        id: "tools",
        number: "03",
        title: "Tools and technologies",
        summary:
          "Practical tools I rely on to build web layouts, query relational schemas, simulate network designs, and collaborate cleanly.",
        items: [
          "Flex & Bison",
          "HTML and CSS",
          "SQL",
          "Cisco Packet Tracer",
          "Git and GitHub"
        ],
        badge: "TOOLKIT"
      },
      {
        id: "soft",
        number: "04",
        title: "Soft skills",
        summary:
          "Communication, discipline, and collaborative habits shaped through university teamwork, martial arts training, and poetry recitation.",
        items: [
          "Public Speaking & Clear Communication (honed through poetry recitation)",
          "Self-Discipline & Focus (Taekwondo – Green Belt)",
          "Problem solving",
          "Teamwork",
          "Communication",
          "Time management",
          "Continuous learning"
        ],
        badge: "COLLABORATION"
      }
    ]
  },

  projects: [
    {
      id: "ecommerce-inventory",
      index: "01",
      title: "E-Commerce Order & Inventory System",
      subtitle: "Team-Built Software Engineering Course Project",
      category: "Software Engineering",
      filterGroup: "software",
      tags: ["Software Engineering", "Team Project", "Order & Inventory"],
      description:
        "A collaborative e-commerce order and inventory management system developed as a team project for my Software Engineering course.",
      extendedSummary:
        "Built collaboratively during the Software Engineering course to practise real team-based software development—managing product inventory, customer order workflows, stock updates, and structured modular responsibilities.",
      highlights: [
        "Developed collaboratively as a team following Software Engineering lifecycle practices",
        "Tracks product inventory levels alongside end-to-end customer order workflows",
        "Focused on clean separation of modules, reliability, and clear daily usability"
      ],
      image: "./assets/proj-ecommerce.jpg",
      imageAlt:
        "Laptop displaying an abstract e-commerce inventory and order management interface",
      githubUrl: "https://github.com/nusfatjahanjemi-rgb"
    },
    {
      id: "it-firm-network",
      index: "02",
      title: "IT Firm Network Design & Implementation",
      subtitle: "Enterprise Topology & Team Networking Project",
      category: "Computer Networks",
      filterGroup: "networking",
      tags: ["Computer Networks", "Team Project", "Network Architecture"],
      description:
        "A team project designing and implementing a structured enterprise network architecture for an IT firm in the Computer Networks course.",
      extendedSummary:
        "Designed and implemented a segmented IT firm network infrastructure as a Computer Networks team project—connecting departments, servers, and workstations with structured IP addressing and reliable routing.",
      highlights: [
        "Collaborated as a team to architect and implement a multi-department IT firm topology",
        "Configured structured IP subnetting, switching, and inter-departmental routing",
        "Verified connectivity, segmentation, and dependable packet delivery across hosts"
      ],
      image: "./assets/proj-itnetwork.jpg",
      imageAlt:
        "Enterprise network switch with neatly organized emerald and ivory fiber-optic cables",
      githubUrl: "https://github.com/nusfatjahanjemi-rgb"
    },
    {
      id: "cricket-performance-logger",
      index: "03",
      title: "Performance Logger for Cricket Players and Schedule Tracker",
      subtitle: "Object-Oriented Programming Course Project",
      category: "Object-Oriented Programming",
      filterGroup: "software",
      tags: ["Object-Oriented Programming", "Sports Analytics", "Scheduling"],
      description:
        "An object-oriented application built to log cricket players’ match performance metrics and track training and match schedules.",
      extendedSummary:
        "Engineered using Object-Oriented Programming principles to model players, match statistics, batting/bowling logs, and upcoming match or practice schedules cleanly.",
      highlights: [
        "Applied OOP concepts (classes, encapsulation, inheritance) to model players and fixtures",
        "Logs and organizes match-by-match player statistics in a structured workflow",
        "Includes an integrated schedule tracker for training sessions and upcoming matches"
      ],
      image: "./assets/proj-cricket.jpg",
      imageAlt:
        "Red leather cricket ball beside a laptop showing sports performance analytics",
      githubUrl: "https://github.com/nusfatjahanjemi-rgb"
    },
    {
      id: "ir-obstacle-detector",
      index: "04",
      title:
        "IR Sensor Based Obstacle Detection System using an Operational Amplifier Comparator",
      subtitle: "Electronic Devices & Circuits (EDC) Course Project",
      category: "Electronic Devices & Circuits",
      filterGroup: "hardware",
      tags: ["EDC", "Op-Amp Comparator", "IR Sensor Hardware"],
      description:
        "A hardware obstacle detection circuit built for the EDC course using an infrared emitter-receiver pair and an operational amplifier comparator.",
      extendedSummary:
        "Designed and tested an analog obstacle-sensing system during the Electronic Devices & Circuits (EDC) course—comparing photodiode signal voltage against a tuned reference threshold via an Op-Amp comparator to trigger instant detection.",
      highlights: [
        "Uses an IR LED emitter and photodiode receiver to sense nearby object reflections",
        "Implements an Operational Amplifier in comparator configuration for crisp threshold switching",
        "Calibrated with resistive voltage dividers and visual LED indicator output"
      ],
      image: "./assets/proj-irsensor.jpg",
      imageAlt:
        "Electronics breadboard circuit featuring an IR sensor pair, op-amp IC, and indicator LED",
      githubUrl: "https://github.com/nusfatjahanjemi-rgb"
    },
    {
      id: "binary-to-bcd-converter",
      index: "05",
      title: "4-Bit Binary to BCD Converter",
      subtitle: "Digital Logic Design (DLD) Course Project",
      category: "Digital Logic Design",
      filterGroup: "hardware",
      tags: ["DLD", "Combinational Logic", "Digital Hardware"],
      description:
        "A combinational digital logic circuit built for the DLD course that converts 4-bit binary inputs into Binary-Coded Decimal (BCD) output.",
      extendedSummary:
        "Constructed during the Digital Logic Design (DLD) course using truth-table minimization and combinational logic gates to convert 4-bit binary numbers (0000–1111) into accurate two-digit BCD representations.",
      highlights: [
        "Derived minimized Boolean expressions via Karnaugh maps for 4-bit to BCD conversion",
        "Implemented and tested using standard digital logic ICs and clean combinational wiring",
        "Verified accurate decimal display outputs across all 16 binary input combinations"
      ],
      image: "./assets/proj-bcd.jpg",
      imageAlt:
        "Digital logic breadboard with IC chips, toggle switches, and a glowing 7-segment display",
      githubUrl: "https://github.com/nusfatjahanjemi-rgb"
    }
  ],

  career: {
    milestones: [
      {
        number: "01",
        title: "Phase 1: Core Foundation (Current)",
        timeline: "Programming & Logic",
        status: "In Progress",
        statusTone: "active",
        items: [
          "Master Python syntax, data structures, and object-oriented programming (OOP).",
          "Practice daily problem-solving using C++/Python."
        ]
      },
      {
        number: "02",
        title: "Phase 2: Data & Math Basics",
        timeline: "Tools for ML",
        status: "Upcoming",
        statusTone: "upcoming",
        items: [
          "Learn essential Python libraries (NumPy, Pandas, Matplotlib).",
          "Strengthen core math concepts (Linear Algebra, Probability, Statistics)."
        ]
      },
      {
        number: "03",
        title: "Phase 3: Machine Learning",
        timeline: "Building Models",
        status: "Upcoming",
        statusTone: "upcoming",
        items: [
          "Study supervised and unsupervised learning using Scikit-learn.",
          "Build 2–3 beginner projects (e.g., prediction models, data analysis) and upload them to GitHub."
        ]
      },
      {
        number: "04",
        title: "Phase 4: Deep Learning & AI",
        timeline: "Specialization",
        status: "Upcoming",
        statusTone: "upcoming",
        items: [
          "Explore Neural Networks, Deep Learning (TensorFlow/PyTorch), and real-world AI applications.",
          "Participate in Kaggle competitions or university research."
        ]
      },
      {
        number: "05",
        title: "Phase 5: Career Launch",
        timeline: "Industry Readiness",
        status: "Goal",
        statusTone: "goal",
        items: [
          "Complete an internship in AI/ML or Software Engineering.",
          "Refine your portfolio with impactful projects, and contribute to tech solutions for your community and country."
        ]
      }
    ]
  },

  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/nusfat-jahan-jemi-358835362?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/nusfatjahanjemi-rgb"
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/share/1JYH3vZE1X/"
    },
    {
      id: "gmail",
      label: "Gmail",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=jemi242-15-604@diu.edu.bd"
    }
  ]
};
