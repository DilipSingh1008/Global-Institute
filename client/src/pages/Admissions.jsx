import { startTransition, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AnimatedSection from "../components/AnimatedSection";
import Modal from "../components/Modal";
import SectionHeading from "../components/SectionHeading";
import {
  admissionsFaqs,
  admissionsSteps,
  featuredPrograms,
  instituteMeta,
} from "../data/instituteData";

const levelOptions = [...new Set(featuredPrograms.map((program) => program.level))];

const applicationSections = [
  {
    id: "profile",
    title: "Personal profile",
    copy: "Tell us how to reach you and how you prefer to be addressed.",
    fields: [
      { name: "firstName", label: "First name", type: "text", placeholder: "Aarav", required: true },
      { name: "lastName", label: "Last name", type: "text", placeholder: "Sharma", required: true },
      { name: "email", label: "Email address", type: "email", placeholder: "aarav@example.com", required: true },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "+91 98765 43210", required: true },
    ],
  },
  {
    id: "academic",
    title: "Academic fit",
    copy: "Choose your intended program and tell us where you are in your journey.",
    fields: [
      {
        name: "program",
        label: "Program of interest",
        type: "select",
        options: featuredPrograms.map((program) => program.title),
        required: true,
      },
      {
        name: "level",
        label: "Study level",
        type: "select",
        options: levelOptions,
        required: true,
      },
      { name: "qualification", label: "Latest qualification", type: "text", placeholder: "Class 12, B.Tech, BBA...", required: true },
      { name: "intake", label: "Preferred intake", type: "text", placeholder: "August 2026", required: true },
    ],
  },
  {
    id: "motivation",
    title: "Motivation & support",
    copy: "Help us understand your goals and the support you may need.",
    fields: [
      { name: "city", label: "Current city", type: "text", placeholder: "Bengaluru", required: true },
      {
        name: "scholarship",
        label: "Scholarship interest",
        type: "select",
        options: ["Yes, I would like to apply", "Maybe, I need guidance", "No, not at the moment"],
        required: true,
      },
      {
        name: "motivation",
        label: "Why Bluevera?",
        type: "textarea",
        placeholder: "Share your goals, interests, and the kind of experience you are looking for.",
        required: true,
      },
    ],
  },
];

const initialFormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  program: "",
  level: "",
  qualification: "",
  intake: "",
  city: "",
  scholarship: "",
  motivation: "",
};

const Admissions = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialFormState);

  const currentSection = applicationSections[currentStep];
  const progressWidth = `${((currentStep + 1) / applicationSections.length) * 100}%`;

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validateSection = (sectionIndex) => {
    const section = applicationSections[sectionIndex];

    return section.fields.every((field) => {
      if (!field.required) {
        return true;
      }

      return formData[field.name].trim();
    });
  };

  const handleNext = () => {
    if (!validateSection(currentStep)) {
      toast.info("Please complete the highlighted step so we can move your application forward.");
      return;
    }

    startTransition(() => {
      setCurrentStep((current) => Math.min(current + 1, applicationSections.length - 1));
    });
  };

  const handlePrevious = () => {
    startTransition(() => {
      setCurrentStep((current) => Math.max(current - 1, 0));
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateSection(currentStep)) {
      toast.info("A few required details are still missing from the final step.");
      return;
    }

    toast.success("Your Bluevera application draft has been received.");
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setCurrentStep(0);
    setFormData(initialFormState);
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      value: formData[field.name],
      onChange: updateField,
      className: field.type === "textarea" ? "textarea-field" : field.type === "select" ? "select-field" : "input-field",
    };

    if (field.type === "select") {
      return (
        <select {...commonProps}>
          <option value="">Select an option</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "textarea") {
      return <textarea {...commonProps} placeholder={field.placeholder} />;
    }

    return <input {...commonProps} type={field.type} placeholder={field.placeholder} />;
  };

  return (
    <div>
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
          <div>
            <div className="tag-chip">
              <Sparkles size={14} />
              Guided admissions experience
            </div>
            <h1 className="hero-title mt-6 max-w-4xl">
              Admissions designed to feel reassuring, selective, and beautifully clear.
            </h1>
            <p className="lede max-w-2xl">
              Bluevera combines high standards with high support. Every applicant gets a structured, premium experience from first inquiry to final enrollment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="primary-button" onClick={() => toast.success("A brochure link will be sent to your email shortly.")}>
                Request brochure
                <ArrowRight size={16} />
              </button>
              <button type="button" className="secondary-button" onClick={() => toast.success("An admissions advisor will contact you to schedule your consultation.")}>
                Book a consultation
              </button>
            </div>
          </div>

          <div className="surface-card overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80"
              alt="Students entering Bluevera campus"
              className="h-[320px] w-full object-cover sm:h-[420px]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="grid gap-4 p-6 sm:grid-cols-3">
              {[
                { icon: FileText, label: "Application review", value: "4 weeks" },
                { icon: ShieldCheck, label: "Scholarships", value: "Available" },
                { icon: UsersRound, label: "Advisor support", value: "1:1 guidance" },
              ].map((item) => (
                <div key={item.label} className="rounded-[24px] bg-[color:var(--surface-3)] p-4">
                  <div className="mb-3 inline-flex rounded-2xl bg-white p-3 text-[color:var(--brand-700)]">
                    <item.icon size={18} />
                  </div>
                  <p className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">{item.value}</p>
                  <p className="mt-1 text-sm text-[color:var(--ink-soft)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid">
          <SectionHeading
            eyebrow="Admissions journey"
            title="A transparent four-step process built to reduce anxiety and keep momentum high."
            description="Every applicant receives clarity on timelines, expectations, support, and next steps."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {admissionsSteps.map((step, index) => (
              <div key={step.title} className="surface-card p-6">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0a2348,#295fb8)] text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-700)]">{step.duration}</p>
                <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="surface-card p-6 sm:p-8">
            <p className="eyebrow !mb-2">Application progress</p>
            <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
              Complete your application in guided steps.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[color:var(--ink-soft)]">
              Save time, stay oriented, and move through the process with a clear sense of what comes next.
            </p>

            <div className="mt-6 rounded-full bg-[color:var(--surface-3)] p-1">
              <div className="h-2 rounded-full bg-[linear-gradient(135deg,#0a2348,#295fb8)]" style={{ width: progressWidth }} />
            </div>

            <div className="mt-8 grid gap-4">
              {applicationSections.map((section, index) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setCurrentStep(index)}
                  className={`rounded-[24px] border p-4 text-left transition ${
                    currentStep === index
                      ? "border-transparent bg-[linear-gradient(135deg,#0a2348,#295fb8)] text-white shadow-[0_18px_45px_rgba(11,35,72,0.24)]"
                      : "border-[color:var(--border-soft)] bg-white/80 text-[color:var(--ink-base)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold ${
                        currentStep === index ? "bg-white/12 text-white" : "bg-[color:var(--surface-3)] text-[color:var(--brand-700)]"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-heading text-xl font-semibold tracking-[-0.03em]">{section.title}</p>
                      <p className={`mt-1 text-sm ${currentStep === index ? "text-blue-100/80" : "text-[color:var(--ink-soft)]"}`}>{section.copy}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-[26px] bg-[color:var(--surface-3)] p-5">
              <p className="text-sm font-semibold text-[color:var(--ink-strong)]">Need help before applying?</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
                Admissions advisors are available to discuss scholarships, portfolio expectations, and best-fit programs.
              </p>
              <button type="button" className="ghost-button mt-4" onClick={() => toast.success("An advisor will contact you to support your application.")}>
                Speak with admissions
              </button>
            </div>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <p className="eyebrow !mb-2">Application form</p>
            <AnimatePresence mode="wait">
              <Motion.div
                key={currentSection.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.24 }}
              >
                <h3 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[color:var(--ink-strong)]">
                  {currentSection.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">{currentSection.copy}</p>

                <form className="mt-6 grid gap-4" onSubmit={currentStep === applicationSections.length - 1 ? handleSubmit : (event) => event.preventDefault()}>
                  <div className={`grid gap-4 ${currentSection.id === "motivation" ? "" : "sm:grid-cols-2"}`}>
                    {currentSection.fields.map((field) => (
                      <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                        <label className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]" htmlFor={field.name}>
                          {field.label}
                        </label>
                        {renderField(field)}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={handlePrevious}
                        disabled={currentStep === 0}
                        className={`secondary-button ${currentStep === 0 ? "pointer-events-none opacity-50" : ""}`}
                      >
                        Back
                      </button>
                      {currentStep < applicationSections.length - 1 ? (
                        <button type="button" className="primary-button" onClick={handleNext}>
                          Continue
                          <ArrowRight size={16} />
                        </button>
                      ) : (
                        <button type="submit" className="primary-button">
                          Submit application
                          <CheckCircle2 size={16} />
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-[color:var(--ink-soft)]">Secure form - Response within 1 working day</p>
                  </div>
                </form>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="FAQ"
            title="Clear answers for the questions applicants ask most often."
            description="Use the accordion below to explore scholarship, eligibility, and process details without losing your place."
          />

          <div className="grid gap-3">
            {admissionsFaqs.map((faq, index) => (
              <div key={faq.question} className="surface-card overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  onClick={() => setOpenFaq((current) => (current === index ? -1 : index))}
                  aria-expanded={openFaq === index}
                >
                  <span className="font-heading text-xl font-semibold tracking-[-0.03em] text-[color:var(--ink-strong)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[color:var(--brand-700)] transition ${openFaq === index ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index ? (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="px-5 pb-5 text-sm leading-7 text-[color:var(--ink-soft)]">{faq.answer}</div>
                    </Motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-grid rounded-[36px] bg-[linear-gradient(145deg,#071b3a_0%,#0d2850_55%,#2459b5_135%)] p-8 text-white shadow-[0_30px_80px_rgba(5,23,52,0.24)] sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow !text-blue-200/85">Next step</p>
              <h2 className="section-title !text-white">Ready to experience Bluevera in person?</h2>
              <p className="section-copy !text-blue-100/75">
                Plan a campus visit, connect with the admissions desk, or move directly into the application flow above.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="secondary-button" onClick={() => toast.success(`Our admissions desk at ${instituteMeta.phone} will help you schedule a visit.`)}>
                Schedule visit
              </button>
              <Link to="/#contact" className="primary-button !bg-white !text-[color:var(--brand-950)]">
                Contact admissions
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <Modal
        open={isSubmitted}
        onClose={resetForm}
        title="Application received"
        subtitle="Your draft has been shared with the Bluevera admissions team."
      >
        <div className="grid gap-4">
          {[
            { label: "Applicant", value: `${formData.firstName} ${formData.lastName}`.trim() },
            { label: "Program", value: formData.program },
            { label: "Preferred intake", value: formData.intake },
            { label: "Scholarship interest", value: formData.scholarship },
          ].map((item) => (
            <div key={item.label} className="rounded-[22px] bg-[color:var(--surface-3)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">{item.label}</p>
              <p className="mt-2 text-sm font-semibold text-[color:var(--ink-strong)]">{item.value || "Not provided"}</p>
            </div>
          ))}
          <div className="rounded-[22px] border border-[color:var(--border-soft)] bg-white/80 p-4 text-sm leading-7 text-[color:var(--ink-base)]">
            Next, our team will review your submission and respond from {instituteMeta.email} with guidance on interviews, documentation, and scholarship timelines.
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" className="primary-button" onClick={resetForm}>
              Start a new draft
            </button>
            <Link to="/programs" className="secondary-button">
              Review programs again
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Admissions;

