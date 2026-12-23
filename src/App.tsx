import { useEffect } from "react";
import { BrowserRouter, MemoryRouter, useLocation } from "react-router-dom";
import { ConsentBanner } from "@/components/ConsentBanner";
import { ScrollManager } from "@/components/ScrollManager";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";
import { findPage } from "@/site/pages";
import { RoutePage, routeFor } from "@/site/registry";

/** Everything on screen. Used by the browser app below and by the build-time renderer. */
export const Site = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = findPage(pathname)?.title ?? "Page not found | Eden Labs";
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-signal px-5 py-3 font-medium text-signal-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollManager />
      <RoutePage route={routeFor(pathname)} />
      <ConsentBanner />
      {import.meta.env.MODE === "preview" && <PaletteSwitcher />}
    </>
  );
};

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

// The preview build runs inside a frame at an address of its own, so it keeps the route in memory
const App = () =>
  import.meta.env.MODE === "preview" ? (
    <MemoryRouter future={future}>
      <Site />
    </MemoryRouter>
  ) : (
    <BrowserRouter future={future}>
      <Site />
    </BrowserRouter>
  );

export default App;
