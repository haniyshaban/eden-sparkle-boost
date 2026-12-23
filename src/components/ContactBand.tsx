import { Link } from "react-router-dom";
import { EdenLines } from "@/components/EdenMark";
import { orderLink } from "@/lib/offers";
import { CALENDAR_LINK, EMAIL } from "@/lib/site";

export const ContactBand = ({ title = "What would you fix first?" }: { title?: string }) => (
  <section id="contact" className="overflow-hidden bg-deep text-on-deep">
    <div className="page relative grid grid-cols-[minmax(0,1fr)] items-center gap-10 pb-16 pt-20 md:grid-cols-[1.25fr_1fr] md:pb-24 md:pt-28">
      <div className="relative z-10">
        <h2 className="heading-xl">{title}</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-on-deep/75">
          Write two lines about it. You deal directly with the person who builds it, and hear back within one working day.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to={orderLink("custom")} className="btn-signal">
            Start a project
          </Link>
          <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="btn-outline-deep">
            Book a call
          </a>
        </div>
        <p className="mt-7">
          <a href={`mailto:${EMAIL}`} className="text-link text-on-deep">
            {EMAIL}
          </a>
        </p>
      </div>
      <EdenLines highlight className="mx-auto w-full max-w-[17rem] text-mint sm:max-w-sm md:max-w-none" />
    </div>
  </section>
);
