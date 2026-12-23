import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Puts the page in the right place after a link is clicked:
 * the top of the page, or the section named after the "#".
 * Back and forward are left alone so the browser can restore where you were.
 */
export const ScrollManager = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;

    const id = location.hash.slice(1);
    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    // The new page may still be downloading: look for the section for up to three seconds
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      if (target || ++tries > 60) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, [location.key, location.hash, navigationType]);

  return null;
};
