import YearPageLayout, { Module } from "../components/YearPageLayout";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface MasterPageProps {
  onNavigate: (page: PageType) => void;
}

const masterModules: Module[] = [
  {
    id: "m-research",
    title: "Research Design & Scholarly Practice",
    focus: "Research",
    description: "Learn to conduct and publish research in computer science.",
    lessons: [
      {
        id: "lesson-1",
        title: "Reading Research Papers",
        description: "Extract value from academic publications efficiently.",
        topics: ["Structure", "Claims", "Methods", "Limitations", "Future Work"],
      },
      {
        id: "lesson-2",
        title: "Literature Review",
        description: "Synthesize existing work into a coherent narrative.",
        topics: ["Search Strategy", "Databases", "Mapping", "Themes", "Gaps"],
      },
      {
        id: "lesson-3",
        title: "Experimental Design",
        description: "Design rigorous studies that prove or disprove hypotheses.",
        topics: ["Hypothesis", "Controls", "Baselines", "Reproducibility", "Statistics"],
      },
      {
        id: "lesson-4",
        title: "Responsible Research",
        description: "Conduct ethical, unbiased, reproducible research.",
        topics: ["IRB", "Bias", "Fairness", "Reproducibility", "Data Management"],
      },
      {
        id: "lesson-5",
        title: "Academic Writing",
        description: "Write papers suitable for publication.",
        topics: ["Structure", "Clarity", "Citations", "Review Process"],
      },
    ],
    project: {
      id: "proj-research",
      title: "Reproducible Paper Replication",
      description:
        "Replicate a published paper, document gaps, and propose an extension.",
      deliverables: [
        "Replication package: code, data, environment, instructions",
        "Comparison of original vs replicated results with analysis",
        "Extension proposal with hypothesis and evaluation plan",
        "Written report suitable for publication as a replication note",
      ],
      stretchGoal: "Publish the replication or extension as a workshop paper.",
      difficulty: "Expert",
      estimatedWeeks: 8,
    },
    videos: [
      {
        title: "How to Read a Computer Science Paper",
        channel: "MIT",
        why: "Strategic approach to understanding research publications.",
        searchQuery: "how to read computer science research papers MIT",
      },
      {
        title: "Reproducible Research in Data Science",
        channel: "DataCamp",
        why: "Best practices for research that others can verify.",
        searchQuery: "reproducible research practices data science",
      },
      {
        title: "Academic Writing Techniques",
        channel: "Coursera",
        why: "Writing for academic and technical audiences.",
        searchQuery: "academic writing for computer science researchers",
      },
    ],
    weeks: 8,
  },
  {
    id: "m-theory",
    title: "Advanced Theory & Algorithms",
    focus: "Theory",
    description: "Study computational complexity, advanced algorithms, and theoretical foundations.",
    lessons: [
      {
        id: "lesson-1",
        title: "Complexity Classes",
        description: "Understand P, NP, NP-Complete, and beyond.",
        topics: ["Time Complexity", "Space Complexity", "Reductions", "Hardness"],
      },
      {
        id: "lesson-2",
        title: "NP-Completeness",
        description: "Recognize hard problems and prove hardness.",
        topics: ["NP-Complete Problems", "Reductions", "Cook's Theorem"],
      },
      {
        id: "lesson-3",
        title: "Approximation Algorithms",
        description: "Solve NP-hard problems with good approximate answers.",
        topics: ["Approximation Ratio", "Greedy Approximations", "Analysis"],
      },
      {
        id: "lesson-4",
        title: "Randomized Algorithms",
        description: "Use randomness to achieve better complexity.",
        topics: ["Randomized QuickSort", "Las Vegas", "Monte Carlo", "Analysis"],
      },
      {
        id: "lesson-5",
        title: "Advanced Topics",
        description: "Explore advanced algorithm design paradigms.",
        topics: ["Streaming Algorithms", "Online Algorithms", "Quantum Algorithms"],
      },
    ],
    project: {
      id: "proj-theory",
      title: "Algorithmic Research Brief",
      description:
        "Investigate an advanced algorithmic problem with proof and implementation.",
      deliverables: [
        "Problem definition with motivation and application",
        "Literature review of existing solutions",
        "Novel approach or improved analysis",
        "Proof of correctness and complexity bounds",
        "Implementation and empirical evaluation",
      ],
      stretchGoal:
        "Submit to a theory conference or publish as a technical report.",
      difficulty: "Expert",
      estimatedWeeks: 10,
    },
    videos: [
      {
        title: "Advanced Algorithms",
        channel: "MIT OpenCourseWare",
        why: "Graduate-level treatment of algorithm design and analysis.",
        searchQuery: "MIT advanced algorithms course graduate",
      },
      {
        title: "Computational Complexity",
        channel: "UC Berkeley",
        why: "Rigorous foundation in complexity theory.",
        searchQuery: "UC Berkeley computational complexity theory lecture",
      },
      {
        title: "Approximation Algorithms",
        channel: "Coursera",
        why: "Algorithms for NP-hard problems.",
        searchQuery: "approximation algorithms for NP hard problems",
      },
    ],
    weeks: 10,
  },
  {
    id: "m-systems-ai",
    title: "Advanced Specialization Track",
    focus: "Specialization",
    description: "Deep expertise in systems, AI, security, or your chosen field.",
    lessons: [
      {
        id: "lesson-1",
        title: "Specialized Fundamentals",
        description: "Deep understanding of your field's foundations.",
        topics: ["Core Concepts", "Key Papers", "Standards", "Best Practices"],
      },
      {
        id: "lesson-2",
        title: "Current Research Frontiers",
        description: "Understand what researchers are working on now.",
        topics: ["Recent Papers", "Open Problems", "Emerging Trends"],
      },
      {
        id: "lesson-3",
        title: "Tool Mastery",
        description: "Expert use of tools in your specialization.",
        topics: ["Frameworks", "Libraries", "Infrastructure", "Debugging"],
      },
      {
        id: "lesson-4",
        title: "Practical Project Work",
        description: "Large-scale implementation of specialized concepts.",
        topics: ["System Building", "Evaluation", "Benchmarking", "Optimization"],
      },
    ],
    project: {
      id: "proj-advanced",
      title: "Graduate Research Artifact",
      description:
        "Substantial contribution in your specialization: tool, system, benchmark, or model.",
      deliverables: [
        "Technical design document with related work",
        "Full implementation with documentation",
        "Comprehensive evaluation against baselines",
        "Technical report suitable for publication",
      ],
      stretchGoal:
        "Publish at a top venue or release as widely-used open source.",
      difficulty: "Expert",
      estimatedWeeks: 16,
    },
    videos: [
      {
        title: "Advanced Systems & Architecture",
        channel: "CMU & MIT",
        why: "Graduate-level systems courses from top programs.",
        searchQuery: "CMU graduate systems architecture course",
      },
      {
        title: "Deep Learning & NLP Research",
        channel: "Stanford & UC Berkeley",
        why: "Cutting-edge AI research from leading programs.",
        searchQuery: "Stanford deep learning research seminars NLP",
      },
      {
        title: "Security Research",
        channel: "USENIX & Black Hat",
        why: "Real-world security research and threat analysis.",
        searchQuery: "USENIX security conference research talks",
      },
    ],
    weeks: 16,
  },
  {
    id: "m-thesis",
    title: "Thesis, Publication & Leadership",
    focus: "Leadership",
    description:
      "Complete your research thesis, guide others, and establish thought leadership.",
    lessons: [
      {
        id: "lesson-1",
        title: "Thesis Planning & Scoping",
        description: "Define a research project of sufficient depth and novelty.",
        topics: ["Problem Selection", "Scope", "Timeline", "Risk Management"],
      },
      {
        id: "lesson-2",
        title: "Research Execution",
        description: "Conduct your research with rigor and integrity.",
        topics: ["Methodology", "Experiments", "Documentation", "Iteration"],
      },
      {
        id: "lesson-3",
        title: "Thesis Writing",
        description: "Synthesize your work into a cohesive thesis document.",
        topics: ["Structure", "Clarity", "Proof Reading", "Defense Prep"],
      },
      {
        id: "lesson-4",
        title: "Publication & Dissemination",
        description: "Share your work with the broader research community.",
        topics: ["Paper Writing", "Conference Selection", "Peer Review"],
      },
      {
        id: "lesson-5",
        title: "Technical Leadership",
        description: "Mentor others and shape research direction.",
        topics: ["Mentoring", "Collaboration", "Ethics", "Impact"],
      },
    ],
    project: {
      id: "proj-thesis",
      title: "Completed Thesis & Publication",
      description: "Your graduate thesis with supporting materials for defense and publication.",
      deliverables: [
        "Completed thesis draft with research contribution",
        "Reproducibility appendix with code and data",
        "Defense presentation and slides",
        "Publication-ready paper for conference submission",
        "Leadership reflection on collaboration and impact",
      ],
      stretchGoal: "Publish at top-tier venue and mentor junior researchers.",
      difficulty: "Expert",
      estimatedWeeks: 24,
    },
    videos: [
      {
        title: "How to Write & Defend a Thesis",
        channel: "University Graduate Schools",
        why: "Guidance from advisors on the thesis process.",
        searchQuery: "how to write and defend a master thesis computer science",
      },
      {
        title: "Conference Presentation Skills",
        channel: "ACM & IEEE",
        why: "Present research effectively to academic audiences.",
        searchQuery: "academic conference presentation skills tutorial",
      },
      {
        title: "Transitioning to Technical Leadership",
        channel: "Staff Engineering Talks",
        why: "Move from individual contributor to technical leader.",
        searchQuery: "staff engineering technical leadership career growth",
      },
    ],
    weeks: 24,
  },
];

export default function MasterPage({ onNavigate }: MasterPageProps) {
  return (
    <YearPageLayout
      yearNumber={5}
      yearTitle="Master's: Expert Mastery"
      yearSubtitle="Graduate-Level Excellence"
      yearDescription="At the master's level, you shift from learning established knowledge to creating new knowledge. Conduct original research, publish in academic venues, and establish yourself as an expert in your field."
      semesterGoal="Complete a research thesis, publish your work, mentor others, and establish a research agenda that advances the field."
      modules={masterModules}
      difficulty="Expert"
      onNavigate={onNavigate}
    />
  );
}
