import YearPageLayout, { Module } from "../components/YearPageLayout";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface Year3PageProps {
  onNavigate: (page: PageType) => void;
}

const year3Modules: Module[] = [
  {
    id: "y3-systems",
    title: "Systems Programming Deep Dive",
    focus: "Systems",
    description: "Write low-level code, manage memory, and optimize performance.",
    lessons: [
      {
        id: "lesson-1",
        title: "C/Rust Fundamentals",
        description: "Learn a systems programming language for close-to-metal coding.",
        topics: ["Pointers", "Memory Allocation", "Ownership", "Lifetime Rules"],
      },
      {
        id: "lesson-2",
        title: "Concurrency & Parallelism",
        description: "Write programs that do multiple things at once safely.",
        topics: ["Threads", "Mutexes", "Channels", "Race Conditions"],
      },
      {
        id: "lesson-3",
        title: "Performance Profiling",
        description: "Measure and optimize your code.",
        topics: ["CPU Profiling", "Memory Profiling", "Benchmarking", "Flamegraphs"],
      },
      {
        id: "lesson-4",
        title: "Debugging & Tools",
        description: "Find and fix complex issues.",
        topics: ["GDB", "Valgrind", "Sanitizers", "Core Dumps"],
      },
      {
        id: "lesson-5",
        title: "Build Systems & Compilation",
        description: "Understand how code becomes executables.",
        topics: ["Makefiles", "Linkers", "Object Files", "Dependencies"],
      },
    ],
    project: {
      id: "proj-sys",
      title: "Concurrent File Indexer",
      description:
        "Build a multi-threaded tool that indexes files in a directory for fast searching.",
      deliverables: [
        "Worker pool with safe shared state",
        "Concurrent file reading and tokenization",
        "In-memory index with fast search",
        "Performance comparison: single vs multi-threaded",
        "Memory profiling report",
      ],
      stretchGoal: "Add incremental indexing and support for different file types.",
      difficulty: "Advanced",
      estimatedWeeks: 4,
    },
    videos: [
      {
        title: "C Programming & Memory Management",
        channel: "Low Level Learning",
        why: "Demystifies pointers and memory through practical examples.",
        searchQuery: "Low Level Learning C programming pointers memory",
      },
      {
        title: "Rust Programming Language",
        channel: "freeCodeCamp",
        why: "Modern systems language with memory safety guarantees.",
        searchQuery: "freeCodeCamp Rust programming language full course",
      },
      {
        title: "Systems Programming & Concurrency",
        channel: "MIT OpenCourseWare",
        why: "Rigorous treatment of concurrency issues and solutions.",
        searchQuery: "MIT systems programming concurrency lecture",
      },
    ],
    weeks: 7,
  },
  {
    id: "y3-ai-ml",
    title: "AI, Machine Learning & Data",
    focus: "AI/Data",
    description: "Build ML models, understand neural networks, and work with data.",
    lessons: [
      {
        id: "lesson-1",
        title: "Python Data Tools",
        description: "Work with NumPy, Pandas, and data manipulation.",
        topics: ["NumPy Arrays", "Pandas DataFrames", "Data Cleaning", "Visualization"],
      },
      {
        id: "lesson-2",
        title: "Statistical Learning",
        description: "Understand the math behind machine learning.",
        topics: ["Probability", "Distributions", "Hypothesis Testing", "Bayes"],
      },
      {
        id: "lesson-3",
        title: "Supervised Learning",
        description: "Learn from labeled data.",
        topics: ["Regression", "Classification", "Cross-Validation", "Hyperparameter Tuning"],
      },
      {
        id: "lesson-4",
        title: "Unsupervised Learning",
        description: "Find patterns in unlabeled data.",
        topics: ["Clustering", "Dimensionality Reduction", "Embeddings"],
      },
      {
        id: "lesson-5",
        title: "Neural Networks",
        description: "Build deep learning models.",
        topics: ["Perceptrons", "Backpropagation", "Activation Functions", "Optimization"],
      },
      {
        id: "lesson-6",
        title: "Model Evaluation & Ethics",
        description: "Measure performance fairly and identify bias.",
        topics: ["Metrics", "Confusion Matrix", "Fairness", "Interpretability"],
      },
    ],
    project: {
      id: "proj-ml",
      title: "Student Success Predictor",
      description:
        "Train an ML model to predict student risk from academic and behavioral data.",
      deliverables: [
        "Data exploration and cleaning notebook",
        "Multiple models: baseline, improved, ensemble",
        "Proper train/validation/test split with evaluation metrics",
        "Model card documenting fairness concerns and limitations",
        "Feature importance analysis",
      ],
      stretchGoal: "Create an interactive dashboard showing predictions and model explanations.",
      difficulty: "Advanced",
      estimatedWeeks: 4,
    },
    videos: [
      {
        title: "Machine Learning Specialization",
        channel: "Andrew Ng / Stanford",
        why: "The gold standard for learning ML fundamentals.",
        searchQuery: "Andrew Ng machine learning specialization supervised learning",
      },
      {
        title: "Deep Learning",
        channel: "3Blue1Brown",
        why: "Intuitive explanations of neural network mathematics.",
        searchQuery: "3Blue1Brown neural networks deep learning playlist",
      },
      {
        title: "Pandas & Data Analysis",
        channel: "freeCodeCamp",
        why: "Master data manipulation and exploration.",
        searchQuery: "freeCodeCamp pandas data analysis full course",
      },
    ],
    weeks: 8,
  },
  {
    id: "y3-security",
    title: "Security & APIs",
    focus: "Security",
    description: "Build secure applications and understand cybersecurity fundamentals.",
    lessons: [
      {
        id: "lesson-1",
        title: "Authentication & Authorization",
        description: "Control who can access what.",
        topics: ["Passwords", "Hashing", "Sessions", "JWT", "OAuth"],
      },
      {
        id: "lesson-2",
        title: "Cryptography Basics",
        description: "Encrypt data and protect secrets.",
        topics: ["Symmetric Encryption", "Asymmetric Encryption", "Digital Signatures", "Hashing"],
      },
      {
        id: "lesson-3",
        title: "Web Security",
        description: "Protect web applications from attacks.",
        topics: ["SQL Injection", "XSS", "CSRF", "CORS"],
      },
      {
        id: "lesson-4",
        title: "REST API Design",
        description: "Build scalable, secure APIs.",
        topics: ["HTTP Methods", "Status Codes", "Pagination", "Rate Limiting"],
      },
      {
        id: "lesson-5",
        title: "Deployment & DevOps",
        description: "Deploy applications safely.",
        topics: ["Docker", "CI/CD", "Environment Variables", "Monitoring"],
      },
    ],
    project: {
      id: "proj-api",
      title: "Secure Course Review API",
      description: "Build a REST API for course reviews with authentication and role-based access.",
      deliverables: [
        "User authentication with password hashing",
        "Role-based access control (student, instructor, admin)",
        "Complete API documentation",
        "Input validation and safe error handling",
        "Threat model covering 6+ security risks and mitigations",
      ],
      stretchGoal: "Add rate limiting, HTTPS/TLS, and automated security testing.",
      difficulty: "Advanced",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "OWASP Top 10 Explained",
        channel: "The Cyber Mentor",
        why: "Understand the most critical web security risks.",
        searchQuery: "OWASP Top 10 web security explained",
      },
      {
        title: "REST API Best Practices",
        channel: "Amigoscode",
        why: "Design APIs that are secure and scalable.",
        searchQuery: "REST API design best practices authentication",
      },
      {
        title: "Docker & Cloud Basics",
        channel: "TechWorld with Nana",
        why: "Container technology essential for modern deployment.",
        searchQuery: "TechWorld with Nana Docker full course",
      },
    ],
    weeks: 6,
  },
  {
    id: "y3-team",
    title: "Team Software Engineering",
    focus: "Software Design",
    description: "Collaborate effectively and ship real products with teams.",
    lessons: [
      {
        id: "lesson-1",
        title: "Requirements & Agile",
        description: "Understand what to build and how to plan.",
        topics: ["User Stories", "Backlog", "Sprints", "Estimation"],
      },
      {
        id: "lesson-2",
        title: "Branching & Code Review",
        description: "Collaborate on code without conflicts.",
        topics: ["Git Workflow", "Pull Requests", "Review Process", "Merging"],
      },
      {
        id: "lesson-3",
        title: "Continuous Integration",
        description: "Automate testing and deployment.",
        topics: ["CI Pipelines", "Automated Tests", "Coverage", "Artifacts"],
      },
      {
        id: "lesson-4",
        title: "Architecture & Design",
        description: "Design systems for growth.",
        topics: ["Microservices", "API Design", "Database Design", "Scalability"],
      },
      {
        id: "lesson-5",
        title: "Communication & Docs",
        description: "Document decisions and explain systems.",
        topics: ["ADRs", "Runbooks", "Diagrams", "Technical Writing"],
      },
    ],
    project: {
      id: "proj-team",
      title: "Team Semester Product",
      description: "Work in teams of 3-5 to build a real product with users.",
      deliverables: [
        "Product specification and feature backlog",
        "Sprint board with completed user stories",
        "CI/CD pipeline with automated tests",
        "Pull request review history showing collaboration",
        "Final demo to real users and feedback analysis",
      ],
      stretchGoal: "Ship to real users and collect usage analytics.",
      difficulty: "Advanced",
      estimatedWeeks: 12,
    },
    videos: [
      {
        title: "Agile Development",
        channel: "Coursera",
        why: "Industry-standard approach to software development.",
        searchQuery: "agile software development scrum sprints",
      },
      {
        title: "Git & GitHub Workflows",
        channel: "Traversy Media",
        why: "Master collaboration workflows used in real teams.",
        searchQuery: "Traversy Media git workflow branching strategy",
      },
      {
        title: "System Design for Beginners",
        channel: "ByteByteGo",
        why: "Learn to architect systems at scale.",
        searchQuery: "ByteByteGo system design for beginners",
      },
    ],
    weeks: 12,
  },
];

export default function Year3Page({ onNavigate }: Year3PageProps) {
  return (
    <YearPageLayout
      yearNumber={3}
      yearTitle="3rd Year: Applied Depth"
      yearSubtitle="Building Production Skills"
      yearDescription="Your third year applies CS fundamentals to real-world challenges. You'll build production systems, work with machine learning, implement security best practices, and collaborate as part of a team."
      semesterGoal="Finish with deployable systems in production, a machine learning baseline, security awareness, and proven ability to work on engineering teams."
      modules={year3Modules}
      difficulty="Advanced"
      onNavigate={onNavigate}
    />
  );
}
