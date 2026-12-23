import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OPEN_CHOICES, readChoice, saveChoice } from "@/lib/consent";

/** Asks before any analytics loads. Both answers are one press and look the same. */
export const ConsentBanner = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_CHOICES, show);
    // Let people see the page first
    const timer = readChoice() ? 0 : window.setTimeout(show, 1800);
    return () => {
      window.removeEventListener(OPEN_CHOICES, show);
      window.clearTimeout(timer);
    };
  }, []);

  if (!open) return null;

  const choose = (choice: "allowed" | "refused") => {
    saveChoice(choice);
    setOpen(false);
  };

  return (
    <section
      aria-label="Analytics choice"
      className={`no-print fixed inset-x-3 z-[60] ${import.meta.env.MODE === "preview" ? "bottom-16" : "bottom-3"} rounded-2xl border border-ink/15 bg-surface p-4 text-[15px] leading-snug text-graphite shadow-[0_18px_50px_-12px_hsl(var(--deep)/0.35)] sm:left-auto sm:right-5 sm:w-[25rem] sm:p-5`}
    >
      <p>
        Can we count this visit with Google Analytics? Nothing loads unless you say yes.{" "}
        <Link to="/privacy/" className="text-link text-ink">
          Privacy notice
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => choose("refused")} className="btn-outline btn-sm">
          No thanks
        </button>
        <button type="button" onClick={() => choose("allowed")} className="btn-outline btn-sm">
          Yes, count it
        </button>
      </div>
    </section>
  );
};
