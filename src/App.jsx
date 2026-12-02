import { MotionConfig } from "framer-motion";
import { Footer } from "./components/layout/Footer.jsx";
import { Navbar } from "./components/layout/Navbar.jsx";
import { SkipLink } from "./components/layout/SkipLink.jsx";
import { About } from "./components/sections/About.jsx";
import { Certifications } from "./components/sections/Certifications.jsx";
import { Contact } from "./components/sections/Contact.jsx";
import { Experience } from "./components/sections/Experience.jsx";
import { Hero } from "./components/sections/Hero.jsx";
import { Projects } from "./components/sections/Projects.jsx";
import { Skills } from "./components/sections/Skills.jsx";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <SkipLink />
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;