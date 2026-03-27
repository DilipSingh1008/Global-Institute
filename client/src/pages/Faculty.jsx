import { Globe2, Linkedin, Sparkles } from "lucide-react";
import { motion as Motion } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { facultyMembers } from "../data/instituteData";

const expertiseAreas = [
  "Applied intelligence and responsible technology",
  "Leadership, strategy, and public policy",
  "Media, storytelling, and communication design",
  "Security, systems thinking, and institutional resilience",
];

const Faculty = () => {
  return (
    <div>
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="tag-chip">
              <Sparkles size={14} />
              Faculty community
            </div>
            <h1 className="hero-title mt-6 max-w-4xl">
              Faculty who bring academic credibility, professional insight, and
              real mentorship.
            </h1>
            <p className="lede max-w-2xl">
              Bluevera’s faculty profile is built around quality teaching,
              thoughtful challenge, and the ability to help students grow beyond
              the classroom.
            </p>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Expertise"
              title="Our faculty contribute across research, teaching, advising, and industry-linked learning."
              description="Students benefit from professors who understand both conceptual depth and practical application."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {expertiseAreas.map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]"
                >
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
            eyebrow="Faculty profiles"
            title="A premium profile view of the people guiding the Bluevera experience."
            description="Each faculty member combines subject expertise with a strong commitment to student growth and academic excellence."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {facultyMembers.map((member) => (
              <Motion.article
                key={member.name}
                className="surface-card overflow-hidden"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-[320px] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[color:var(--brand-700)]">
                    {member.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
                    {member.specialty}
                  </p>
                  <p className="mt-4 rounded-[20px] bg-[color:var(--surface-3)] p-4 text-sm italic leading-7 text-[color:var(--ink-base)]">
                    "{member.quote}"
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    {[Linkedin, Globe2].map((Icon, index) => (
                      <a
                        key={index}
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="icon-button"
                        aria-label={`${member.name} profile link`}
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </Motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid rounded-[36px] bg-[linear-gradient(145deg,#071b3a_0%,#0d2850_55%,#2459b5_135%)] p-8 text-white shadow-[0_30px_80px_rgba(5,23,52,0.24)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow !text-blue-200/85">Mentorship culture</p>
              <h2 className="section-title !text-white">
                Faculty are not just instructors here, they are active partners
                in student progress.
              </h2>
            </div>
            <div className="rounded-[28px] border border-white/12 bg-white/8 p-6">
              <p className="text-base leading-8 text-blue-100/80">
                Bluevera’s mentoring model prioritizes access, feedback, and
                long-term development. Faculty support students through
                classroom learning, project guidance, portfolio development, and
                career preparation.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Faculty;
