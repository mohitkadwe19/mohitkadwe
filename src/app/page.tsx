import Stickers from "@/components/Stickers";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import NowBuilding from "@/components/NowBuilding";
import Projects from "@/components/Projects";
import Companies from "@/components/Companies";
import Experience from "@/components/Experience";
import WaysToWork from "@/components/WaysToWork";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import Spotlight from "@/components/Spotlight";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PaperEdges from "@/components/PaperEdges";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to main content</a>
      <Stickers />
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <About />
        <Achievements />
        <NowBuilding />
        <Projects />
        <Companies />
        <Experience />
        <WaysToWork />
        <Skills />
        <Awards />
        <Spotlight />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <PaperEdges />
    </>
  );
}
