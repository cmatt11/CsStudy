import { useState } from "react";
import CobwebVisualizer from "../components/CobwebVisualizer";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const years = [
    {
      id: "year1",
      title: "1st Year",
      subtitle: "Foundation",
      description: "Build programming habits, fundamentals, and tool fluency",
      difficulty: "Beginner",
      color: "from-amber-100 to-orange-100",
      borderColor: "border-amber-700",
      icon: "🌱",
    },
    {
      id: "year2",
      title: "2nd Year",
      subtitle: "Core CS",
      description: "Master algorithms, data structures, and systems design",
      difficulty: "Intermediate",
      color: "from-pink-100 to-pink-200",
      borderColor: "border-pink-700",
      icon: "🔗",
    },
    {
      id: "year3",
      title: "3rd Year",
      subtitle: "Applied Depth",
      description: "Build production systems, AI models, and security practices",
      difficulty: "Advanced",
      color: "from-stone-200 to-stone-300",
      borderColor: "border-stone-800",
      icon: "⚙️",
    },
    {
      id: "year4",
      title: "4th Year",
      subtitle: "Specialization",
      description: "Deep dive into your niche and prepare for your career",
      difficulty: "Advanced",
      color: "from-black to-gray-800",
      borderColor: "border-black",
      textColor: "text-white",
      icon: "🎯",
    },
    {
      id: "master",
      title: "Master's",
      subtitle: "Expert Mastery",
      description: "Research, innovation, and technical leadership",
      difficulty: "Expert",
      color: "from-pink-950 to-red-950",
      borderColor: "border-pink-950",
      textColor: "text-white",
      icon: "👑",
    },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b-2 border-black/10 bg-[#ead9c5]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-2xl font-black uppercase tracking-[0.24em] text-black">
            CS Mastery Web
          </h1>
          <nav className="hidden gap-6 md:flex">
            <a href="#years" className="font-semibold text-black/70 transition hover:text-black">
              Programs
            </a>
            <a href="#about" className="font-semibold text-black/70 transition hover:text-black">
              About
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="mb-12 text-center lg:mb-20">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-pink-950/70">
              Welcome to your learning journey
            </p>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] tracking-[-0.07em] text-black sm:text-7xl">
              Learn Computer Science Like a <span className="text-pink-600">Web</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/70 mx-auto">
              Each topic is a node. Each connection is your understanding. Watch your learning web grow as you progress through our structured program.
            </p>
          </div>

          {/* Interactive Cobweb */}
          <div className="mb-16 rounded-xl border-2 border-black bg-white/60 p-8 shadow-[16px_16px_0_rgba(190,24,93,0.2)]">
            <CobwebVisualizer />
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-black/60">
              Start your journey
            </p>
            <a
              href="#years"
              className="mt-4 inline-flex items-center justify-center border-2 border-black bg-black px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:-translate-y-1 hover:bg-pink-950 focus:outline-none focus:ring-4 focus:ring-pink-300"
            >
              Explore Programs
              <span className="ml-3">→</span>
            </a>
          </div>
        </section>

        {/* Programs Section */}
        <section id="years" className="border-t-2 border-black bg-[#f7efe5]/50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 text-center">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-pink-950/70">
                Five structured programs
              </p>
              <h2 className="mt-4 text-5xl font-black tracking-[-0.05em] text-black sm:text-6xl">
                Your Learning Path
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              {years.map((year, index) => (
                <button
                  key={year.id}
                  onClick={() => onNavigate(year.id as PageType)}
                  onMouseEnter={() => setHoveredYear(index)}
                  onMouseLeave={() => setHoveredYear(null)}
                  className={`group relative border-2 p-6 text-left transition duration-300 focus:outline-none focus:ring-4 focus:ring-pink-300 ${
                    year.borderColor
                  } ${
                    hoveredYear === index
                      ? `bg-gradient-to-br ${year.color} shadow-[12px_12px_0_rgba(0,0,0,0.15)] -translate-y-2`
                      : `bg-white/70 hover:bg-gradient-to-br ${year.color} hover:shadow-[12px_12px_0_rgba(0,0,0,0.1)] hover:-translate-y-1`
                  }`}
                >
                  <div className="text-4xl mb-3">{year.icon}</div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-black/50">
                    {year.subtitle}
                  </p>
                  <h3 className={`mt-2 text-2xl font-black tracking-[-0.04em] ${year.textColor || "text-black"}`}>
                    {year.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-6 ${year.textColor ? "text-white/80" : "text-black/65"}`}>
                    {year.description}
                  </p>
                  <div className={`mt-4 inline-flex border px-2 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${
                    year.textColor
                      ? "border-white/40 text-white"
                      : "border-black/30 text-black/70"
                  }`}>
                    {year.difficulty}
                  </div>
                  <div className={`mt-4 overflow-hidden h-1 bg-black/10 group-hover:bg-black/20`}>
                    <div
                      className="h-full bg-pink-600 transition-all duration-300"
                      style={{
                        width: hoveredYear === index ? "100%" : "0%",
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-pink-950/70">
                Why a cobweb?
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-black sm:text-5xl">
                Learning is a <span className="text-pink-600">connected web</span>
              </h2>
              <div className="mt-8 space-y-4">
                <p className="text-lg leading-7 text-black/75">
                  Each course, project, and concept is a node in your knowledge web. The threads connecting them represent your understanding of how everything relates.
                </p>
                <p className="text-lg leading-7 text-black/75">
                  As you progress, your web becomes denser and stronger. Isolated facts become systems. Quick fixes become elegant solutions. Your learning accelerates.
                </p>
              </div>
            </div>

            <div className="border-2 border-black bg-white/70 p-8 shadow-[12px_12px_0_rgba(190,24,93,0.16)]">
              <h3 className="text-2xl font-black tracking-[-0.03em] text-black">
                Key Features
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Detailed lessons for each topic",
                  "Hand-picked video recommendations",
                  "Real-world projects with stretch goals",
                  "Progress tracking across your journey",
                  "Interactive cobweb visualization",
                  "Career preparation guidance",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 border-b border-black/10 pb-3"
                  >
                    <span className="mt-1 text-2xl">✓</span>
                    <span className="text-base text-black/75">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t-2 border-black bg-black text-white py-8">
          <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
            <p className="font-semibold">
              Build your CS knowledge web, one connection at a time.
            </p>
            <p className="mt-2 text-white/60 text-sm">
              © 2024 CS Mastery Roadmap. Designed for students, by educators.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
