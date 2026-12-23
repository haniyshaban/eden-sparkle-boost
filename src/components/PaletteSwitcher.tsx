import { useState } from "react";

/* Preview build only: tries the five colour options on the finished site. Never in the live build. */
const KEYS = ["paper", "surface", "tint", "ink", "ink-raised", "graphite", "line", "sage", "mint", "deep", "deep-raised", "signal"];
const PALETTES: Record<string, string> = {
  Garden: "84 22% 95%|0 0% 100%|113 19% 91%|150 23% 10%|146 18% 18%|140 7% 32%|108 13% 85%|150 26% 31%|148 36% 71%|159 48% 11%|158 41% 17%|45 87% 62%",
  Night: "165 46% 10%|162 45% 16%|163 45% 16%|103 23% 94%|0 0% 100%|149 15% 71%|162 32% 24%|147 35% 67%|147 35% 67%|163 53% 7%|162 45% 16%|45 85% 67%",
  Blueprint: "216 33% 97%|0 0% 100%|216 35% 92%|221 48% 17%|222 41% 25%|220 19% 37%|216 29% 87%|217 39% 39%|217 58% 79%|221 48% 17%|222 45% 26%|127 26% 69%",
  Lagoon: "168 19% 95%|0 0% 100%|169 24% 87%|188 55% 13%|188 44% 20%|178 16% 32%|170 20% 82%|180 55% 27%|176 41% 68%|188 55% 13%|188 48% 20%|258 68% 81%",
  Orchard: "0 0% 100%|0 0% 100%|267 41% 95%|274 40% 16%|273 33% 25%|272 15% 36%|268 30% 89%|266 35% 45%|267 60% 82%|274 40% 16%|272 34% 26%|140 39% 72%",
};

export const PaletteSwitcher = () => {
  const [active, setActive] = useState("Garden");
  const [open, setOpen] = useState(false);
  const pick = (name: string) => {
    PALETTES[name].split("|").forEach((v, i) => document.documentElement.style.setProperty(`--${KEYS[i]}`, v));
    document.documentElement.style.setProperty("--on-deep", name === "Night" ? "103 23% 94%" : "84 22% 95%");
    document.documentElement.style.setProperty("--signal-ink", PALETTES[name].split("|")[9]);
    setActive(name);
  };
  return (
    <div className="fixed bottom-3 left-3 z-[70] flex max-w-[calc(100vw-1.5rem)] flex-wrap gap-1 rounded-2xl border border-black/20 bg-white p-1 text-[13px] text-black shadow-lg">
      <button type="button" onClick={() => setOpen(!open)} className="rounded-xl px-3 py-2 font-medium">
        Colours: {active}
      </button>
      {open &&
        Object.keys(PALETTES)
          .filter((n) => n !== active)
          .map((n) => {
            const v = PALETTES[n].split("|");
            return (
              <button key={n} type="button" onClick={() => pick(n)} className="flex items-center gap-1.5 rounded-xl px-2.5 py-2 hover:bg-black/5">
                <i className="h-3.5 w-3.5 rounded-full" style={{ background: `hsl(${v[9]})` }} />
                <i className="-ml-2.5 h-3.5 w-3.5 rounded-full" style={{ background: `hsl(${v[11]})` }} />
                {n}
              </button>
            );
          })}
    </div>
  );
};
