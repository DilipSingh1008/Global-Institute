import { Award, Compass, Globe2, Lightbulb, Sparkles } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import {
  campusFacilities,
  instituteMeta,
  instituteStats,
} from "../data/instituteData";

const values = [
  {
    title: "Purposeful ambition",
    description:
      "We encourage high achievement with reflection, responsibility, and a strong sense of contribution.",
    icon: Compass,
  },
  {
    title: "Global fluency",
    description:
      "Students learn to communicate across disciplines, cultures, and industries with confidence.",
    icon: Globe2,
  },
  {
    title: "Innovation with depth",
    description:
      "We move beyond trends and help students build durable thinking, not just fast outputs.",
    icon: Lightbulb,
  },
];

const milestones = [
  {
    year: "2010",
    title: "Bluevera founded",
    copy: "Bluevera began as a future-focused institute built around mentorship, design excellence, and applied learning.",
  },
  {
    year: "2016",
    title: "Research and studio expansion",
    copy: "New laboratories, global partnerships, and interdisciplinary studios transformed the campus experience.",
  },
  {
    year: "2023",
    title: "Global institute recognition",
    copy: "Bluevera became known for combining strong academic outcomes with a premium, student-centered learning culture.",
  },
];

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="flex flex-col items-start">
            <div className="tag-chip bg-[color:var(--brand-50)] text-[color:var(--brand-700)] px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={14} />
              About {instituteMeta.shortName}
            </div>
            {/* Adjusted: text-3xl to text-5xl responsive range */}
            <h1 className="hero-title mt-6 max-w-4xl text-[2.5rem] leading-[1.1] font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)] lg:text-5xl">
              An institute designed around trust, clarity, and a world-class
              academic experience.
            </h1>
            <p className="lede mt-6 max-w-xl text-base leading-relaxed text-[color:var(--ink-soft)] lg:text-lg">
              {instituteMeta.name} brings together rigorous academics,
              mentorship-led teaching, premium campus environments, and a
              distinctly modern approach to student growth.
            </p>
          </div>

          <div className="surface-card overflow-hidden rounded-[32px] shadow-sm border border-[color:var(--surface-3)]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Students collaborating at Bluevera"
              className="h-[300px] w-full object-cover sm:h-[400px]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="grid gap-4 p-5 sm:grid-cols-2 lg:p-6">
              {instituteStats.slice(0, 4).map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[20px] bg-[color:var(--surface-2)] p-5 transition-all hover:bg-[color:var(--surface-3)]"
                >
                  {/* Reduced from text-3xl to text-2xl for better balance */}
                  <p className="font-heading text-2xl font-bold tracking-tight text-[color:var(--ink-strong)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[color:var(--brand-700)]">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[color:var(--ink-soft)] opacity-80">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Mission Section */}
      <AnimatedSection className="section-shell !pt-12 lg:!pt-20">
        <div className="section-grid grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Our mission"
            // Title size controlled via SectionHeading component props if possible,
            // otherwise ensure SectionHeading uses responsive text sizes
            title="We help ambitious learners grow into capable professionals."
            description="Bluevera believes educational quality is felt in the details: the way a class is structured and the way students are challenged."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="surface-card p-6 rounded-[24px] border border-[color:var(--surface-2)] hover:shadow-md transition-shadow"
              >
                <div className="mb-5 inline-flex rounded-xl bg-[color:var(--brand-50)] p-2.5 text-[color:var(--brand-700)]">
                  <value.icon size={20} />
                </div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-[color:var(--ink-strong)]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[color:var(--ink-soft)]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* History Section */}
      <AnimatedSection className="section-shell !pt-12 lg:!pt-20">
        <div className="section-grid">
          <SectionHeading
            eyebrow="History"
            title="A growth story shaped by quality."
            description="Bluevera has expanded steadily, but always with the same intention: offer an educational environment that feels premium."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {milestones.map((item) => (
              <div
                key={item.year}
                className="surface-card p-7 rounded-[24px] bg-[color:var(--surface-1)] border border-[color:var(--surface-2)]"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[color:var(--brand-50)] text-[10px] font-bold uppercase tracking-[0.15em] text-[color:var(--brand-700)]">
                  {item.year}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-[color:var(--ink-strong)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink-soft)]">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Campus Section */}
      <AnimatedSection className="section-shell !py-12 lg:!py-24">
        <div className="section-grid grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div className="grid gap-5 sm:grid-cols-2 order-2 lg:order-1">
            {campusFacilities.slice(0, 4).map((facility) => (
              <div
                key={facility.id}
                className="surface-card overflow-hidden rounded-[24px] group"
              >
                <div className="overflow-hidden h-[180px]">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--brand-700)]">
                    {facility.type}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[color:var(--ink-strong)]">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[color:var(--ink-soft)]">
                    {facility.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="surface-card p-8 sm:p-10 rounded-[32px] bg-[color:var(--surface-1)] order-1 lg:order-2">
            <p className="eyebrow text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-700)]">
              Campus philosophy
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.2] tracking-tight text-[color:var(--ink-strong)] lg:text-4xl">
              Support deep work and confident belonging.
            </h2>
            <p className="mt-6 text-sm leading-7 text-[color:var(--ink-soft)] lg:text-base">
              From academic spaces to student services, Bluevera is built to
              reduce friction. Every touchpoint is designed to feel calm,
              polished, and purpose-driven.
            </p>
            <div className="mt-8 rounded-[20px] bg-[color:var(--surface-3)] p-6 flex gap-4 items-start border border-white/50">
              <div className="shrink-0 rounded-xl bg-white p-2.5 text-[color:var(--brand-700)] shadow-sm">
                <Award size={20} />
              </div>
              <p className="text-sm leading-6 text-[color:var(--ink-base)] font-medium">
                Our philosophy blends discipline and creativity, giving students
                the structure to achieve more.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default About;
