import { ArrowRight, BookOpenText, Building2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { academicTracks } from "../data/instituteData";

const departments = [
  {
    title: "School of Future Technology",
    description:
      "Engineering, intelligent systems, robotics, and cyber resilience built around practical problem-solving.",
  },
  {
    title: "School of Business & Policy",
    description:
      "Strategy, governance, finance, and leadership preparation for complex modern organizations.",
  },
  {
    title: "School of Design & Humanities",
    description:
      "Creative communication, media, storytelling, and cultural inquiry with interdisciplinary studio practice.",
  },
];

const curriculumHighlights = [
  "Studio-based modules with live critique and faculty coaching",
  "Applied capstones tied to industry and research outcomes",
  "Interdisciplinary electives across technology, business, and design",
  "Portfolio, communication, and career-readiness development built into the curriculum",
];

const Academics = () => {
  return (
    <div>
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="tag-chip">
              <Sparkles size={14} />
              Academic excellence
            </div>
            <h1 className="hero-title mt-6 max-w-4xl">
              A structured academic environment with depth, flexibility, and strong real-world relevance.
            </h1>
            <p className="lede max-w-2xl">
              Bluevera’s academic design combines strong fundamentals with project-led learning, helping students build confidence across theory, execution, and communication.
            </p>
          </div>

          <div className="surface-card overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
              alt="Students in an academic session"
              className="h-[320px] w-full object-cover sm:h-[420px]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="grid gap-4 p-6 sm:grid-cols-2">
              {curriculumHighlights.slice(0, 4).map((item) => (
                <div key={item} className="rounded-[24px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid">
          <SectionHeading
            eyebrow="Departments"
            title="Three academic schools, each with a distinct identity and a shared standard of quality."
            description="Departments are designed to support depth in a discipline while still allowing students to think across boundaries."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {departments.map((department) => (
              <div key={department.title} className="surface-card p-6">
                <div className="mb-4 inline-flex rounded-2xl bg-[color:var(--brand-50)] p-3 text-[color:var(--brand-700)]">
                  <Building2 size={18} />
                </div>
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                  {department.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">{department.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid">
          <SectionHeading
            eyebrow="Course overview"
            title="Academic tracks shaped around curiosity, rigor, and career-ready skill building."
            description="Each track is supported by studios, faculty guidance, and pathways into deeper specialization."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {academicTracks.map((track) => (
              <div key={track.id} className="surface-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-700)]">{track.eyebrow}</p>
                <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                  {track.label}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">{track.description}</p>
                <div className="mt-5 grid gap-3">
                  {track.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-[20px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <SectionHeading
            eyebrow="Curriculum highlights"
            title="A curriculum model built for clarity, progression, and meaningful outcomes."
            description="Students move through a carefully balanced mix of coursework, studios, electives, and high-impact projects."
          />

          <div className="surface-card p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {curriculumHighlights.map((item) => (
                <div key={item} className="rounded-[22px] border border-[color:var(--border-soft)] bg-white/80 p-4">
                  <div className="mb-3 inline-flex rounded-2xl bg-[color:var(--brand-50)] p-3 text-[color:var(--brand-700)]">
                    <BookOpenText size={18} />
                  </div>
                  <p className="text-sm leading-7 text-[color:var(--ink-base)]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/programs" className="primary-button">
                Explore programs
                <ArrowRight size={16} />
              </Link>
              <Link to="/admissions" className="secondary-button">
                View admissions
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Academics;
