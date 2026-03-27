import { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { X } from "lucide-react";

const Modal = ({ open, onClose, title, subtitle, children }) => {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <Motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <Motion.div
            className="surface-card max-h-[90vh] w-full max-w-3xl overflow-y-auto p-0"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            >
              <div className="border-b border-[color:var(--border-soft)] px-6 py-5 sm:px-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow !mb-2">Program preview</p>
                  <h3 className="font-heading text-2xl font-semibold text-[color:var(--ink-strong)]">
                    {title}
                  </h3>
                  {subtitle ? (
                    <p className="mt-2 max-w-2xl text-sm text-[color:var(--ink-soft)]">
                      {subtitle}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  className="icon-button"
                  onClick={onClose}
                  aria-label="Close dialog"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
          </Motion.div>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Modal;
