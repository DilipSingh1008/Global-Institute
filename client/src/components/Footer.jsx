import { useState } from "react";
import { ArrowRight, Instagram, Linkedin, MapPin, Phone, Send, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { footerGroups, instituteMeta } from "../data/instituteData";

const FooterLink = ({ label, to }) => {
  if (to.startsWith("mailto:") || to.startsWith("tel:")) {
    return (
      <a className="footer-link" href={to}>
        {label}
      </a>
    );
  }

  return (
    <Link className="footer-link" to={to}>
      {label}
    </Link>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      toast.info("Enter an email address to receive the Bluevera bulletin.");
      return;
    }

    toast.success("You're on the list for campus news, events, and admissions updates.");
    setEmail("");
  };

  return (
    <footer className="px-4 pb-6 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[40px] bg-[linear-gradient(160deg,#061b3b_0%,#0e2f63_58%,#1f63bf_140%)] px-6 py-10 text-white shadow-[0_34px_80px_rgba(5,23,52,0.26)] sm:px-8 lg:px-10 lg:py-12">
        <div className="grid gap-10 border-b border-white/12 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.95fr]">
          <div>
            <p className="eyebrow !text-blue-200/85">Bluevera Global Institute</p>
            <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              Education designed to feel world-class from the first click to the first class.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/75">
              Bluevera brings together rigorous academics, research culture, premium campus experiences, and a deep commitment to human-centered innovation.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/admissions" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[color:var(--brand-950)] transition hover:-translate-y-0.5 hover:bg-blue-50">
                Start your application
              </Link>
              <Link
                to="/#contact"
                className="rounded-full border border-white/18 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/8"
              >
                Plan a campus visit
              </Link>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-200/85">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-col gap-3">
                {group.links.map((link) => (
                  <FooterLink key={link.label} label={link.label} to={link.to} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[26px] border border-white/12 bg-white/7 p-5">
              <div className="mb-3 flex items-center gap-3 text-blue-100">
                <MapPin size={17} />
                <p className="text-sm font-semibold">Visit the campus</p>
              </div>
              <p className="text-sm leading-7 text-blue-100/75">{instituteMeta.location}</p>
            </div>

            <div className="rounded-[26px] border border-white/12 bg-white/7 p-5">
              <div className="mb-3 flex items-center gap-3 text-blue-100">
                <Phone size={17} />
                <p className="text-sm font-semibold">Admissions desk</p>
              </div>
              <p className="text-sm leading-7 text-blue-100/75">{instituteMeta.phone}</p>
              <p className="text-sm leading-7 text-blue-100/75">{instituteMeta.email}</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/12 bg-white/7 p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="icon-button !border-white/12 !bg-white/10 !text-white">
                <Send size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Bluevera Bulletin</p>
                <p className="text-sm text-blue-100/70">Monthly updates on scholarships, events, and breakthrough projects.</p>
              </div>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-full border border-white/12 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-100/50 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button type="submit" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[color:var(--brand-950)] transition hover:-translate-y-0.5">
                Subscribe
                <ArrowRight className="ml-2 inline" size={15} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/12 pt-6 text-sm text-blue-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 Bluevera Global Institute. Crafted for clarity, trust, and ambition.</p>
          <div className="flex items-center gap-3">
            {[Linkedin, Instagram, Twitter].map((Icon, index) => (
              <a
                key={index}
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="icon-button !border-white/12 !bg-white/10 !text-white hover:!bg-white/18"
                aria-label="Bluevera social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

