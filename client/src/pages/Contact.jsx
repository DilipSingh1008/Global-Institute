import { ArrowRight, Clock3, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { instituteMeta } from "../data/instituteData";

const contactOptions = [
  "General inquiry",
  "Admissions support",
  "Program guidance",
  "Campus visit",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: contactOptions[0],
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.info("Please complete your name, email, and message before sending.");
      return;
    }

    toast.success("Your message has been sent to the Bluevera team.");
    setFormData({
      name: "",
      email: "",
      subject: contactOptions[0],
      message: "",
    });
  };

  return (
    <div>
      <AnimatedSection className="section-shell !pt-10">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="tag-chip">
              <Sparkles size={14} />
              Contact Bluevera
            </div>
            <h1 className="hero-title mt-6 max-w-4xl">
              Clear communication, fast support, and a premium inquiry experience.
            </h1>
            <p className="lede max-w-2xl">
              Reach out for admissions support, program guidance, campus visit planning, or general questions about the institute.
            </p>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Campus location", value: instituteMeta.location, icon: MapPin },
                { label: "Email", value: instituteMeta.email, icon: MessageCircle },
                { label: "Phone", value: instituteMeta.phone, icon: ShieldCheck },
                { label: "Response time", value: "Within 1 working day", icon: Clock3 },
              ].map((item) => (
                <div key={item.label} className="rounded-[24px] bg-[color:var(--surface-3)] p-4">
                  <div className="mb-3 inline-flex rounded-2xl bg-white p-3 text-[color:var(--brand-700)] shadow-[0_12px_24px_rgba(6,23,54,0.08)]">
                    <item.icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-[color:var(--ink-soft)]">{item.label}</p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--ink-strong)]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell !pt-0">
        <div className="section-grid grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="surface-card overflow-hidden p-3">
            <div className="overflow-hidden rounded-[24px]">
              <iframe
                title="Bluevera institute location"
                src="https://maps.google.com/maps?q=Bengaluru%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Contact form"
              title="Send us a message and we’ll guide you to the right team."
              description="The form below is designed to keep the inquiry process simple, quick, and easy to navigate on any device."
            />

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]" htmlFor="contact-name-page">
                    Full name
                  </label>
                  <input
                    id="contact-name-page"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Aarav Sharma"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]" htmlFor="contact-email-page">
                    Email address
                  </label>
                  <input
                    id="contact-email-page"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="aarav@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]" htmlFor="contact-subject-page">
                  Subject
                </label>
                <select
                  id="contact-subject-page"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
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
                <label className="mb-2 block text-sm font-semibold text-[color:var(--ink-base)]" htmlFor="contact-message-page">
                  Message
                </label>
                <textarea
                  id="contact-message-page"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="textarea-field"
                  placeholder="Tell us how we can help."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-7 text-[color:var(--ink-soft)]">
                  Accessible, responsive, and aligned with the rest of the Bluevera experience.
                </p>
                <button type="submit" className="primary-button w-full sm:w-auto">
                  Send message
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

export default Contact;
