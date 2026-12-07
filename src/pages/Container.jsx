import React from "react";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Blog from "./Blog";
import Resume from "./Resume";
import Contact from "./Contact";

const Container = () => {
  return (
    <main className="main container" id="main" tabIndex="-1">
      <Home />
      <div className="section" id="about">
        <About />
      </div>
      <div className="section" id="projects">
        <Projects />
      </div>
      <div className="section" id="blog">
        <Blog />
      </div>
      <div className="section" id="contact">
        <Contact />
      </div>
      <div className="section" id="resume">
        <Resume />
      </div>
    </main>
  );
};

export default Container;
