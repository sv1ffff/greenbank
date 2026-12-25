import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Logos } from "@/components/Logos";
import { Nav } from "@/components/Nav";
import { Personalize } from "@/components/Personalize";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Logos />
        <Services />
        <Personalize />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
