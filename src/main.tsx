import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { loadAnalytics, readChoice } from "@/lib/consent";
import { preload, routeFor } from "@/site/registry";
import "./index.css";

const root = document.getElementById("root")!;
const route = import.meta.env.MODE === "preview" ? "/" : routeFor(window.location.pathname);

if (readChoice() === "allowed") loadAnalytics();

preload(route).then(() => {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  // Attach to the HTML written at build time, but only if it is this page's HTML.
  // Any other address (the 404 file) is drawn from scratch.
  if (root.dataset.route === route) {
    hydrateRoot(root, app);
  } else {
    root.innerHTML = "";
    createRoot(root).render(app);
  }
});
