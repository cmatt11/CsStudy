# CS Mastery Roadmap - Interactive Learning Web

A beautiful, interactive multi-page web application for computer science students to navigate their academic journey through 5 years of study (1st Year to Master's).

## 🎯 Features

### **Interactive Cobweb Visualization**
- Dynamic canvas-based visualization showing how CS topics interconnect
- Color-coded by academic year
- Hover to explore connections between topics
- Represents learning as a growing web of knowledge

### **Multi-Page Architecture**
- **Home Page**: Hero section with cobweb visualization and program overview
- **Year 1**: Foundation year (Beginner) - Programming, Math, Data Structures, Web Basics
- **Year 2**: Core CS (Intermediate) - OOP, Algorithms, Databases, OS & Networks
- **Year 3**: Applied Depth (Advanced) - Systems, AI/ML, Security, Teamwork
- **Year 4**: Specialization (Advanced) - Deep dives into chosen areas, Capstone, Career prep
- **Master's**: Expert Mastery (Advanced) - Research, Advanced Theory, Leadership

### **Comprehensive Curriculum**
Each of the 21 modules includes:
- **Detailed Lessons**: 5-8 lessons per module with specific topics
- **Hand-picked Videos**: 3-4 recommended videos with YouTube search integration
- **Real-World Projects**: 1 major project per module with deliverables and stretch goals
- **Progress Tracking**: Mark lessons, videos, and projects as complete
- **Difficulty Levels**: Beginner → Builder → Intermediate → Advanced

### **User-Friendly Interface**
- **Tabbed Navigation**: Switch between Lessons, Projects, and Videos
- **Module Expansion**: Click to expand modules and see all lessons
- **Progress Persistence**: All progress saved to browser localStorage
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Beautiful Color Scheme**: Light brown (#ead9c5) with pink and black accents

## 📚 Content Structure

### Year 1: Foundation
1. **Programming Fundamentals** - Variables, control flow, functions, debugging
2. **Discrete Math & Logic** - Sets, proofs, induction, graphs
3. **Data Structures Starter** - Arrays, lists, stacks, queues, hash maps, trees
4. **Web Development Fundamentals** - HTML, CSS, JavaScript, Deployment

### Year 2: Core CS
1. **Object-Oriented Design** - Classes, inheritance, design patterns, testing
2. **Algorithms & Problem Solving** - Sorting, searching, DP, graphs, backtracking
3. **Databases & SQL** - Relational design, queries, joins, optimization
4. **Operating Systems & Networks** - Processes, memory, TCP/IP, HTTP

### Year 3: Applied Depth
1. **Systems Programming** - C/Rust, concurrency, performance, debugging
2. **AI, Machine Learning & Data** - Python tools, ML workflows, neural networks
3. **Security & APIs** - Authentication, cryptography, REST design, deployment
4. **Team Software Engineering** - Agile, code review, CI/CD, architecture

### Year 4: Specialization
1. **Specialization Studio** - Choose your path (AI, Systems, Security, etc.)
2. **Distributed Systems** - Replication, consensus, scaling, observability
3. **Capstone & Research** - Year-long project proving mastery
4. **Career Preparation** - Interviews, portfolio, negotiation, planning

### Master's: Expert Mastery
1. **Research Design** - Reading papers, experiments, academic writing
2. **Advanced Theory** - Complexity, NP-completeness, approximation algorithms
3. **Advanced Specialization** - Deep expertise in chosen field
4. **Thesis & Leadership** - Research thesis, publication, technical leadership

## 🛠️ Technology Stack

- **React 19** - UI components and state management
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Vite** - Fast build tool and dev server
- **Canvas API** - Interactive cobweb visualization

## 💾 Data Persistence

Progress is automatically saved to browser localStorage:
- Key: `cs-progress-v2`
- Stores completed lessons, projects, and videos
- Persists across browser sessions

## 🎨 Design Theme

- **Background**: Warm light brown (#ead9c5) with gradient layers
- **Primary Accent**: Pink (#be185d, #ec4899)
- **Secondary**: Black, white, with gradient to stone and amber tones
- **Typography**: Bold, clean sans-serif with excellent contrast
- **Spacing**: Generous padding with consistent 8px grid

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimizations (md breakpoint: 768px)
- Desktop enhancements (lg breakpoint: 1024px)
- Touch-friendly buttons and inputs

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📖 How to Use

1. **Start at Home**: View the interactive cobweb and explore programs
2. **Choose Your Year**: Click any year card to navigate to that year's page
3. **Browse Modules**: See all modules for the year with descriptions
4. **Expand Modules**: Click module header to see lessons and details
5. **Track Progress**: Check off lessons, projects, and videos as you complete them
6. **Watch Videos**: Click video titles for YouTube search results
7. **Copy Project Brief**: Copy project descriptions to your clipboard
8. **Save Progress**: All progress automatically saves to your browser

## 🎓 Pedagogical Approach

This roadmap follows these educational principles:

- **Scaffolding**: Build from fundamentals to advanced topics
- **Spiraling**: Revisit concepts at deeper levels
- **Active Learning**: Real projects and interactive exercises
- **Interconnection**: Show how topics relate (cobweb visualization)
- **Real-World**: Projects and videos tied to actual industry practices
- **Progression**: Clear difficulty levels (Beginner → Master's)

## 📝 Project Deliverables

Each module's project includes:
- **Description**: Clear problem statement
- **Deliverables**: Specific outputs required
- **Stretch Goal**: Optional advanced challenge
- **Difficulty Level**: Appropriate challenge for that year
- **Estimated Duration**: Weeks to complete

## 🔗 Video Integration

All videos include:
- **Title**: Clear module/concept topic
- **Channel**: Source and creator
- **Why**: Explanation of learning value
- **Search Query**: Direct YouTube search link

## 🌟 Key Features

- ✅ **Progress Tracking**: localStorage persistence
- ✅ **Video Search Integration**: Direct YouTube links
- ✅ **Responsive Design**: All screen sizes
- ✅ **Beautiful UI**: Thoughtful color and spacing
- ✅ **Accessibility**: Keyboard navigation, semantic HTML
- ✅ **No Backend Required**: Fully client-side
- ✅ **Fast Loading**: Optimized bundle size

## 📄 License

This educational resource is provided as-is for learning purposes.

## 🙏 Credits

Designed and built for computer science students seeking a structured, comprehensive learning path from fundamentals through mastery.

---

**Remember**: Learning is a journey, not a destination. Your knowledge web grows with every connection you make. Keep building! 🕸️
