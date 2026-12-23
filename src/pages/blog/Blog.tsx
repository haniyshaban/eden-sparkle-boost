import { GuideList } from "@/components/Article";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { GUIDES } from "@/site/pages";

const SECTIONS = [
  { topic: "DPDP", title: "India's data protection law" },
  { topic: "Bids", title: "Winning government work" },
  { topic: "Calls", title: "Customer calls" },
] as const;

const Blog = () => (
  <div className="min-h-screen">
    <Header />
    <main id="main">
      <div className="page pb-20 pt-28 md:pb-28 md:pt-36">
        <h1 className="heading-xl max-w-3xl">Plain-language guides.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">Short, checked against the source, and written for people who have a business to run.</p>
        {SECTIONS.map((s) => (
          <section key={s.topic} className="mt-14 md:mt-20">
            <h2 className="heading-md">{s.title}</h2>
            <GuideList guides={GUIDES.filter((g) => g.topic === s.topic)} />
          </section>
        ))}
      </div>
      <ContactBand />
    </main>
    <Footer />
  </div>
);
export default Blog;
