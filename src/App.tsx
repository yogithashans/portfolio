import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProjects from "./components/FeaturedProjects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
// import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProjects />
        <Experience />
        <Skills />
        {/* <Education /> */}
      </main>
      <Contact />
    </MotionConfig>
  );
}

export default App;
