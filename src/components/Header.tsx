import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { EdenMark } from "@/components/EdenMark";
import { orderLink } from "@/lib/offers";

export const PRODUCTS = [
  { name: "DPDP kit", line: "India's data law, in 7 working days", to: "/dpdp/" },
  { name: "GuardSync", line: "Guard management for security companies", to: "/guardsync/" },
  { name: "Proposal writing", line: "US government bids, written for you", to: "/proposal-writing/" },
  { name: "AI receptionist", line: "Business calls answered, UK", to: "/ai-receptionist/" },
  { name: "GSA Schedule", line: "Your MAS offer, prepared with you", to: "/gsa-consulting/" },
];

const SERVICES = { name: "Services", to: "/#services" };
const LINKS = [
  { name: "Free tools", to: "/tools/" },
  { name: "Guides", to: "/blog/" },
];

type Props = {
  /** Sits on the deep green hero until the page is scrolled */
  onDeep?: boolean;
  cta?: { label: string; to: string };
};

const Cta = ({ cta, className }: { cta: { label: string; to: string }; className: string }) =>
  cta.to.startsWith("#") ? (
    <a href={cta.to} className={className}>
      {cta.label}
    </a>
  ) : (
    <Link to={cta.to} className={className}>
      {cta.label}
    </Link>
  );

export const Header = ({ onDeep = false, cta = { label: "Start a project", to: orderLink("custom") } }: Props) => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [products, setProducts] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after moving to another page or section
  useEffect(() => {
    setMenu(false);
    setProducts(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menu && !products) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      setProducts(false);
    };
    const onPress = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node)) setProducts(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [menu, products]);

  const deep = onDeep && !scrolled && !menu;
  const link = deep ? "text-on-deep/80 hover:text-on-deep" : "text-graphite hover:text-ink";

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        deep ? "border-transparent bg-deep text-on-deep" : scrolled || menu ? "border-line bg-paper" : "border-transparent bg-paper"
      }`}
    >
      <div className="page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Eden Labs home">
          <EdenMark className={`h-9 w-9 ${deep ? "text-mint" : "text-sage"}`} />
          <span className="whitespace-nowrap text-[17px] font-medium tracking-tight">Eden Labs</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] lg:flex">
          <Link to={SERVICES.to} className={`transition-colors ${link}`}>
            {SERVICES.name}
          </Link>
          <div
            ref={panel}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setProducts(false);
            }}
          >
            <button
              type="button"
              aria-expanded={products}
              onClick={() => setProducts(!products)}
              className={`flex items-center gap-1.5 transition-colors ${link}`}
            >
              Products
              <ChevronDown className={`h-4 w-4 transition-transform ${products ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {products && (
              <ul className="absolute left-1/2 top-[calc(100%+1.1rem)] w-[22rem] -translate-x-1/2 rounded-2xl border border-line bg-surface p-2 text-ink shadow-[0_24px_60px_-20px_hsl(var(--deep)/0.45)]">
                {PRODUCTS.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="block rounded-xl px-4 py-3 transition-colors hover:bg-tint">
                      <span className="block font-medium">{p.name}</span>
                      <span className="block text-sm text-graphite">{p.line}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={`transition-colors ${link}`}>
              {l.name}
            </Link>
          ))}
          <Cta cta={cta} className={`${deep ? "btn-signal" : "btn-ink"} btn-sm`} />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Cta cta={cta} className={`${deep ? "btn-signal" : "btn-ink"} btn-sm whitespace-nowrap max-[359px]:!hidden`} />
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Main" className="page max-h-[calc(100dvh-4rem)] overflow-y-auto pb-8 lg:hidden">
          <ul>
            <li className="border-t border-line">
              <Link to={SERVICES.to} className="block py-3.5">
                <span className="block text-lg font-medium text-ink">{SERVICES.name}</span>
                <span className="block text-[15px] text-graphite">Software, AI, connected systems and advice</span>
              </Link>
            </li>
            {PRODUCTS.map((p) => (
              <li key={p.to} className="border-t border-line">
                <Link to={p.to} className="block py-3.5">
                  <span className="block text-lg font-medium text-ink">{p.name}</span>
                  <span className="block text-[15px] text-graphite">{p.line}</span>
                </Link>
              </li>
            ))}
            {[...LINKS, { name: "Contact", to: "/contact/" }].map((l) => (
              <li key={l.to} className="border-t border-line">
                <Link to={l.to} className="block py-3.5 text-lg text-ink">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
