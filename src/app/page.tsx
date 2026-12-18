import About from "@/components/About";
import Business from "@/components/Business";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Investor from "@/components/Investor";
import Management from "@/components/Management";
import Navbar from "@/components/Navbar";
import News from "@/components/News";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Timeline from "@/components/Timeline";
import Vision from "@/components/Vision";

export default function HomePage() {
  return (
    <>
      <Navbar />
      {/* `data-site-content` menandai area yang dinonaktifkan selagi menu seluler terbuka. */}
      <main id="konten" tabIndex={-1} data-site-content className="outline-none">
        <Hero />
        <About />
        <Vision />
        <Business />
        <Stats />
        <Projects />
        <Timeline />
        <Management />
        <News />
        <Investor />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
