import React from "react";
import Header from "../components/Layout/Header";

import Footer from "../components/Layout/Footer";
import About from "../components/Route/About/About";
import Hero from "../components/Route/Hero/Hero";
import Projects from "../components/Route/Project/Project";
import Skills from "../components/Route/Skill/Skill";
import PentagonChart from "../components/Route/Skill/pentagonchart";
import Contact from "../components/Route/Contact/Contact";
import Ex from "../components/Route/Ex/Ex";
const HomePage = () => {
  return (
    <div>
      <Header activeHeading={1} />
      <Hero />
      <About id="about" />
      {/* <Skills id="skills" /> */}
      <PentagonChart id="skills" />
         <Ex />
      <Projects id="projects" />
   
      <Contact id="contact" />

      <Footer />
    </div>
  );
};

export default HomePage;
