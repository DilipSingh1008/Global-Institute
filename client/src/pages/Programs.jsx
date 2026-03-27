import { startTransition, useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Filter,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AnimatedSection from "../components/AnimatedSection";
import Modal from "../components/Modal";
import SectionHeading from "../components/SectionHeading";
import { featuredPrograms } from "../data/instituteData";

const learningModes = [
  {
    id: "studios",
    label: "Studio learning",
    title: "Build through live critique, coached delivery, and intensive projects.",
    copy:
      "Every Bluevera program mixes lectures with practice-heavy studio blocks where students present work, get feedback, and refine decisions fast.",
    points: ["Weekly critique circles", "Faculty coaching pods", "Industry-backed capstones"],
  },
  {
    id: "global",
    label: "Global exposure",
    title: "Learn in an ecosystem that feels connected beyond campus walls.",
    copy:
      "Global forums, visiting mentors, remote collaborations, and travel-based modules help students test their thinking against wider contexts.",
    points: ["International immersion tracks", "Cross-border team projects", "Visiting scholar masterclasses"],
  },
  {
    id: "career",
    label: "Career momentum",
    title: "Programs engineered for employability, leadership, and long-term growth.",
    copy:
      "Dedicated career design support, alumni introductions, founder networks, and internship ecosystems keep outcomes practical and ambitious.",
    points: ["Placement coaching", "Venture mentorship", "Portfolio and interview labs"],
  },
];

const Programs = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [activeMode, setActiveMode] = useState(learningModes[0].id);

  const deferredQuery = useDeferredValue(query);
  const categories = ["All", ...new Set(featuredPrograms.map((program) => program.category))];
  const levels = ["All", ...new Set(featuredPrograms.map((program) => program.level))];

  const filteredPrograms = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    return featuredPrograms.filter((program) => {
      const matchesCategory = activeCategory === "All" || program.category === activeCategory;
      const matchesLevel = activeLevel === "All" || program.level === activeLevel;
      const haystack = `${program.title} ${program.description} ${program.category} ${program.lead} ${program.outcomes.join(" ")}`.toLowerCase();
      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);

      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [activeCategory, activeLevel, deferredQuery]);

  const spotlightProgram = filteredPrograms[0] ?? featuredPrograms[0];
  const activeLearningMode = learningModes.find((mode) => mode.id === activeMode) ?? learningModes[0];

  const handleAdvisorClick = () => {
    toast.success("An academic advisor will reach out shortly with a personalized program shortlist.");
  };

  return (
    <div>
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-end">
          <div>
            <div className="tag-chip">
              <Sparkles size={14} />
              Premium academic catalog
            </div>
            <h1 className="hero-title mt-6 max-w-4xl">
              Explore a program portfolio that feels curated, current, and globally relevant.
            </h1>
            <p className="lede max-w-2xl">
              Bluevera's programs are designed as premium pathways into future-focused industries, research communities, and leadership opportunities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/admissions" className="primary-button">
                Apply to Bluevera
                <ArrowRight size={16} />
              </Link>
              <button type="button" className="secondary-button" onClick={handleAdvisorClick}>
                Talk to an advisor
              </button>
            </div>
          </div>

          <div className="surface-card grid gap-4 p-6 sm:grid-cols-3">
            {[
              { label: "Programs", value: `${featuredPrograms.length}+`, icon: Filter },
              { label: "Learning formats", value: "3", icon: UsersRound },
              { label: "Career tracks", value: "Global", icon: BriefcaseBusiness },
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] bg-[color:var(--surface-3)] p-5">
                <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-[color:var(--brand-700)] shadow-[0_12px_25px_rgba(6,23,54,0.08)]">
                  <item.icon size={18} />
                </div>
                <p className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">{item.value}</p>
                <p className="mt-2 text-sm text-[color:var(--ink-soft)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid surface-card p-5 sm:p-6">
          <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr_0.8fr]">
            <div className="rounded-[24px] border border-[color:var(--border-soft)] bg-white/80 px-4 py-3">
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[color:var(--ink-base)]" htmlFor="program-search">
                <Search size={16} />
                Search programs
              </label>
              <input
                id="program-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="input-field"
                placeholder="Search by title, faculty, category, or outcome"
              />
            </div>

            <div className="rounded-[24px] border border-[color:var(--border-soft)] bg-white/80 px-4 py-3">
              <p className="mb-3 text-sm font-semibold text-[color:var(--ink-base)]">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => startTransition(() => setActiveCategory(category))}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      activeCategory === category
                        ? "bg-[color:var(--brand-950)] text-white"
                        : "bg-[color:var(--surface-3)] text-[color:var(--ink-base)] hover:bg-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-[color:var(--border-soft)] bg-white/80 px-4 py-3">
              <p className="mb-3 text-sm font-semibold text-[color:var(--ink-base)]">Level</p>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => startTransition(() => setActiveLevel(level))}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      activeLevel === level
                        ? "bg-[color:var(--brand-950)] text-white"
                        : "bg-[color:var(--surface-3)] text-[color:var(--ink-base)] hover:bg-white"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid surface-card overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <img
              src={spotlightProgram.image}
              alt={spotlightProgram.title}
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="tag-chip">{spotlightProgram.category}</span>
                <span className="tag-chip">{spotlightProgram.level}</span>
                <span className="tag-chip">{spotlightProgram.format}</span>
              </div>
              <h2 className="mt-5 font-heading text-4xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                {spotlightProgram.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-[color:var(--ink-soft)]">{spotlightProgram.tagline}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Duration</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{spotlightProgram.duration}</p>
                </div>
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Next intake</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{spotlightProgram.intake}</p>
                </div>
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Program lead</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{spotlightProgram.lead}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {spotlightProgram.outcomes.map((outcome) => (
                  <span key={outcome} className="tag-chip">
                    {outcome}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" className="primary-button" onClick={() => setSelectedProgram(spotlightProgram)}>
                  Preview curriculum
                  <ArrowRight size={16} />
                </button>
                <Link to="/admissions" className="secondary-button">
                  Start application
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Program catalog"
              title={`${filteredPrograms.length} programs matched your filters.`}
              description="Browse the catalog, preview individual programs, and shortlist the paths that feel aligned with your goals."
            />
            <button type="button" className="ghost-button w-fit" onClick={handleAdvisorClick}>
              Build my shortlist
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredPrograms.map((program) => (
              <Motion.article
                key={program.id}
                className="surface-card overflow-hidden"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-[240px] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="tag-chip">{program.category}</span>
                    <span className="tag-chip">{program.level}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">{program.description}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[20px] bg-[color:var(--surface-3)] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Duration</p>
                      <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{program.duration}</p>
                    </div>
                    <div className="rounded-[20px] bg-[color:var(--surface-3)] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Lead</p>
                      <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{program.lead}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {program.outcomes.slice(0, 2).map((outcome) => (
                      <span key={outcome} className="tag-chip">
                        {outcome}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-3">
                    <button type="button" className="primary-button w-full" onClick={() => setSelectedProgram(program)}>
                      Quick preview
                    </button>
                    <Link to="/admissions" className="secondary-button w-full">
                      Apply to this program
                    </Link>
                  </div>
                </div>
              </Motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Learning experience"
            title="A premium academic experience built around interaction, clarity, and momentum."
            description="Switch between Bluevera's core learning pillars to understand how the experience moves from classroom to career."
          />

          <div className="surface-card p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {learningModes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(mode.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeMode === mode.id
                      ? "bg-[color:var(--brand-950)] text-white"
                      : "bg-[color:var(--surface-3)] text-[color:var(--ink-base)]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={activeLearningMode.id}
                className="mt-6"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.24 }}
              >
                <h3 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                  {activeLearningMode.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[color:var(--ink-soft)]">{activeLearningMode.copy}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {activeLearningMode.points.map((point) => (
                    <div key={point} className="rounded-[22px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]">
                      {point}
                    </div>
                  ))}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid rounded-[36px] bg-[linear-gradient(145deg,#071b3a_0%,#0d2850_55%,#2459b5_135%)] p-8 text-white shadow-[0_30px_80px_rgba(5,23,52,0.24)] sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow !text-blue-200/85">Ready to choose?</p>
              <h2 className="section-title !text-white">Let's turn interest into a clear program decision.</h2>
              <p className="section-copy !text-blue-100/75">
                Speak with an advisor, compare shortlisted programs, and move straight into the admissions journey when you are ready.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="secondary-button" onClick={handleAdvisorClick}>
                Request program guidance
              </button>
              <Link to="/admissions" className="primary-button !bg-white !text-[color:var(--brand-950)]">
                Start application
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <Modal
        open={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        title={selectedProgram?.title}
        subtitle={selectedProgram?.tagline}
      >
        {selectedProgram ? (
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <img
              src={selectedProgram.image}
              alt={selectedProgram.title}
              className="h-[280px] w-full rounded-[28px] object-cover"
              loading="eager"
              decoding="async"
            />
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="tag-chip">{selectedProgram.category}</span>
                <span className="tag-chip">{selectedProgram.level}</span>
                <span className="tag-chip">{selectedProgram.format}</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Duration</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{selectedProgram.duration}</p>
                </div>
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Intake</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{selectedProgram.intake}</p>
                </div>
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Program lead</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{selectedProgram.lead}</p>
                </div>
                <div className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Credits</p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{selectedProgram.credits}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {selectedProgram.outcomes.map((outcome) => (
                  <div key={outcome} className="rounded-[20px] border border-[color:var(--border-soft)] bg-white/80 p-4 text-sm leading-7 text-[color:var(--ink-base)]">
                    {outcome}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/admissions" className="primary-button">
                  Apply for this program
                  <ArrowRight size={16} />
                </Link>
                <button type="button" className="secondary-button" onClick={handleAdvisorClick}>
                  Speak with an advisor
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
};

export default Programs;

