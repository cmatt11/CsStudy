import YearPageLayout, { Module } from "../components/YearPageLayout";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface Year1PageProps {
  onNavigate: (page: PageType) => void;
}

const year1Modules: Module[] = [
  {
    id: "y1-programming",
    title: "Programming Fundamentals",
    focus: "Programming",
    description:
      "Learn variables, control flow, functions, debugging, and problem-solving through code.",
    lessons: [
      {
        id: "lesson-1",
        title: "Setup & Your First Program",
        description: "Configure your development environment and write a hello-world program.",
        topics: ["IDE Setup", "Terminal", "Git Basics"],
      },
      {
        id: "lesson-2",
        title: "Variables & Data Types",
        description: "Understand how programs store and work with different types of information.",
        topics: ["Integers", "Strings", "Floats", "Type Coercion"],
      },
      {
        id: "lesson-3",
        title: "Control Flow: If & Else",
        description: "Make decisions in code based on conditions.",
        topics: ["Boolean Logic", "Operators", "Switch Statements"],
      },
      {
        id: "lesson-4",
        title: "Loops: For & While",
        description: "Repeat code efficiently and process collections.",
        topics: ["Iteration", "Break & Continue", "Nested Loops"],
      },
      {
        id: "lesson-5",
        title: "Functions & Scope",
        description: "Organize code into reusable blocks and understand variable scope.",
        topics: ["Parameters", "Return Values", "Scope Rules", "Recursion Intro"],
      },
      {
        id: "lesson-6",
        title: "Arrays & Lists",
        description: "Work with ordered collections of data.",
        topics: ["Indexing", "Methods", "Iteration", "2D Arrays"],
      },
      {
        id: "lesson-7",
        title: "Debugging Techniques",
        description: "Find and fix errors using print statements and debuggers.",
        topics: ["Breakpoints", "Watch Variables", "Error Messages", "Stack Traces"],
      },
      {
        id: "lesson-8",
        title: "Strings & Text Processing",
        description: "Manipulate and analyze text data.",
        topics: ["Concatenation", "Slicing", "Methods", "Formatting"],
      },
    ],
    project: {
      id: "proj-1",
      title: "Personal Finance Tracker CLI",
      description:
        "Build a command-line app that tracks income, expenses, categories, and generates reports. Use files to persist data.",
      deliverables: [
        "Add, edit, delete expense entries with date and category",
        "View expenses by date range and category",
        "Generate monthly reports showing income vs expenses",
        "Save/load data from a CSV file",
        "Input validation and helpful error messages",
      ],
      stretchGoal:
        "Add budget alerts, currency conversion, or pie chart visualization of spending by category.",
      difficulty: "Beginner",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "Python for Beginners - Full Course",
        channel: "freeCodeCamp",
        why: "A comprehensive and paced introduction that covers everything from setup to functions.",
        searchQuery: "freeCodeCamp Python for beginners full course",
      },
      {
        title: "CS50x Introduction to Computer Science",
        channel: "Harvard CS50",
        why: "Gives strong fundamentals and explains the how behind programming concepts.",
        searchQuery: "Harvard CS50x lectures programming fundamentals",
      },
      {
        title: "Crash Course - How to Think Like a Programmer",
        channel: "Crash Course Computer Science",
        why: "Builds your problem-solving mindset before you focus on syntax.",
        searchQuery: "Crash Course Computer Science how to think like a programmer",
      },
      {
        title: "Git and GitHub for Beginners",
        channel: "Traversy Media",
        why: "Version control is essential from day one.",
        searchQuery: "Traversy Media git and github for beginners",
      },
    ],
    weeks: 7,
  },
  {
    id: "y1-discrete-math",
    title: "Discrete Math & Logic",
    focus: "Math",
    description:
      "Learn the mathematical language of computer science: sets, logic, induction, and basic graph concepts.",
    lessons: [
      {
        id: "lesson-1",
        title: "Propositions & Logic",
        description: "Learn how to work with true/false statements and logical operators.",
        topics: ["AND/OR/NOT", "Truth Tables", "De Morgan's Laws"],
      },
      {
        id: "lesson-2",
        title: "Sets & Operations",
        description: "Work with collections of elements and set algebra.",
        topics: ["Union", "Intersection", "Complement", "Power Sets"],
      },
      {
        id: "lesson-3",
        title: "Functions & Relations",
        description: "Understand mappings between elements and relationships.",
        topics: ["Domain/Codomain", "Injective/Surjective", "Composition"],
      },
      {
        id: "lesson-4",
        title: "Proof Techniques",
        description: "Learn to construct mathematical arguments.",
        topics: ["Direct Proof", "Contradiction", "Contrapositive"],
      },
      {
        id: "lesson-5",
        title: "Mathematical Induction",
        description: "Prove statements that depend on a parameter.",
        topics: ["Base Case", "Inductive Step", "Weak vs Strong Induction"],
      },
      {
        id: "lesson-6",
        title: "Introduction to Graphs",
        description: "Model relationships as networks of nodes and edges.",
        topics: ["Vertices & Edges", "Paths", "Connectivity", "Degree"],
      },
      {
        id: "lesson-7",
        title: "Counting & Combinatorics",
        description: "Count arrangements and combinations without listing all cases.",
        topics: ["Permutations", "Combinations", "Pigeonhole Principle"],
      },
    ],
    project: {
      id: "proj-2",
      title: "Interactive Logic Puzzle Solver",
      description:
        "Create a tool that represents logic puzzles as propositional formulas and helps solve them. Include visualization of truth tables and proof steps.",
      deliverables: [
        "Interface to input logical statements and variables",
        "Generate truth tables for complex formulas",
        "Show which assignments satisfy the formula",
        "Visual proof checker for simple induction arguments",
      ],
      stretchGoal:
        "Add a solver that finds satisfying assignments automatically using SAT techniques.",
      difficulty: "Beginner",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "Discrete Math & Logic - Full Course",
        channel: "Neso Academy",
        why: "Clear explanations with excellent visual examples of each concept.",
        searchQuery: "Neso Academy discrete mathematics full course",
      },
      {
        title: "Mathematical Induction Explained",
        channel: "The Organic Chemistry Tutor",
        why: "Makes induction feel less abstract with intuitive examples.",
        searchQuery: "The Organic Chemistry Tutor mathematical induction",
      },
      {
        title: "Graph Theory Basics",
        channel: "William Fiset",
        why: "Visual approach to graph concepts that matter in algorithms.",
        searchQuery: "William Fiset graph theory basics",
      },
    ],
    weeks: 6,
  },
  {
    id: "y1-data-structures",
    title: "Data Structures Starter",
    focus: "Algorithms",
    description:
      "Implement and understand arrays, linked lists, stacks, queues, and basic trees. Learn when to use each.",
    lessons: [
      {
        id: "lesson-1",
        title: "Big O Notation & Complexity",
        description: "Measure how algorithms scale with input size.",
        topics: ["Time Complexity", "Space Complexity", "Best/Worst/Average Case"],
      },
      {
        id: "lesson-2",
        title: "Arrays & Memory",
        description: "Understand fixed-size collections and memory layout.",
        topics: ["Indexing", "Cache Performance", "Resizable Arrays"],
      },
      {
        id: "lesson-3",
        title: "Linked Lists",
        description: "Build flexible lists using pointers and nodes.",
        topics: ["Singly Linked", "Doubly Linked", "Operations Complexity"],
      },
      {
        id: "lesson-4",
        title: "Stacks & Queues",
        description: "Implement LIFO and FIFO data structures.",
        topics: ["Push/Pop", "Enqueue/Dequeue", "Use Cases"],
      },
      {
        id: "lesson-5",
        title: "Hash Maps & Hash Tables",
        description: "Fast lookups using hash functions.",
        topics: ["Hash Functions", "Collisions", "Load Factor", "Complexity Analysis"],
      },
      {
        id: "lesson-6",
        title: "Trees & Traversal",
        description: "Hierarchical structures and how to visit all nodes.",
        topics: ["Binary Trees", "Tree Properties", "Inorder/Preorder/Postorder"],
      },
      {
        id: "lesson-7",
        title: "Sorting Algorithms Intro",
        description: "Understand bubble sort, insertion sort, and merge sort.",
        topics: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Comparisons"],
      },
    ],
    project: {
      id: "proj-3",
      title: "Student Database with Multiple Views",
      description:
        "Build a student database that supports fast lookup by ID, name, and GPA using different data structures. Compare performance.",
      deliverables: [
        "Implement hash map, linked list, and binary search tree versions",
        "Support add, remove, find, and range query operations",
        "Benchmark each data structure on 1K, 10K, and 100K students",
        "Document why each structure is best for different queries",
      ],
      stretchGoal:
        "Add a hybrid approach that uses multiple structures and chooses the best for each query type.",
      difficulty: "Intermediate",
      estimatedWeeks: 3,
    },
    videos: [
      {
        title: "Data Structures Easy to Advanced",
        channel: "William Fiset",
        why: "Comprehensive series with animations and clear explanations.",
        searchQuery: "William Fiset data structures playlist",
      },
      {
        title: "Big O Notation Explained",
        channel: "CS Dojo",
        why: "Quick and intuitive understanding of algorithmic complexity.",
        searchQuery: "CS Dojo Big O notation explained",
      },
      {
        title: "Implementing Data Structures from Scratch",
        channel: "freeCodeCamp",
        why: "Hands-on coding along with detailed explanations.",
        searchQuery: "freeCodeCamp implementing data structures from scratch",
      },
    ],
    weeks: 7,
  },
  {
    id: "y1-web-basics",
    title: "Web Development Fundamentals",
    focus: "Tools/Web",
    description:
      "Learn HTML, CSS, JavaScript, and how to build and deploy interactive web pages.",
    lessons: [
      {
        id: "lesson-1",
        title: "HTML Fundamentals",
        description: "Create semantic HTML documents.",
        topics: ["Elements", "Attributes", "Document Structure", "Forms"],
      },
      {
        id: "lesson-2",
        title: "CSS Layout & Styling",
        description: "Style and position elements on a page.",
        topics: ["Selectors", "Flexbox", "Grid", "Responsive Design"],
      },
      {
        id: "lesson-3",
        title: "JavaScript Basics in the Browser",
        description: "Make pages interactive with JavaScript.",
        topics: ["DOM Selection", "Event Handlers", "DOM Manipulation"],
      },
      {
        id: "lesson-4",
        title: "Fetch & APIs",
        description: "Retrieve data from servers asynchronously.",
        topics: ["Promises", "Async/Await", "JSON", "HTTP Methods"],
      },
      {
        id: "lesson-5",
        title: "Accessibility & Performance",
        description: "Build sites that work for everyone and load fast.",
        topics: ["ARIA Labels", "Keyboard Navigation", "Image Optimization"],
      },
      {
        id: "lesson-6",
        title: "Deployment & Hosting",
        description: "Put your site live on the internet.",
        topics: ["Static Hosting", "GitHub Pages", "Custom Domains"],
      },
    ],
    project: {
      id: "proj-4",
      title: "Personal Portfolio Website",
      description:
        "Build a responsive portfolio site showcasing your projects, skills, and journey. Include contact form and blog section.",
      deliverables: [
        "Responsive design that works on mobile, tablet, and desktop",
        "About section explaining your journey and interests",
        "Projects showcase with descriptions and links to GitHub",
        "Contact form (can be static or use third-party form handler)",
        "Accessible color contrast and keyboard navigation",
        "Deployed and live on a public URL",
      ],
      stretchGoal:
        "Add a blog section, dark mode toggle, or interactive skill visualization.",
      difficulty: "Beginner",
      estimatedWeeks: 2,
    },
    videos: [
      {
        title: "HTML & CSS Full Course",
        channel: "freeCodeCamp",
        why: "Comprehensive from zero to production-ready responsive design.",
        searchQuery: "freeCodeCamp HTML CSS full course responsive design",
      },
      {
        title: "JavaScript for the Web",
        channel: "Traversy Media",
        why: "Focuses on DOM manipulation and making pages interactive.",
        searchQuery: "Traversy Media JavaScript for the web",
      },
      {
        title: "Web Development Fundamentals",
        channel: "Khan Academy",
        why: "Beginner-friendly with interactive exercises.",
        searchQuery: "Khan Academy web development fundamentals HTML CSS JavaScript",
      },
    ],
    weeks: 5,
  },
];

export default function Year1Page({ onNavigate }: Year1PageProps) {
  return (
    <YearPageLayout
      yearNumber={1}
      yearTitle="1st Year: Foundation"
      yearSubtitle="Building Core Competencies"
      yearDescription="Your first year establishes the fundamentals that every later computer science topic depends on. You'll develop programming fluency, mathematical thinking, and build your first real projects that you can show to others."
      semesterGoal="Finish the year able to write clear programs, understand algorithms and data structures, reason about complexity, and build and deploy a web application."
      modules={year1Modules}
      difficulty="Beginner"
      onNavigate={onNavigate}
    />
  );
}
