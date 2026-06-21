import { useEffect, useMemo, useState } from "react";

type DetailTab = "overview" | "modules" | "projects" | "videos" | "presentation";
type LearningMode = "read" | "watch" | "practice" | "slides";

export interface Lesson {
  id: string;
  title: string;
  description: string;
  topics: string[];
}

export interface Video {
  title: string;
  channel: string;
  why: string;
  searchQuery: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  stretchGoal: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  estimatedWeeks: number;
}

export interface Module {
  id: string;
  title: string;
  focus: string;
  description: string;
  lessons: Lesson[];
  project: Project;
  videos: Video[];
  weeks: number;
}

interface YearPageLayoutProps {
  yearNumber: 1 | 2 | 3 | 4 | 5;
  yearTitle: string;
  yearSubtitle: string;
  yearDescription: string;
  semesterGoal: string;
  modules: Module[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert" | string;
  onNavigate: (page: "home" | "year1" | "year2" | "year3" | "year4" | "master") => void;
}

interface ActiveWorkspace {
  moduleId: string;
  lessonId: string;
  mode: LearningMode;
}

const STORAGE_KEY = "cs-progress-v2";

const tabLabels: Record<DetailTab, string> = {
  overview: "Overview",
  modules: "Learn",
  projects: "Projects",
  videos: "Videos",
  presentation: "Presentation",
};

const modeLabels: Record<LearningMode, string> = {
  read: "Read",
  watch: "Watch",
  practice: "Practice",
  slides: "Slides",
};

function getStorageKey(yearNumber: number, itemId: string) {
  return `year${yearNumber}:${itemId}`;
}

function getLessonKey(moduleId: string, lessonId: string) {
  return `lesson:${moduleId}:${lessonId}`;
}

function getProjectKey(moduleId: string, projectId: string) {
  return `project:${moduleId}:${projectId}`;
}

function getVideoKey(moduleId: string, index: number) {
  return `video:${moduleId}:${index}`;
}

function youtubeSearchUrl(query: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function getVideoForLesson(module: Module, lessonIndex: number) {
  if (module.videos.length === 0) return undefined;
  return module.videos[lessonIndex % module.videos.length];
}

function getModuleProgress(module: Module, isCompleted: (itemId: string) => boolean) {
  const lessonKeys = module.lessons.map((lesson) => getLessonKey(module.id, lesson.id));
  const projectKey = getProjectKey(module.id, module.project.id);
  const videoKeys = module.videos.map((_, index) => getVideoKey(module.id, index));
  const allKeys = [...lessonKeys, projectKey, ...videoKeys];
  if (allKeys.length === 0) return 0;
  const finished = allKeys.filter(isCompleted).length;
  return Math.round((finished / allKeys.length) * 100);
}

function buildStudySteps(module: Module, lesson: Lesson, lessonIndex: number) {
  const topicList = lesson.topics.length > 0 ? lesson.topics.join(", ") : module.focus;
  return [
    `Read the lesson goal: ${lesson.description}`,
    `Define each topic in your own words: ${topicList}.`,
    "Trace one example by hand before writing code or notes.",
    `Connect the lesson to ${module.project.title} and decide what evidence you can show.`,
    "End with a two-minute explanation that starts with the problem and ends with the tradeoff.",
  ].map((step, index) => ({ label: `Step ${lessonIndex + 1}.${index + 1}`, text: step }));
}

function buildProjectPractice(module: Module, lesson: Lesson, lessonIndex: number) {
  const deliverable = module.project.deliverables[lessonIndex % module.project.deliverables.length];
  return [
    `Add one small feature or proof-of-concept related to ${lesson.title}.`,
    `Use at least two topic keywords in your commit message or project notes: ${lesson.topics.slice(0, 2).join(", ") || module.focus}.`,
    `Create evidence for the project deliverable: ${deliverable}.`,
    "Write what worked, what failed, and what you would improve in a project journal.",
  ];
}

function buildSlideOutline(module: Module, lesson?: Lesson) {
  const lessonTitle = lesson?.title ?? module.title;
  const topics = lesson?.topics.length ? lesson.topics : module.lessons.flatMap((item) => item.topics).slice(0, 5);

  return [
    {
      title: "Title and learning goal",
      body: `${lessonTitle}: what you learned, why it matters, and where it fits in ${module.focus}.`,
    },
    {
      title: "Problem context",
      body: `Explain the real problem behind ${module.project.title} and why this topic helps solve it.`,
    },
    {
      title: "Core concepts",
      body: `Define the important terms: ${topics.join(", ") || module.focus}.`,
    },
    {
      title: "Implementation or reasoning",
      body: "Show the algorithm, diagram, data model, proof idea, API flow, or experiment design you used.",
    },
    {
      title: "Demo and evidence",
      body: "Show screenshots, code snippets, test results, benchmark numbers, notebook output, or a short live demo.",
    },
    {
      title: "Reflection and next steps",
      body: `Explain limitations, tradeoffs, and the next improvement toward ${module.project.stretchGoal}`,
    },
  ];
}

function buildPresentationText(module: Module, lesson?: Lesson) {
  const outline = buildSlideOutline(module, lesson);
  const title = lesson ? `${module.title}: ${lesson.title}` : module.project.title;
  return [`Presentation deck: ${title}`, "", ...outline.map((slide, index) => `Slide ${index + 1}: ${slide.title}\n${slide.body}`)].join("\n\n");
}

export default function YearPageLayout({
  yearNumber,
  yearTitle,
  yearSubtitle,
  yearDescription,
  semesterGoal,
  modules,
  difficulty,
  onNavigate,
}: YearPageLayoutProps) {
  const firstModule = modules[0];
  const firstLesson = firstModule?.lessons[0];
  const [detailTab, setDetailTab] = useState<DetailTab>("overview");
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    () => new Set(firstModule ? [firstModule.id] : [])
  );
  const [activeWorkspace, setActiveWorkspace] = useState<ActiveWorkspace | null>(
    firstModule && firstLesson
      ? { moduleId: firstModule.id, lessonId: firstLesson.id, mode: "read" }
      : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return new Set(saved ? (JSON.parse(saved) as string[]) : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completed)));
  }, [completed]);

  const activeSelection = useMemo(() => {
    if (!activeWorkspace) return null;
    const module = modules.find((item) => item.id === activeWorkspace.moduleId);
    if (!module) return null;
    const lessonIndex = module.lessons.findIndex((item) => item.id === activeWorkspace.lessonId);
    const lesson = module.lessons[lessonIndex];
    if (!lesson) return null;
    return { module, lesson, lessonIndex, mode: activeWorkspace.mode };
  }, [activeWorkspace, modules]);

  const toggleExpanded = (module: Module) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(module.id)) {
        next.delete(module.id);
      } else {
        next.add(module.id);
      }
      return next;
    });

    if (module.lessons[0]) {
      setActiveWorkspace((current) =>
        current?.moduleId === module.id
          ? current
          : { moduleId: module.id, lessonId: module.lessons[0].id, mode: "read" }
      );
    }
  };

  const openWorkspace = (module: Module, lesson: Lesson, mode: LearningMode) => {
    setExpandedModules((prev) => new Set(prev).add(module.id));
    setActiveWorkspace({ moduleId: module.id, lessonId: lesson.id, mode });
    setDetailTab("modules");
  };

  const toggleCompleted = (itemId: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      const key = getStorageKey(yearNumber, itemId);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const isCompleted = (itemId: string) => completed.has(getStorageKey(yearNumber, itemId));

  const copyText = async (id: string, text: string) => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
  };

  const difficultyColorMap = {
    Beginner: "border-amber-700 bg-amber-100 text-amber-950",
    Intermediate: "border-pink-700 bg-pink-100 text-pink-950",
    Advanced: "border-stone-800 bg-stone-200 text-stone-950",
    Expert: "border-pink-950 bg-pink-950 text-white",
  };
  const difficultyStyleColor = (difficultyColorMap as Record<string, string>)[difficulty] || difficultyColorMap.Advanced;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b-2 border-black/10 bg-[#ead9c5]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:text-pink-700"
          >
            &lt;- Back
          </button>
          <h1 className="text-center text-lg font-black uppercase tracking-[0.2em] text-black sm:text-xl">
            {yearTitle}
          </h1>
          <div className={`border px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${difficultyStyleColor}`}>
            {difficulty}
          </div>
        </div>
      </header>

      <main>
        <section className="border-b-2 border-black bg-gradient-to-br from-[#f7efe5] to-pink-50/30">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-pink-950/70">
              {yearSubtitle}
            </p>
            <h2 className="mt-3 text-5xl font-black tracking-[-0.07em] text-black sm:text-6xl">
              {yearTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/75">
              {yearDescription}
            </p>
            <div className="mt-8 border-l-4 border-pink-700 bg-pink-50 px-6 py-4">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-950/70">
                Semester Goal
              </p>
              <p className="mt-2 text-base leading-7 text-black/75">{semesterGoal}</p>
            </div>
          </div>
        </section>

        <section className="border-b-2 border-black bg-white/40">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex gap-1 overflow-x-auto border-b-2 border-black/20">
              {(Object.keys(tabLabels) as DetailTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDetailTab(tab)}
                  className={`whitespace-nowrap px-5 py-4 text-sm font-black uppercase tracking-[0.16em] transition focus:outline-none focus:ring-4 focus:ring-pink-300 sm:px-6 ${
                    detailTab === tab
                      ? "border-b-2 border-black bg-black text-white"
                      : "text-black/70 hover:bg-pink-100/50 hover:text-black"
                  }`}
                >
                  {tab === "modules" ? `${tabLabels[tab]} (${modules.length})` : tabLabels[tab]}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          {detailTab === "overview" && (
            <div className="max-w-5xl">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-950/70">
                Study dashboard
              </p>
              <h3 className="mt-2 text-3xl font-black tracking-[-0.05em] text-black">
                {yearTitle} learning map
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-black/70">
                Each module now works like a mini-classroom: read the topic guide, watch a matched video, practice inside the project, then copy a presentation outline to explain your work.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {modules.map((module, idx) => {
                  const progress = getModuleProgress(module, isCompleted);
                  return (
                    <button
                      key={module.id}
                      type="button"
                      onClick={() => {
                        setDetailTab("modules");
                        toggleExpanded(module);
                      }}
                      className="group border-2 border-black/20 bg-white/70 p-5 text-left transition hover:-translate-y-1 hover:border-black hover:bg-pink-50 hover:shadow-[8px_8px_0_rgba(0,0,0,0.1)] focus:outline-none focus:ring-4 focus:ring-pink-300"
                    >
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-pink-950/70">
                        Module {idx + 1} / {module.focus}
                      </p>
                      <h4 className="mt-2 text-xl font-black tracking-[-0.03em] text-black">
                        {module.title}
                      </h4>
                      <p className="mt-3 text-sm leading-6 text-black/70">{module.description}</p>
                      <div className="mt-5 flex items-center gap-3">
                        <div className="h-2 flex-1 bg-black/10">
                          <div className="h-full bg-pink-600 transition-all duration-500" style={{ width: `${progress}%` }} />
                        </div>
                        <span className="text-xs font-black uppercase tracking-[0.14em] text-black/55">{progress}%</span>
                      </div>
                      <p className="mt-4 text-xs font-semibold text-black/50">
                        {module.lessons.length} readable topics / {module.videos.length} videos / 1 project deck
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {detailTab === "modules" && (
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-950/70">
                    Interactive module classroom
                  </p>
                  <h3 className="mt-2 text-3xl font-black tracking-[-0.05em] text-black">
                    Read, watch, practice, present
                  </h3>
                </div>

                {modules.map((module) => {
                  const isExpanded = expandedModules.has(module.id);
                  const progress = getModuleProgress(module, isCompleted);
                  return (
                    <div key={module.id} className="overflow-hidden border-2 border-black bg-white/70">
                      <button
                        onClick={() => toggleExpanded(module)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-pink-50/70 focus:outline-none focus:ring-4 focus:ring-pink-300"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-950/70">
                            {module.focus}
                          </p>
                          <h4 className="mt-1 text-2xl font-black tracking-[-0.03em] text-black">
                            {module.title}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-black/65">{module.description}</p>
                          <div className="mt-4 flex items-center gap-3">
                            <div className="h-2 flex-1 bg-black/10">
                              <div className="h-full bg-pink-600 transition-all duration-500" style={{ width: `${progress}%` }} />
                            </div>
                            <span className="text-xs font-black text-black/50">{progress}%</span>
                          </div>
                        </div>
                        <span className="text-2xl font-black text-black">{isExpanded ? "-" : "+"}</span>
                      </button>

                      {isExpanded && (
                        <div className="border-t-2 border-black/20 bg-white/45 p-4">
                          <div className="grid gap-3">
                            {module.lessons.map((lesson, lessonIndex) => {
                              const lessonKey = getLessonKey(module.id, lesson.id);
                              const lessonDone = isCompleted(lessonKey);
                              const isActive = activeWorkspace?.moduleId === module.id && activeWorkspace.lessonId === lesson.id;
                              return (
                                <div
                                  key={lesson.id}
                                  className={`border-l-4 p-4 transition ${
                                    isActive ? "border-pink-700 bg-pink-50" : "border-black/20 bg-white/70 hover:border-pink-500"
                                  }`}
                                >
                                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-pink-950/60">
                                        Topic {lessonIndex + 1}
                                      </p>
                                      <h5 className="mt-1 text-lg font-black tracking-[-0.02em] text-black">
                                        {lesson.title}
                                      </h5>
                                      <p className="mt-1 text-sm leading-6 text-black/65">{lesson.description}</p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => toggleCompleted(lessonKey)}
                                      className={`shrink-0 border-2 border-black px-3 py-2 text-xs font-black uppercase tracking-[0.14em] transition ${
                                        lessonDone ? "bg-black text-white" : "bg-white text-black hover:bg-pink-100"
                                      }`}
                                    >
                                      {lessonDone ? "Finished" : "Mark done"}
                                    </button>
                                  </div>

                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {lesson.topics.map((topic) => (
                                      <button
                                        key={topic}
                                        type="button"
                                        onClick={() => openWorkspace(module, lesson, "read")}
                                        className="bg-pink-100 px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-pink-950 transition hover:bg-pink-200"
                                      >
                                        Read: {topic}
                                      </button>
                                    ))}
                                  </div>

                                  <div className="mt-4 grid gap-2 sm:grid-cols-4">
                                    {(Object.keys(modeLabels) as LearningMode[]).map((mode) => (
                                      <button
                                        key={mode}
                                        type="button"
                                        onClick={() => openWorkspace(module, lesson, mode)}
                                        className={`border border-black px-3 py-2 text-xs font-black uppercase tracking-[0.12em] transition focus:outline-none focus:ring-4 focus:ring-pink-300 ${
                                          isActive && activeWorkspace?.mode === mode
                                            ? "bg-black text-white"
                                            : "bg-white/80 text-black hover:bg-pink-100"
                                        }`}
                                      >
                                        {modeLabels[mode]}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="lg:sticky lg:top-24 lg:self-start">
                {activeSelection ? (
                  <LearningWorkspace
                    module={activeSelection.module}
                    lesson={activeSelection.lesson}
                    lessonIndex={activeSelection.lessonIndex}
                    mode={activeSelection.mode}
                    isCompleted={isCompleted}
                    copiedId={copiedId}
                    onModeChange={(mode) => openWorkspace(activeSelection.module, activeSelection.lesson, mode)}
                    onToggleComplete={() => toggleCompleted(getLessonKey(activeSelection.module.id, activeSelection.lesson.id))}
                    onCopy={(id, text) => copyText(id, text)}
                  />
                ) : (
                  <div className="border-2 border-dashed border-black/30 bg-white/50 p-8 text-center">
                    <p className="text-xl font-black text-black">Choose a lesson to start.</p>
                    <p className="mt-2 text-sm text-black/60">Open a module and select Read, Watch, Practice, or Slides.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {detailTab === "projects" && (
            <div className="max-w-5xl space-y-6">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-950/70">
                Buildable portfolio work
              </p>
              <h3 className="text-3xl font-black tracking-[-0.05em] text-black">
                Projects with presentation-ready evidence
              </h3>
              {modules.map((module) => {
                const projectKey = getProjectKey(module.id, module.project.id);
                const projectDeck = buildPresentationText(module);
                return (
                  <div key={module.id} className="border-2 border-black bg-white/70 p-6 shadow-[8px_8px_0_rgba(0,0,0,0.08)]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-950/70">
                          {module.title} project
                        </p>
                        <h4 className="mt-2 text-2xl font-black tracking-[-0.03em] text-black">
                          {module.project.title}
                        </h4>
                      </div>
                      <div className="border border-black/30 bg-pink-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-pink-950">
                        {module.project.difficulty} / {module.project.estimatedWeeks} weeks
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-7 text-black/75">{module.project.description}</p>

                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                      <div>
                        <h5 className="font-black text-black">Deliverables to build</h5>
                        <ul className="mt-3 space-y-2">
                          {module.project.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex gap-2 text-sm leading-6 text-black/70">
                              <span>-</span>
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-black p-4 text-white">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-200">
                          Work evidence to save
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-white/80">
                          <li>- One screenshot or terminal output per deliverable</li>
                          <li>- One diagram showing how the solution works</li>
                          <li>- One metric, test result, or proof of correctness</li>
                          <li>- One limitation and next improvement</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-l-4 border-pink-700 bg-pink-50 p-4">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">Stretch goal</p>
                      <p className="mt-2 text-sm leading-6 text-black/75">{module.project.stretchGoal}</p>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <button
                        onClick={() => toggleCompleted(projectKey)}
                        className={`border-2 border-black px-4 py-3 text-sm font-black uppercase tracking-[0.16em] transition ${
                          isCompleted(projectKey) ? "bg-black text-white" : "bg-white text-black hover:bg-pink-100"
                        }`}
                      >
                        {isCompleted(projectKey) ? "Project finished" : "Mark project built"}
                      </button>
                      <button
                        onClick={() => copyText(`project-${module.id}`, projectDeck)}
                        className="border-2 border-black bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:bg-pink-100"
                      >
                        {copiedId === `project-${module.id}` ? "Deck copied" : "Copy deck"}
                      </button>
                      <button
                        onClick={() => setDetailTab("presentation")}
                        className="border-2 border-black bg-black px-4 py-3 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:bg-pink-950"
                      >
                        Open presentation
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {detailTab === "videos" && (
            <div className="max-w-5xl space-y-6">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-950/70">
                Watch with purpose
              </p>
              <h3 className="text-3xl font-black tracking-[-0.05em] text-black">
                Recommended videos and viewing tasks
              </h3>
              {modules.map((module) => (
                <div key={module.id} className="border-2 border-black/20 bg-white/60 p-5">
                  <h4 className="text-xl font-black tracking-[-0.03em] text-black">{module.title}</h4>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {module.videos.map((video, idx) => {
                      const videoKey = getVideoKey(module.id, idx);
                      return (
                        <div key={video.title} className="border-l-4 border-pink-700 bg-white/70 p-4 transition hover:bg-pink-50">
                          <a
                            href={youtubeSearchUrl(video.searchQuery)}
                            target="_blank"
                            rel="noreferrer"
                            className="text-lg font-black text-black underline decoration-pink-600 decoration-2 underline-offset-2 hover:text-pink-700"
                          >
                            {video.title}
                          </a>
                          <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">
                            {video.channel}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-black/70">{video.why}</p>
                          <div className="mt-4 bg-pink-50 p-3 text-sm leading-6 text-black/70">
                            <p className="font-black text-black">Viewing task</p>
                            <p>Pause once to write a definition, once to copy an example, and once to connect the video to {module.project.title}.</p>
                          </div>
                          <button
                            onClick={() => toggleCompleted(videoKey)}
                            className={`mt-4 w-full border-2 border-black px-3 py-2 text-xs font-black uppercase tracking-[0.14em] transition ${
                              isCompleted(videoKey) ? "bg-black text-white" : "bg-white text-black hover:bg-pink-100"
                            }`}
                          >
                            {isCompleted(videoKey) ? "Watched" : "Mark watched"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {detailTab === "presentation" && (
            <div className="max-w-5xl space-y-8">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-950/70">
                  Presentation builder
                </p>
                <h3 className="mt-2 text-3xl font-black tracking-[-0.05em] text-black">
                  Turn work into a reusable class or portfolio presentation
                </h3>
                <p className="mt-4 max-w-3xl text-base leading-7 text-black/70">
                  Use these slide outlines after finishing lessons and projects. Each deck is structured so students can present what they read, watched, built, tested, and improved.
                </p>
              </div>

              {modules.map((module) => {
                const outline = buildSlideOutline(module);
                const copyId = `deck-${module.id}`;
                return (
                  <div key={module.id} className="border-2 border-black bg-white/70 p-6 shadow-[8px_8px_0_rgba(190,24,93,0.14)]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-pink-950/70">
                          {module.focus} deck
                        </p>
                        <h4 className="mt-2 text-2xl font-black tracking-[-0.03em] text-black">
                          {module.project.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => copyText(copyId, buildPresentationText(module))}
                        className="border-2 border-black bg-black px-4 py-3 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:bg-pink-950"
                      >
                        {copiedId === copyId ? "Copied" : "Copy outline"}
                      </button>
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {outline.map((slide, index) => (
                        <div key={slide.title} className="border border-black/20 bg-pink-50/80 p-4">
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-pink-950/60">
                            Slide {index + 1}
                          </p>
                          <h5 className="mt-2 font-black text-black">{slide.title}</h5>
                          <p className="mt-2 text-sm leading-6 text-black/70">{slide.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <footer className="mt-12 border-t-2 border-black bg-black py-8 text-white">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <p className="font-semibold">Keep building your web of knowledge.</p>
        </div>
      </footer>
    </div>
  );
}

interface LearningWorkspaceProps {
  module: Module;
  lesson: Lesson;
  lessonIndex: number;
  mode: LearningMode;
  isCompleted: (itemId: string) => boolean;
  copiedId: string | null;
  onModeChange: (mode: LearningMode) => void;
  onToggleComplete: () => void;
  onCopy: (id: string, text: string) => void;
}

function LearningWorkspace({
  module,
  lesson,
  lessonIndex,
  mode,
  isCompleted,
  copiedId,
  onModeChange,
  onToggleComplete,
  onCopy,
}: LearningWorkspaceProps) {
  const lessonKey = getLessonKey(module.id, lesson.id);
  const lessonDone = isCompleted(lessonKey);
  const selectedVideo = getVideoForLesson(module, lessonIndex);
  const studySteps = buildStudySteps(module, lesson, lessonIndex);
  const practiceSteps = buildProjectPractice(module, lesson, lessonIndex);
  const slideOutline = buildSlideOutline(module, lesson);
  const copyId = `lesson-deck-${module.id}-${lesson.id}`;

  return (
    <article className="border-2 border-black bg-[#fffaf2]/90 p-5 shadow-[12px_12px_0_rgba(190,24,93,0.18)]">
      <div className="border-b-2 border-black pb-5">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-950/70">
          Active learning workspace
        </p>
        <h4 className="mt-2 text-3xl font-black tracking-[-0.05em] text-black">
          {lesson.title}
        </h4>
        <p className="mt-2 text-sm leading-6 text-black/65">{lesson.description}</p>
      </div>

      <div className="mt-5 grid grid-cols-4 border-2 border-black">
        {(Object.keys(modeLabels) as LearningMode[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onModeChange(item)}
            className={`px-2 py-3 text-xs font-black uppercase tracking-[0.12em] transition focus:outline-none focus:ring-4 focus:ring-pink-300 ${
              mode === item ? "bg-black text-white" : "bg-white text-black hover:bg-pink-100"
            }`}
          >
            {modeLabels[item]}
          </button>
        ))}
      </div>

      {mode === "read" && (
        <div className="mt-6 space-y-5">
          <div className="bg-pink-50 p-4">
            <h5 className="font-black text-black">Reading guide</h5>
            <p className="mt-2 text-sm leading-6 text-black/70">
              Read this topic as part of {module.title}. The goal is not memorization; the goal is to explain how {lesson.title.toLowerCase()} changes the way you design, debug, prove, or build software.
            </p>
          </div>

          <div className="grid gap-3">
            {lesson.topics.map((topic) => (
              <section key={topic} className="border-l-4 border-pink-700 bg-white/70 p-4">
                <h6 className="font-black text-black">{topic}</h6>
                <p className="mt-2 text-sm leading-6 text-black/70">
                  Read for the definition, one example, one mistake beginners make, and one way this topic appears in {module.project.title}. Save those four notes as your study artifact.
                </p>
              </section>
            ))}
          </div>

          <div>
            <h5 className="font-black text-black">Study sequence</h5>
            <div className="mt-3 space-y-2">
              {studySteps.map((step) => (
                <div key={step.label} className="flex gap-3 border-b border-black/10 pb-2 text-sm leading-6 text-black/70">
                  <span className="font-black text-pink-800">{step.label}</span>
                  <span>{step.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === "watch" && (
        <div className="mt-6 space-y-5">
          {selectedVideo ? (
            <div className="border-l-4 border-pink-700 bg-white/70 p-4">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">Matched video</p>
              <a
                href={youtubeSearchUrl(selectedVideo.searchQuery)}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-xl font-black text-black underline decoration-pink-600 decoration-2 underline-offset-4 hover:text-pink-700"
              >
                {selectedVideo.title}
              </a>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">
                {selectedVideo.channel}
              </p>
              <p className="mt-3 text-sm leading-6 text-black/70">{selectedVideo.why}</p>
            </div>
          ) : (
            <p className="text-sm text-black/60">No video is attached to this module yet.</p>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              "Before: write what you already know and one question you want answered.",
              "During: pause when the instructor solves an example and predict the next step.",
              "After: write a 5-line summary and add one idea to your project backlog.",
            ].map((task) => (
              <div key={task} className="bg-pink-50 p-4 text-sm leading-6 text-black/70">
                {task}
              </div>
            ))}
          </div>

          <div>
            <h5 className="font-black text-black">Topic-specific searches</h5>
            <div className="mt-3 flex flex-wrap gap-2">
              {lesson.topics.map((topic) => (
                <a
                  key={topic}
                  href={youtubeSearchUrl(`${topic} ${module.focus} computer science tutorial`)}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-black bg-white px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-black transition hover:bg-pink-100"
                >
                  Watch {topic}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === "practice" && (
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">Project connection</p>
            <h5 className="mt-2 text-xl font-black tracking-[-0.03em] text-black">{module.project.title}</h5>
            <p className="mt-2 text-sm leading-6 text-black/70">{module.project.description}</p>
          </div>

          <div className="grid gap-3">
            {practiceSteps.map((step, index) => (
              <div key={step} className="border-l-4 border-pink-700 bg-white/70 p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">Practice task {index + 1}</p>
                <p className="mt-2 text-sm leading-6 text-black/70">{step}</p>
              </div>
            ))}
          </div>

          <div className="bg-black p-4 text-white">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-200">What to submit</p>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Submit a short note with your code link, screenshot or output, one test case, and one sentence explaining how {lesson.title} improved the project.
            </p>
          </div>
        </div>
      )}

      {mode === "slides" && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-pink-950/70">Reusable presentation</p>
              <h5 className="mt-2 text-xl font-black tracking-[-0.03em] text-black">{lesson.title} slide outline</h5>
            </div>
            <button
              type="button"
              onClick={() => onCopy(copyId, buildPresentationText(module, lesson))}
              className="border-2 border-black bg-black px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-pink-950"
            >
              {copiedId === copyId ? "Copied" : "Copy slides"}
            </button>
          </div>

          <div className="grid gap-3">
            {slideOutline.map((slide, index) => (
              <div key={slide.title} className="border border-black/20 bg-pink-50 p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-pink-950/60">Slide {index + 1}</p>
                <h6 className="mt-2 font-black text-black">{slide.title}</h6>
                <p className="mt-2 text-sm leading-6 text-black/70">{slide.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t-2 border-black pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onToggleComplete}
          className={`flex-1 border-2 border-black px-4 py-3 text-sm font-black uppercase tracking-[0.16em] transition ${
            lessonDone ? "bg-black text-white" : "bg-white text-black hover:bg-pink-100"
          }`}
        >
          {lessonDone ? "Lesson complete" : "Mark lesson complete"}
        </button>
        <button
          type="button"
          onClick={() => onModeChange(mode === "read" ? "watch" : mode === "watch" ? "practice" : mode === "practice" ? "slides" : "read")}
          className="flex-1 border-2 border-black bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:bg-pink-100"
        >
          Next activity
        </button>
      </div>
    </article>
  );
}