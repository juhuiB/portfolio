import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Transition from "@/components/sections/Transition";
import Contact from "@/components/sections/Contact";
import Collaboration from "@/components/sections/Collaboration";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="bg-white dark:bg-black text-black dark:text-white">
      <Hero />
      <About />
      {/* <Transition /> */}
      <Projects />
      <Skills />
      {/* <Collaboration /> */}
      <Contact />
    </main>
  );
}
