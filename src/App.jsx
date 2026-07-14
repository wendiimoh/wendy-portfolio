import Navbar from "./components/layout/Navbar";
import Background from "./components/layout/Background";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import CurrentlyLearning from "./components/sections/CurrentlyLearning";
import Services from "./components/sections/Services";
import WhyHireMe from "./components/sections/WhyHireMe";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
function App() {
  return (
    <>
    <Background/>
      <Navbar />
      <main>
        <Hero />
        <WhyHireMe/>
        <About />
        <Skills />
        <Experience />
        <Services/>
        <Projects />
        <CurrentlyLearning/>
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;