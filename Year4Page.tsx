import YearPageLayout, { Module } from "../components/YearPageLayout";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface Year4PageProps {
  onNavigate: (page: PageType) => void;
}

const year4Modules: Module[] = [
  {
    id: "y4-specialization",
    title: "Specialization Studio",
    focus: "Specialization",
    description: "Pick your lane: AI, Systems, Security, Frontend, or Data.",
    lessons: [
      {
        id: "lesson-1",
        title: "Choose Your Path",
        description: "Pick a specialization aligned with your interests and market demand.",
        topics: ["Self-Assessment", "Market Research", "Learning Path Planning"],
      },
      {
        id: "lesson-2",
        title: "Deep Dive into Your Field",
        description: "Learn advanced topics specific to your specialization.",
        topics: ["Research Papers", "Industry Blogs", "Open Source", "Case Studies"],
      },
      {
        id: "lesson-3",
        title: "Build Your Portfolio",
        description: "Create projects that demonstrate expertise.",
        topics: ["Case Studies", "GitHub Presence", "Technical Writing"],
      },
      {
        id: "lesson-4",
        title: "Public Proof of Mastery",
        description: "Share your knowledge publicly.",
        topics: ["Blog Posts", "Conference Talks", "Open Source Contributions"],
      },
    ],
    project: {
      id: "proj-spec",
      title: "Specialization Case Study",
      description:
        "Deep-dive project in your chosen specialization with prototype and technical writeup.",
      deliverables: [
        "Problem statement and literature/market research",
        "Working prototype or research artifact",
        "Performance benchmarks and comparison with alternatives",
        "Technical writeup suitable for portfolio",
      ],
      stretchGoal: "Present at a conference, publish on technical blog, or release as open source.",
      difficulty: "Advanced",
      estimatedWeeks: 6,
    },
    videos: [
      {
        title: "How to Learn a Technical Field",
        channel: "MIT OpenCourseWare",
        why: "Strategic approach to self-directed deep learning.",
        searchQuery: "how to learn a technical field computer science",
      },
      {
        title: "Reading Research Papers",
        channel: "University Teaching Channels",
        why: "Level up by learning from published research.",
        searchQuery: "how to read and understand research papers",
      },
      {
        title: "Building a Technical Portfolio",
        channel: "Engineering with Utsav",
        why: "Projects that get noticed by recruiters and collaborators.",
        searchQuery: "engineering with utsav portfolio projects that get noticed",
      },
    ],
    weeks: 6,
  },
  {
    id: "y4-distributed",
    title: "Distributed Systems & Scalability",
    focus: "Systems",
    description: "Design systems that work across multiple computers reliably.",
    lessons: [
      {
        id: "lesson-1",
        title: "Replication & Consistency",
        description: "Keep data synchronized across multiple servers.",
        topics: ["Primary-Secondary", "Multi-Master", "Eventual Consistency", "Quorum"],
      },
      {
        id: "lesson-2",
        title: "Partitioning & Sharding",
        description: "Split data across multiple machines.",
        topics: ["Range Partitioning", "Hash Partitioning", "Consistent Hashing"],
      },
      {
        id: "lesson-3",
        title: "Consensus & Coordination",
        description: "Agree on state across unreliable networks.",
        topics: ["Raft", "Paxos", "Zookeeper", "Distributed Locks"],
      },
      {
        id: "lesson-4",
        title: "Caching & Performance",
        description: "Make systems fast with smart caching.",
        topics: ["Cache Invalidation", "Redis", "Cache Coherence", "Write-Through"],
      },
      {
        id: "lesson-5",
        title: "Message Queues & Async",
        description: "Decouple services with asynchronous messaging.",
        topics: ["Kafka", "RabbitMQ", "Event Sourcing", "CQRS"],
      },
      {
        id: "lesson-6",
        title: "Observability & Debugging",
        description: "Monitor and troubleshoot distributed systems.",
        topics: ["Logging", "Metrics", "Tracing", "Dashboards"],
      },
    ],
    project: {
      id: "proj-dist",
      title: "Scalable Event Platform",
      description:
        "Build a distributed system for event RSVPs with multiple services, caching, and queues.",
      deliverables: [
        "Microservices architecture diagram",
        "API service, database, cache layer, message queue",
        "Load testing showing scalability",
        "Incident playbooks for common failures",
        "Monitoring dashboard",
      ],
      stretchGoal: "Deploy across multiple regions with replication.",
      difficulty: "Advanced",
      estimatedWeeks: 5,
    },
    videos: [
      {
        title: "Distributed Systems Lecture Series",
        channel: "MIT 6.824",
        why: "Rigorous treatment of distributed systems challenges.",
        searchQuery: "MIT 6.824 distributed systems full lecture series",
      },
      {
        title: "System Design Fundamentals",
        channel: "ByteByteGo",
        why: "Practical system design for interviews and real systems.",
        searchQuery: "ByteByteGo system design fundamentals scalability",
      },
      {
        title: "Kafka & Streaming",
        channel: "Confluent",
        why: "Master event streaming for modern architectures.",
        searchQuery: "Kafka message streaming architecture fundamentals",
      },
    ],
    weeks: 8,
  },
  {
    id: "y4-capstone",
    title: "Capstone & Research Methods",
    focus: "Research",
    description: "Execute a year-long project that proves your engineering mastery.",
    lessons: [
      {
        id: "lesson-1",
        title: "Problem Scoping",
        description: "Define what you're solving and why it matters.",
        topics: ["Problem Statement", "Scope", "Success Criteria", "Risks"],
      },
      {
        id: "lesson-2",
        title: "Design & Architecture",
        description: "Plan your system before coding.",
        topics: ["System Design", "Tech Stack", "Trade-offs", "Scalability"],
      },
      {
        id: "lesson-3",
        title: "Implementation & Testing",
        description: "Build and validate your solution.",
        topics: ["Development", "Testing", "Performance", "Security"],
      },
      {
        id: "lesson-4",
        title: "Evaluation & Documentation",
        description: "Prove your solution works and document everything.",
        topics: ["Metrics", "Benchmarks", "Case Studies", "Technical Writing"],
      },
      {
        id: "lesson-5",
        title: "Presentation & Defense",
        description: "Communicate your work to diverse audiences.",
        topics: ["Presentation", "Demo", "Q&A", "Reflection"],
      },
    ],
    project: {
      id: "proj-capstone",
      title: "Capstone Project",
      description: "A year-long independent or team project solving a real problem.",
      deliverables: [
        "Project proposal with scope, timeline, and risks",
        "Design document with architecture and decisions",
        "Working prototype/product ready for users",
        "Final report with evaluation and results",
        "Demo and presentation materials",
      ],
      stretchGoal: "Partner with industry, publish research, or deploy to real users.",
      difficulty: "Advanced",
      estimatedWeeks: 30,
    },
    videos: [
      {
        title: "How to Manage a Software Project",
        channel: "Coursera",
        why: "Project management skills for complex initiatives.",
        searchQuery: "software project management planning estimation",
      },
      {
        title: "Technical Writing for Engineers",
        channel: "Google Tech Writing",
        why: "Document your work clearly and professionally.",
        searchQuery: "Google technical writing for engineers",
      },
      {
        title: "Presenting Technical Work",
        channel: "Stanford",
        why: "Communicate complex ideas to different audiences.",
        searchQuery: "how to present technical work demo presentation",
      },
    ],
    weeks: 30,
  },
  {
    id: "y4-career",
    title: "Career Preparation & Portfolio",
    focus: "Career",
    description: "Get hired and launch your career with confidence.",
    lessons: [
      {
        id: "lesson-1",
        title: "Interview Fundamentals",
        description: "Prepare for technical and behavioral interviews.",
        topics: ["Data Structures", "System Design", "Behavioral", "Take-Homes"],
      },
      {
        id: "lesson-2",
        title: "Resume & Application",
        description: "Present yourself effectively to recruiters.",
        topics: ["Resume Format", "Cover Letters", "LinkedIn", "Application Strategy"],
      },
      {
        id: "lesson-3",
        title: "Portfolio Presentation",
        description: "Showcase your best work.",
        topics: ["Case Studies", "GitHub", "Live Demo", "Video Walkthrough"],
      },
      {
        id: "lesson-4",
        title: "Negotiation & Career Planning",
        description: "Get paid fairly and plan your trajectory.",
        topics: ["Offer Evaluation", "Negotiation", "Equity", "Career Path"],
      },
    ],
    project: {
      id: "proj-portfolio",
      title: "Graduation Portfolio",
      description: "Polish portfolio demonstrating specialization, mastery, and readiness.",
      deliverables: [
        "3-4 deep case studies of your best projects",
        "Updated resume highlighting impact and complexity",
        "GitHub showcasing clean, well-documented code",
        "Personal website or portfolio site",
        "5-minute project walkthrough video",
      ],
      stretchGoal: "6 STAR stories for behavioral interviews, mock interview prep.",
      difficulty: "Advanced",
      estimatedWeeks: 4,
    },
    videos: [
      {
        title: "Data Structures Interview Prep",
        channel: "NeetCode",
        why: "Targeted preparation for coding interviews.",
        searchQuery: "NeetCode algorithms data structures interview preparation",
      },
      {
        title: "System Design Interview",
        channel: "ByteByteGo",
        why: "Learn to discuss complex system tradeoffs.",
        searchQuery: "ByteByteGo system design interview preparation",
      },
      {
        title: "Career Advice for Software Engineers",
        channel: "Levels.fyi",
        why: "Practical guidance on job search, negotiation, and growth.",
        searchQuery: "levels fyi salary negotiation career advice engineers",
      },
    ],
    weeks: 4,
  },
];

export default function Year4Page({ onNavigate }: Year4PageProps) {
  return (
    <YearPageLayout
      yearNumber={4}
      yearTitle="4th Year: Specialization"
      yearSubtitle="Advanced Expertise"
      yearDescription="Your final year transforms broad knowledge into deep specialization and launches your career. You'll complete a capstone, build expertise in your chosen area, and prepare to lead in your field."
      semesterGoal="Finish with a polished capstone, visible specialization, interview readiness, and proven ability to own complex projects from start to finish."
      modules={year4Modules}
      difficulty="Advanced"
      onNavigate={onNavigate}
    />
  );
}
