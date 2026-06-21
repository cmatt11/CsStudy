import YearPageLayout, { Module } from "../components/YearPageLayout";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface Year2PageProps {
  onNavigate: (page: PageType) => void;
}

const year2Modules: Module[] = [
  {
    id: "y2-oop",
    title: "Object-Oriented Design",
    focus: "Software Design",
    description: "Master classes, inheritance, polymorphism, and design patterns.",
    lessons: [
      {
        id: "lesson-1",
        title: "Classes & Objects",
        description: "Create blueprints for data and behavior.",
        topics: ["Attributes", "Methods", "Constructors", "Destructors"],
      },
      {
        id: "lesson-2",
        title: "Inheritance",
        description: "Share code through parent-child relationships.",
        topics: ["Super Classes", "Method Overriding", "Access Modifiers"],
      },
      {
        id: "lesson-3",
        title: "Polymorphism & Interfaces",
        description: "Write flexible code that works with multiple types.",
        topics: ["Method Overloading", "Interfaces", "Abstract Classes"],
      },
      {
        id: "lesson-4",
        title: "Design Patterns",
        description: "Learn proven solutions to common problems.",
        topics: ["Singleton", "Factory", "Observer", "Strategy"],
      },
      {
        id: "lesson-5",
        title: "Unit Testing & TDD",
        description: "Write tests before code to ensure reliability.",
        topics: ["Assertions", "Mocking", "Test Coverage", "Red-Green-Refactor"],
      },
      {
        id: "lesson-6",
        title: "Refactoring & Clean Code",
        description: "Improve code quality without changing behavior.",
        topics: ["Code Smells", "SOLID Principles", "Naming", "Comments"],
      },
    ],
    project: {
      id: "proj-oop",
      title: "Library Management System",
      description:
        "Design and build a library system with books, members, loans, and reservations using OOP principles.",
      deliverables: [
        "Class hierarchy for Books, Members, Loans, Reservations",
        "Core operations: check out, return, place hold, calculate fines",
        "Unit tests for all business logic",
        "UML class diagram showing relationships",
        "Documentation explaining design decisions",
      ],
      stretchGoal: "Add a user interface (CLI or web) and database persistence.",
      difficulty: "Intermediate",
      estimatedWeeks: 4,
    },
    videos: [
      {
        title: "Object-Oriented Programming Concepts",
        channel: "freeCodeCamp",
        why: "Covers OOP principles with practical examples.",
        searchQuery: "freeCodeCamp object oriented programming concepts",
      },
      {
        title: "SOLID Principles Explained",
        channel: "Amigoscode",
        why: "Makes design principles concrete and applicable.",
        searchQuery: "Amigoscode SOLID principles explained",
      },
      {
        title: "Design Patterns for Beginners",
        channel: "Refactoring Guru",
        why: "Clear visual explanations of common patterns.",
        searchQuery: "design patterns software engineering beginner",
      },
    ],
    weeks: 5,
  },
  {
    id: "y2-algorithms",
    title: "Algorithms & Problem Solving",
    focus: "Algorithms",
    description: "Solve complex problems efficiently using algorithms and data structures.",
    lessons: [
      {
        id: "lesson-1",
        title: "Sorting Algorithms",
        description: "Master quicksort, mergesort, heapsort, and more.",
        topics: ["Quick Sort", "Merge Sort", "Heap Sort", "Counting Sort"],
      },
      {
        id: "lesson-2",
        title: "Searching & Two Pointers",
        description: "Find elements efficiently using smart techniques.",
        topics: ["Binary Search", "Two Pointers", "Sliding Window"],
      },
      {
        id: "lesson-3",
        title: "Divide & Conquer",
        description: "Break problems into smaller subproblems.",
        topics: ["Merge Sort", "Quick Sort", "Binary Search", "Closest Pair"],
      },
      {
        id: "lesson-4",
        title: "Dynamic Programming",
        description: "Solve overlapping subproblems efficiently.",
        topics: ["Fibonacci", "Knapsack", "Longest Subsequence", "Memoization"],
      },
      {
        id: "lesson-5",
        title: "Greedy Algorithms",
        description: "Make locally optimal choices.",
        topics: ["Activity Selection", "Huffman Coding", "Coin Change"],
      },
      {
        id: "lesson-6",
        title: "Graph Algorithms",
        description: "Traverse and solve problems on graphs.",
        topics: ["BFS", "DFS", "Dijkstra", "Floyd-Warshall"],
      },
      {
        id: "lesson-7",
        title: "Backtracking & Recursion",
        description: "Explore all possibilities systematically.",
        topics: ["N-Queens", "Sudoku", "Permutations", "Combinations"],
      },
    ],
    project: {
      id: "proj-algo",
      title: "Pathfinding Visualizer",
      description:
        "Build a visual tool that shows how different pathfinding algorithms explore a maze.",
      deliverables: [
        "Implement BFS, DFS, Dijkstra, and A* algorithms",
        "Interactive grid where users can draw walls",
        "Visualize the exploration process with animation",
        "Show path found, nodes explored, and time/space complexity",
        "Compare performance across different algorithms",
      ],
      stretchGoal: "Add support for weighted graphs and allow dragging start/end points.",
      difficulty: "Intermediate",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "Algorithms Full Course",
        channel: "freeCodeCamp",
        why: "Comprehensive coverage from basics to advanced topics.",
        searchQuery: "freeCodeCamp algorithms full course introduction to algorithms",
      },
      {
        title: "Dynamic Programming Playlist",
        channel: "Abdul Bari",
        why: "DP explained with step-by-step visualizations.",
        searchQuery: "Abdul Bari dynamic programming playlist",
      },
      {
        title: "Graph Algorithms",
        channel: "William Fiset",
        why: "Thorough coverage with excellent visual walkthroughs.",
        searchQuery: "William Fiset graph algorithms playlist",
      },
    ],
    weeks: 8,
  },
  {
    id: "y2-databases",
    title: "Databases & SQL",
    focus: "Data",
    description: "Design schemas, write queries, and understand transaction processing.",
    lessons: [
      {
        id: "lesson-1",
        title: "Relational Model & Design",
        description: "Model real-world data as tables and relationships.",
        topics: ["Entities", "Relationships", "Keys", "Normalization"],
      },
      {
        id: "lesson-2",
        title: "SQL Basics",
        description: "Write queries to select, filter, and manipulate data.",
        topics: ["SELECT", "WHERE", "ORDER BY", "LIMIT"],
      },
      {
        id: "lesson-3",
        title: "Joins & Subqueries",
        description: "Combine data from multiple tables.",
        topics: ["INNER JOIN", "LEFT JOIN", "Subqueries", "Nested Queries"],
      },
      {
        id: "lesson-4",
        title: "Aggregation & Grouping",
        description: "Summarize data across rows.",
        topics: ["COUNT", "SUM", "AVG", "GROUP BY", "HAVING"],
      },
      {
        id: "lesson-5",
        title: "Indexes & Performance",
        description: "Speed up queries through smart indexing.",
        topics: ["B-Tree Indexes", "Query Plans", "EXPLAIN"],
      },
      {
        id: "lesson-6",
        title: "Transactions & ACID",
        description: "Ensure data consistency and reliability.",
        topics: ["Atomicity", "Consistency", "Isolation", "Durability"],
      },
    ],
    project: {
      id: "proj-db",
      title: "E-Commerce Database",
      description:
        "Design and implement a complete database for an online store with products, customers, orders, and reviews.",
      deliverables: [
        "ER diagram showing all entities and relationships",
        "Normalized schema in third normal form",
        "20+ SQL queries covering common operations",
        "Indexes on columns used in WHERE and JOIN clauses",
        "Performance report comparing with and without indexes",
      ],
      stretchGoal:
        "Add stored procedures for complex operations and implement full-text search.",
      difficulty: "Intermediate",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "SQL Full Course",
        channel: "freeCodeCamp",
        why: "From zero to writing complex queries confidently.",
        searchQuery: "freeCodeCamp SQL full course databases",
      },
      {
        title: "Database Design & Normalization",
        channel: "Caleb Curry",
        why: "Schema design is the skill that separates toy databases from usable systems.",
        searchQuery: "database design normalization Caleb Curry",
      },
      {
        title: "Query Optimization & Indexes",
        channel: "Hussein Nasser",
        why: "Understanding why databases are fast or slow.",
        searchQuery: "database query optimization indexes Hussein Nasser",
      },
    ],
    weeks: 6,
  },
  {
    id: "y2-os-networks",
    title: "Operating Systems & Networks",
    focus: "Systems",
    description: "Understand processes, memory, networking, and system-level concepts.",
    lessons: [
      {
        id: "lesson-1",
        title: "Processes & Threads",
        description: "How operating systems run multiple programs.",
        topics: ["Process Management", "Context Switching", "Threads", "Scheduling"],
      },
      {
        id: "lesson-2",
        title: "Memory Management",
        description: "How computers allocate and manage RAM.",
        topics: ["Virtual Memory", "Paging", "Segmentation", "Garbage Collection"],
      },
      {
        id: "lesson-3",
        title: "File Systems",
        description: "How data is stored and organized on disk.",
        topics: ["Directories", "Inodes", "File Permissions", "Disk I/O"],
      },
      {
        id: "lesson-4",
        title: "TCP/IP & Networking",
        description: "How computers communicate over networks.",
        topics: ["IP Addresses", "Ports", "TCP vs UDP", "DNS"],
      },
      {
        id: "lesson-5",
        title: "HTTP & Web Protocols",
        description: "The foundation of the modern web.",
        topics: ["HTTP Methods", "Headers", "Status Codes", "HTTPS"],
      },
      {
        id: "lesson-6",
        title: "Sockets & Client-Server",
        description: "Write network programs that communicate.",
        topics: ["Server Sockets", "Client Connections", "Message Passing"],
      },
    ],
    project: {
      id: "proj-net",
      title: "Multi-Client Chat Server",
      description:
        "Build a socket-based chat application where multiple clients can connect and send messages.",
      deliverables: [
        "Server that accepts multiple concurrent connections",
        "Client interface for sending and receiving messages",
        "User authentication and room/channel support",
        "Message history and user online status",
        "Clean disconnection handling",
      ],
      stretchGoal: "Add file transfer, message encryption, or a GUI client.",
      difficulty: "Intermediate",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "Operating Systems Course",
        channel: "Neso Academy",
        why: "Covers OS concepts with clear animations and examples.",
        searchQuery: "Neso Academy operating systems course full",
      },
      {
        title: "Computer Networking Full Course",
        channel: "freeCodeCamp",
        why: "Practical networking fundamentals every developer needs.",
        searchQuery: "freeCodeCamp computer networking full course",
      },
      {
        title: "How HTTP Works",
        channel: "Hussein Nasser",
        why: "Deep dive into the protocol powering the web.",
        searchQuery: "Hussein Nasser how HTTP works",
      },
    ],
    weeks: 7,
  },
];

export default function Year2Page({ onNavigate }: Year2PageProps) {
  return (
    <YearPageLayout
      yearNumber={2}
      yearTitle="2nd Year: Core CS"
      yearSubtitle="Building Core Competencies"
      yearDescription="Your second year goes deeper into computer science fundamentals. You'll master algorithms, data structures, system design, and how computers actually work under the hood."
      semesterGoal="Finish the year with a strong DSA portfolio, ability to design efficient algorithms, understand databases and networking, and write scalable code."
      modules={year2Modules}
      difficulty="Intermediate"
      onNavigate={onNavigate}
    />
  );
}
