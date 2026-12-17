import Navbar from "./components/layout/Navbar";
import Background from "./components/layout/Background";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import CurrentlyLearning from "./components/sections/CurrentlyLearning";
import Services from "./components/sections/Services";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import FeaturedProject from "./components/sections/FeaturedProject";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <Experience />
        <Services />
        <CurrentlyLearning />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;