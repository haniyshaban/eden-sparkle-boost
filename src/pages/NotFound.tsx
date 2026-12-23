import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { STRANDS, markPath } from "@/lib/eden";

const NotFound = () => (
  <div className="min-h-screen">
    <Header />
    <main id="main" className="page grid grid-cols-[minmax(0,1fr)] items-center gap-10 pb-24 pt-28 md:grid-cols-2 md:pt-36">
      <div>
        <h1 className="heading-xl">We can't find that page.</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-graphite">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-ink">
            Go to the home page
          </Link>
          <Link to="/tools/" className="btn-outline">
            Free tools
          </Link>
        </div>
      </div>
      <svg viewBox="-1.1 -1 2.2 2" className="w-full text-sage" fill="none" stroke="currentColor" aria-hidden="true">
        {Array.from({ length: STRANDS }, (_, i) => (
          <path key={i} d={markPath(i, 240, 0.3)} strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </main>
    <Footer />
  </div>
);
export default NotFound;
