import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen selection:bg-white selection:text-black">
      <ScrollyCanvas />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="bg-[#0a0a0a] border-t border-white/5 py-12 text-center relative z-20">
        <p className="text-white/30 text-sm tracking-wide">
          © {new Date().getFullYear()} Sohan Padhi. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
