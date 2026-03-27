import { useEffect, useEffectEvent, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpenText,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Globe2,
  GraduationCap,
  Linkedin,
  MapPin,
  MessageCircle,
  Microscope,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import {
  academicTracks,
  campusFacilities,
  events,
  facultyMembers,
  featuredPrograms,
  instituteMeta,
  instituteStats,
  testimonials,
} from "../data/instituteData";

const aboutPillars = [
  {
    title: "Mission-led learning",
    description:
      "We design education around ambition, ethics, and real-world application so students grow as thinkers and builders.",
    icon: Award,
  },
  {
    title: "Global academic culture",
    description:
      "Courses combine international partnerships, live casework, and a deeply collaborative campus experience.",
    icon: Globe2,
  },
  {
    title: "Research with momentum",
    description:
      "Studios and labs move fast, helping students translate ideas into public work, prototypes, and publishable outcomes.",
    icon: Microscope,
  },
];

const contactOptions = [
  "Future Tech",
  "Business & Policy",
  "Design & Humanities",
  "Admissions Support",
];

const Home = () => {
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 420], [0, 56]);
  const visualRotate = useTransform(scrollY, [0, 420], [0, -3]);

  const [activeTrack, setActiveTrack] = useState(academicTracks[0].id);
  const [activeEvent, setActiveEvent] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFacility, setActiveFacility] = useState(campusFacilities[0].id);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    interest: contactOptions[0],
    message: "",
  });

  const rotateEvent = useEffectEvent(() => {
    setActiveEvent((current) => (current + 1) % events.length);
  });

  const rotateTestimonial = useEffectEvent(() => {
    setActiveTestimonial((current) => (current + 1) % testimonials.length);
  });

  useEffect(() => {
    const eventInterval = window.setInterval(() => rotateEvent(), 7800);
    const testimonialInterval = window.setInterval(
      () => rotateTestimonial(),
      6200,
    );

    return () => {
      window.clearInterval(eventInterval);
      window.clearInterval(testimonialInterval);
    };
  }, []);

  const activeTrackData =
    academicTracks.find((track) => track.id === activeTrack) ??
    academicTracks[0];
  const trackPrograms = featuredPrograms
    .filter((program) => program.category === activeTrackData.label)
    .slice(0, 2);
  const currentEvent = events[activeEvent];
  const currentTestimonial = testimonials[activeTestimonial];
  const currentFacility =
    campusFacilities.find((facility) => facility.id === activeFacility) ??
    campusFacilities[0];

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();

    if (
      !contactForm.name.trim() ||
      !contactForm.email.trim() ||
      !contactForm.message.trim()
    ) {
      toast.info(
        "Share your name, email, and message so our admissions team can reply properly.",
      );
      return;
    }

    toast.success(
      "Your inquiry is on its way to Bluevera admissions. Expect a reply within one working day.",
    );
    setContactForm({
      name: "",
      email: "",
      interest: contactOptions[0],
      message: "",
    });
  };

  return (
    <div>
      <section className="section-shell !pt-8 sm:!pt-10">
        <div className="section-grid grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <Motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="tag-chip">
              <Sparkles size={14} />
              Admissions open for 2026 cohorts
            </div>
            <h1 className="hero-title mt-3 max-w-3xl text-sm sm:text-base md:text-lg leading-tight">
              Premium education for students who want{" "}
              <span className="text-[color:var(--brand-700)]">
                global impact
              </span>
              , not ordinary outcomes.
            </h1>
            <p className="lede max-w-2xl">
              Bluevera Global Institute blends advanced academics, industry
              studios, international exposure, and high-touch mentorship into a
              campus experience that feels ambitious, modern, and unmistakably
              world-class.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/admissions" className="primary-button">
                Start your application
                <ArrowRight size={16} />
              </Link>
              <Link to="/programs" className="secondary-button">
                Explore programs
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Scholarship desk",
                  copy: "Merit and leadership awards for high-potential applicants.",
                  icon: ShieldCheck,
                },
                {
                  title: "Global faculty",
                  copy: "Mentors from research, design, policy, and enterprise leadership.",
                  icon: UsersRound,
                },
                {
                  title: "Studio learning",
                  copy: "Real briefs, live critiques, and immersive campus experiences.",
                  icon: BookOpenText,
                },
              ].map((item) => (
                <div key={item.title} className="surface-card p-5">
                  <div className="mb-4 inline-flex rounded-2xl bg-[color:var(--brand-50)] p-3 text-[color:var(--brand-700)]">
                    <item.icon size={18} />
                  </div>
                  <h2 className="font-heading text-lg font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </Motion.div>

          <Motion.div
            className="relative lg:pl-8"
            style={{ y: visualY, rotate: visualRotate }}
          >
            <div className="surface-card grid-pattern relative overflow-hidden p-4 sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(126,177,255,0.28),transparent_32%)]" />
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=80"
                alt="Bluevera campus exterior"
                className="h-[390px] w-full rounded-[28px] object-cover sm:h-[500px] lg:h-[560px]"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              <div className="absolute inset-x-7 bottom-7">
                <div className="glass-panel p-5 sm:p-6">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="eyebrow !mb-2">Campus preview</p>
                      <h2 className="font-heading text-2xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                        A future-facing campus built around focus, flow, and
                        collaboration.
                      </h2>
                    </div>
                    <div className="rounded-2xl bg-[color:var(--brand-950)] px-4 py-3 text-sm text-white">
                      Next open house: 19 April
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-card absolute -left-4 top-12 hidden max-w-[220px] rounded-[26px] border border-white/55 bg-white/92 p-4 shadow-[0_20px_55px_rgba(6,23,54,0.14)] sm:block">
              <p className="eyebrow !mb-2">Learning format</p>
              <p className="font-heading text-lg font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                Small cohorts, bold outcomes.
              </p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                18:1 mentoring with research studios and venture-backed
                projects.
              </p>
            </div>

            <div className="floating-card delay-2 absolute -bottom-4 right-4 hidden rounded-[26px] bg-[linear-gradient(135deg,#0a2348,#295fb8)] p-5 text-white shadow-[0_24px_55px_rgba(11,35,72,0.28)] sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white/12 p-3">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Career acceleration</p>
                  <p className="text-xs text-blue-100/80">
                    94% graduate placement rate
                  </p>
                </div>
              </div>
            </div>
          </Motion.div>
        </div>
      </section>

      <AnimatedSection className="section-shell !pt-2">
        <div className="section-grid grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {instituteStats.map((stat) => (
            <div key={stat.label} className="surface-card p-6">
              <p className="metric-value">{stat.value}</p>
              <h2 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                {stat.label}
              </h2>
              <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" id="about">
        <div className="section-grid grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About Bluevera"
              title="Designed like a top-tier institute, run with the intimacy of a mentorship studio."
              description="Bluevera is built for learners who want academic depth, global relevance, and a premium experience that treats each student as future faculty, founder, policymaker, or creator."
            />

            <div className="mt-8 grid gap-4">
              {aboutPillars.map((pillar) => (
                <div key={pillar.title} className="surface-card flex gap-4 p-5">
                  <div className="mt-1 rounded-2xl bg-[color:var(--brand-50)] p-3 text-[color:var(--brand-700)]">
                    <pillar.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card row-span-2 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="Students in collaborative session"
                className="h-full min-h-[240px] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="surface-card p-6">
              <p className="eyebrow !mb-2">History</p>
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                Built for the next era of institutes.
              </h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
                Founded with a belief that academic rigor and exceptional design
                can coexist, Bluevera rethinks the campus journey from the
                ground up.
              </p>
            </div>
            <div className="surface-card p-6">
              <p className="eyebrow !mb-2">Philosophy</p>
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                Clarity, curiosity, and consequence.
              </h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
                Every class asks students not only what they can build, but why
                it matters, who it serves, and how it scales responsibly.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" id="academics">
        <div className="section-grid">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Academics"
              title="Program pathways with strong hierarchy, real differentiation, and a premium learning rhythm."
              description="Choose a track to explore how Bluevera blends coursework, studio culture, industry immersion, and career outcomes."
            />
            <Link to="/programs" className="ghost-button w-fit">
              See the full program portfolio
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {academicTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrack(track.id)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeTrack === track.id
                    ? "bg-[color:var(--brand-950)] text-white shadow-[0_18px_40px_rgba(6,23,54,0.18)]"
                    : "border border-[color:var(--border-soft)] bg-white/78 text-[color:var(--ink-base)] hover:border-[rgba(33,79,155,0.18)] hover:bg-white"
                }`}
              >
                {track.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <Motion.div
              key={activeTrackData.id}
              className="mt-8 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28 }}
            >
              <div className="surface-card p-6 sm:p-8">
                <p className="eyebrow !mb-2">{activeTrackData.eyebrow}</p>
                <h3 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                  {activeTrackData.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[color:var(--ink-soft)]">
                  {activeTrackData.description}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {activeTrackData.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[24px] bg-[color:var(--surface-3)] p-4"
                    >
                      <p className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm text-[color:var(--ink-soft)]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                {trackPrograms.map((program) => (
                  <div
                    key={program.id}
                    className="surface-card overflow-hidden"
                  >
                    <div className="grid gap-0 md:grid-cols-[0.48fr_0.52fr]">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="h-full min-h-[260px] w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2">
                          <span className="tag-chip">{program.level}</span>
                          <span className="tag-chip">{program.format}</span>
                        </div>
                        <h3 className="mt-5 font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                          {program.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
                          {program.description}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <Link to="/programs" className="primary-button">
                            Explore curriculum
                            <ArrowRight size={16} />
                          </Link>
                          <Link to="/admissions" className="secondary-button">
                            Apply to this pathway
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Motion.div>
          </AnimatePresence>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" id="faculty">
        <div className="section-grid">
          <SectionHeading
            eyebrow="Faculty"
            title="Faculty who mentor with depth, challenge with care, and model real-world excellence."
            description="Our academic leaders combine research credibility, industry perspective, and a talent for helping students move from potential to momentum."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {facultyMembers.map((member) => (
              <Motion.article
                key={member.name}
                className="surface-card overflow-hidden"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-[320px] w-full object-cover transition duration-500 hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/60 to-transparent" />
                </div>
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
                        aria-label={`${member.name} social profile`}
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
        <div
          className="section-grid grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"
          id="events"
        >
          <div>
            <SectionHeading
              eyebrow="News & Events"
              title="Interactive previews of the moments that define campus life."
              description="From summits and scholarship days to open studios and visiting lectures, Bluevera keeps future students close to the energy of the institute."
            />

            <AnimatePresence mode="wait">
              <Motion.article
                key={currentEvent.title}
                className="surface-card mt-8 overflow-hidden"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.26 }}
              >
                <img
                  src={currentEvent.image}
                  alt={currentEvent.title}
                  className="h-[320px] w-full object-cover sm:h-[380px]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap gap-3">
                    <span className="tag-chip">
                      <CalendarDays size={14} />
                      {currentEvent.date}
                    </span>
                    <span className="tag-chip">{currentEvent.type}</span>
                    <span className="tag-chip">
                      <MapPin size={14} />
                      {currentEvent.location}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                    {currentEvent.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-[color:var(--ink-soft)]">
                    {currentEvent.description}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {currentEvent.agenda.map((item) => (
                      <div
                        key={item}
                        className="rounded-[22px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Motion.article>
            </AnimatePresence>
          </div>

          <div className="surface-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow !mb-2">Event navigator</p>
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                  Browse upcoming highlights
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Previous event"
                  onClick={() =>
                    setActiveEvent(
                      (current) =>
                        (current - 1 + events.length) % events.length,
                    )
                  }
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Next event"
                  onClick={() =>
                    setActiveEvent((current) => (current + 1) % events.length)
                  }
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {events.map((eventItem, index) => (
                <button
                  key={eventItem.title}
                  type="button"
                  onClick={() => setActiveEvent(index)}
                  className={`rounded-[24px] border p-4 text-left transition ${
                    activeEvent === index
                      ? "border-transparent bg-[linear-gradient(135deg,#0a2348,#295fb8)] text-white shadow-[0_18px_45px_rgba(11,35,72,0.24)]"
                      : "border-[color:var(--border-soft)] bg-white/80 text-[color:var(--ink-base)] hover:bg-[color:var(--surface-3)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.24em] ${activeEvent === index ? "text-blue-100/80" : "text-[color:var(--ink-soft)]"}`}
                      >
                        {eventItem.date}
                      </p>
                      <h4 className="mt-2 font-heading text-xl font-semibold tracking-[-0.03em]">
                        {eventItem.title}
                      </h4>
                    </div>
                    <ArrowRight
                      size={18}
                      className={
                        activeEvent === index
                          ? "text-white"
                          : "text-[color:var(--brand-700)]"
                      }
                    />
                  </div>
                  <p
                    className={`mt-3 text-sm leading-7 ${activeEvent === index ? "text-blue-50/85" : "text-[color:var(--ink-soft)]"}`}
                  >
                    {eventItem.type} - {eventItem.location}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" id="campus">
        <div className="section-grid grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Facilities"
              title="A campus infrastructure story told through spaces people remember."
              description="Select a facility to preview the environments that support deep study, bold experimentation, and an elevated student lifestyle."
            />

            <AnimatePresence mode="wait">
              <Motion.div
                key={currentFacility.id}
                className="surface-card mt-8 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.26 }}
              >
                <img
                  src={currentFacility.image}
                  alt={currentFacility.title}
                  className="h-[360px] w-full object-cover sm:h-[430px]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap gap-3">
                    <span className="tag-chip">{currentFacility.type}</span>
                    <span className="tag-chip">{instituteMeta.location}</span>
                  </div>
                  <h3 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                    {currentFacility.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-[color:var(--ink-soft)]">
                    {currentFacility.summary}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {currentFacility.features.map((item) => (
                      <div
                        key={item}
                        className="rounded-[22px] bg-[color:var(--surface-3)] p-4 text-sm leading-7 text-[color:var(--ink-base)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>

          <div className="grid gap-4">
            {campusFacilities.map((facility) => (
              <button
                key={facility.id}
                type="button"
                onClick={() => setActiveFacility(facility.id)}
                className={`surface-card flex items-center gap-4 p-4 text-left ${
                  activeFacility === facility.id
                    ? "ring-2 ring-[rgba(75,132,238,0.24)]"
                    : ""
                }`}
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="h-24 w-24 rounded-[22px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-700)]">
                    {facility.type}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                    {facility.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid overflow-hidden rounded-[36px] bg-[linear-gradient(145deg,#071b3a_0%,#0d2850_55%,#2459b5_135%)] p-6 text-white shadow-[0_30px_80px_rgba(5,23,52,0.24)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <p className="eyebrow !text-blue-200/85">Testimonials</p>
              <h2 className="section-title !text-white">
                Success stories that feel personal, not generic.
              </h2>
              <p className="section-copy !text-blue-100/75">
                Students and alumni describe Bluevera as demanding, expansive,
                and deeply supportive. The result is confidence that lasts far
                beyond graduation.
              </p>
            </div>

            <div className="rounded-[32px] border border-white/12 bg-white/8 p-6 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={currentTestimonial.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.26 }}
                >
                  <div className="flex flex-wrap gap-3">
                    <span className="tag-chip !border-white/12 !bg-white/10 !text-white">
                      {currentTestimonial.program}
                    </span>
                    <span className="tag-chip !border-white/12 !bg-white/10 !text-white">
                      {currentTestimonial.role}
                    </span>
                  </div>
                  <p className="mt-6 font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] text-white">
                    "{currentTestimonial.quote}"
                  </p>
                  <p className="mt-5 text-sm leading-7 text-blue-100/78">
                    {currentTestimonial.result}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-white">
                        {currentTestimonial.name}
                      </p>
                      <p className="text-sm text-blue-100/70">
                        {currentTestimonial.role}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {testimonials.map((item, index) => (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setActiveTestimonial(index)}
                          className={`h-2.5 rounded-full transition ${
                            activeTestimonial === index
                              ? "w-10 bg-white"
                              : "w-2.5 bg-white/35"
                          }`}
                          aria-label={`Show testimonial from ${item.name}`}
                        />
                      ))}
                    </div>
                  </div>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" id="contact">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="A modern contact experience with clear actions, fast trust signals, and real support."
              description="Reach our admissions team, plan a visit, or request guidance on programs, scholarships, housing, and application strategy."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: "Campus location",
                  value: instituteMeta.location,
                  icon: MapPin,
                },
                {
                  label: "Response time",
                  value: "Within 1 working day",
                  icon: Clock3,
                },
                {
                  label: "Admissions line",
                  value: instituteMeta.phone,
                  icon: MessageCircle,
                },
                {
                  label: "Primary inbox",
                  value: instituteMeta.email,
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div key={item.label} className="surface-card p-5">
                  <div className="mb-4 inline-flex rounded-2xl bg-[color:var(--brand-50)] p-3 text-[color:var(--brand-700)]">
                    <item.icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-[color:var(--ink-soft)]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-semibold text-[color:var(--ink-strong)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="surface-card mt-6 overflow-hidden p-3">
              <div className="overflow-hidden rounded-[24px]">
                <iframe
                  title="Bluevera campus map"
                  src="https://maps.google.com/maps?q=Bengaluru%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                toast.success(
                  "A Bluevera advisor will contact you shortly to arrange your campus consultation.",
                )
              }
              className="mt-6 flex w-full items-center justify-between rounded-[28px] bg-[linear-gradient(135deg,#0a2348,#295fb8)] px-6 py-5 text-left text-white shadow-[0_22px_50px_rgba(11,35,72,0.24)] transition hover:-translate-y-1 sm:w-fit sm:min-w-[320px]"
            >
              <div>
                <p className="text-sm font-semibold text-blue-100">
                  Optional live chat
                </p>
                <p className="mt-1 font-heading text-xl font-semibold">
                  Talk to an admissions advisor
                </p>
              </div>
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow !mb-2">Inquiry form</p>
                <h3 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                  Let's guide your next step.
                </h3>
              </div>
              <div className="hidden rounded-[20px] bg-[color:var(--surface-3)] p-3 text-[color:var(--brand-700)] sm:block">
                <Sparkles size={18} />
              </div>
            </div>

            <form className="grid gap-4" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]"
                    htmlFor="contact-name"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    className="input-field"
                    placeholder="Aarav Sharma"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]"
                    htmlFor="contact-email"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    className="input-field"
                    placeholder="aarav@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]"
                  htmlFor="contact-interest"
                >
                  Area of interest
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  value={contactForm.interest}
                  onChange={handleContactChange}
                  className="select-field"
                >
                  {contactOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  className="textarea-field"
                  placeholder="Tell us about the program, scholarship, or campus experience you'd like help with."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-7 text-[color:var(--ink-soft)]">
                  Keyboard-friendly, accessible, and designed for quick action
                  without friction.
                </p>
                <button
                  type="submit"
                  className="primary-button w-full sm:w-auto"
                >
                  Send inquiry
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Home;
