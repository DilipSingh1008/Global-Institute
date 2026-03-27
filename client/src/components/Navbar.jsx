import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { instituteMeta, navigationLinks } from "../data/instituteData";

const isLinkActive = (location, to, activeHash) => {
  const [targetPath, targetHash] = to.split("#");
  if (targetHash) {
    return location.pathname === targetPath && activeHash === targetHash;
  }
  return to === "/"
    ? location.pathname === "/" && !activeHash
    : location.pathname === to;
};

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeHash =
    location.pathname === "/" ? location.hash.replace("#", "") : "";

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? "hidden" : previousOverflow || "";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 lg:px-6 xl:px-8">
        <Motion.nav
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[26px] border px-3 py-2.5 sm:px-4 sm:py-3 lg:px-5 ${
            isScrolled
              ? "bg-white/92 shadow-[0_18px_40px_rgba(6,23,54,0.12)] border-[color:var(--brand-100)]"
              : "bg-white/80 border-white/50"
          } backdrop-blur-xl transition-all duration-300`}
          animate={{
            y: isScrolled ? 0 : 4,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Logo Section */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-900 text-white shadow-md sm:h-11 sm:w-11 transition-transform group-hover:scale-105">
              <span className="font-heading text-sm font-bold sm:text-base">
                B
              </span>
            </div>

            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-bold tracking-tight text-[color:var(--ink-strong)] sm:text-base">
                {instituteMeta.shortName}
              </p>
              <p className="hidden truncate text-[10px] uppercase tracking-wider font-medium text-[color:var(--ink-soft)] sm:block">
                Global Institute
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navigationLinks.map((link) => {
              const active = isLinkActive(location, link.to, activeHash);

              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === "/"}
                  className={() =>
                    `relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "text-[color:var(--brand-700)]"
                        : "text-[color:var(--ink-base)] hover:text-[color:var(--brand-600)]"
                    }`
                  }
                >
                  <span className="relative z-10">{link.label}</span>
                  {active && (
                    <Motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-4 -bottom-1 h-[2px] rounded-full bg-[color:var(--brand-500)]"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/programs"
              className="px-4 py-2 text-sm font-semibold text-[color:var(--ink-base)] hover:bg-slate-50 rounded-full transition-all"
            >
              Explore
            </Link>
            <Link
              to="/admissions"
              className="primary-button flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-full bg-[color:var(--brand-700)] text-white hover:bg-[color:var(--brand-800)] transition-all shadow-sm"
            >
              Apply
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 lg:hidden transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </Motion.nav>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <Motion.div
              className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <Motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-[280px] flex-col bg-white px-6 py-8 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-[color:var(--ink-strong)]">
                  Menu
                </h2>
                <button
                  onClick={closeMenu}
                  className="p-2 hover:bg-slate-100 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1 overflow-y-auto">
                {navigationLinks.map((link) => {
                  const active = isLinkActive(location, link.to, activeHash);
                  return (
                    <NavLink
                      key={link.label}
                      to={link.to}
                      onClick={closeMenu}
                      className={`rounded-xl px-4 py-3 text-base font-semibold transition-all ${
                        active
                          ? "bg-[color:var(--brand-50)] text-[color:var(--brand-700)]"
                          : "text-[color:var(--ink-base)] hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mt-auto pt-6 border-t border-slate-100 grid gap-3">
                <Link
                  to="/programs"
                  onClick={closeMenu}
                  className="w-full text-center py-3 text-sm font-bold border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
                >
                  Browse programs
                </Link>
                <Link
                  to="/admissions"
                  onClick={closeMenu}
                  className="w-full text-center py-3 text-sm font-bold bg-[color:var(--brand-700)] text-white rounded-xl shadow-lg shadow-blue-900/10 transition-all active:scale-95"
                >
                  Apply now
                </Link>
              </div>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
