import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TanglePicker } from "@/components/TanglePicker";

const CustomSoftware = () => (
  <div className="min-h-screen">
    <Header />
    <main id="main">
      <section className="page pb-20 pt-28 md:pb-28 md:pt-36">
        <h1 className="heading-xl max-w-3xl">Which one sounds like you?</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">Five problems we fix with custom software, drawn before and after.</p>
        <TanglePicker />
      </section>
      <ContactBand />
    </main>
    <Footer />
  </div>
);

export default CustomSoftware;
