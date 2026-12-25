import { Link } from "react-router-dom";
import { EdenMark } from "@/components/EdenMark";
import { PRODUCTS } from "@/components/Header";
import { OPEN_CHOICES } from "@/lib/consent";
import { EMAIL, LEGAL_NAME, LINKEDIN, LLPIN } from "@/lib/site";
import { TOOLS } from "@/site/pages";

const Column = ({ title, links }: { title: string; links: { name: string; to: string }[] }) => (
  <nav aria-label={title}>
    <p className="font-medium text-on-deep">{title}</p>
    <ul className="mt-3 space-y-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="transition-colors hover:text-on-deep">
            {l.name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export const Footer = () => (
  <footer className="no-print bg-deep text-[15px] text-on-deep/70">
    <div className="page">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-on-deep/15 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2.5 text-on-deep">
            <EdenMark className="h-8 w-8 text-mint" />
            <span className="text-lg font-medium tracking-tight">Eden Labs</span>
          </Link>
          <p className="mt-5">
            <a href={`mailto:${EMAIL}`} className="text-link text-on-deep">
              {EMAIL}
            </a>
          </p>
          <p className="mt-2">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
          </p>
        </div>
        <Column title="Products" links={PRODUCTS} />
        <Column title="Free tools" links={TOOLS.map((t) => ({ name: t.name, to: `/tools/${t.slug}/` }))} />
        <Column
          title="Company"
          links={[
            { name: "Services", to: "/#services" },
            { name: "Custom software", to: "/custom-software/" },
            { name: "Start a project", to: "/start/" },
            { name: "Guides", to: "/blog/" },
            { name: "Contact", to: "/contact/" },
            { name: "Terms", to: "/terms/" },
            { name: "Refunds", to: "/refunds/" },
            { name: "Privacy", to: "/privacy/" },
            { name: "GuardSync privacy", to: "/guardsync/privacy/" },
          ]}
        />
      </div>
      <div className="flex flex-col gap-3 border-t border-on-deep/15 py-6 text-sm sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {LEGAL_NAME}, trading as Eden Labs. Registered in India with limited liability, LLPIN {LLPIN}.
        </p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_CHOICES))}
          className="text-link self-start"
        >
          Analytics choice
        </button>
      </div>
    </div>
  </footer>
);
