import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ToolTiles } from "@/components/ToolTiles";

const Tools = () => (
  <div className="min-h-screen">
    <Header />
    <main id="main">
      <section className="page pb-24 pt-28 md:pb-32 md:pt-36">
        <h1 className="heading-xl max-w-3xl">Free tools. No sign-up.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
          Five quick answers to questions business owners put off. They run in your browser, and what you type never leaves your device.
        </p>
        <div className="mt-12 md:mt-16">
          <ToolTiles />
        </div>
      </section>
      <ContactBand title="Need one built for you?" />
    </main>
    <Footer />
  </div>
);
export default Tools;
