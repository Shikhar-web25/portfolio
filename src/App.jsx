import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CanvasBackground from "./components/CanvasBackground";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

import { ScrollProvider } from './components/ScrollProvider';

const App = () => {
  return (
    <ScrollProvider>
      <div className="relative z-0 bg-[#050816]">
        <CanvasBackground />
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <Contact />
        </div>
      </div>
    </ScrollProvider>
  );
};

export default App;
