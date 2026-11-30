import React from "react";
import { LINKS } from "../shared/contants";
import { scrollToSection } from "../shared/scroll";

const Home = () => {
  const jumpTo = (event, sectionName) => {
    event.preventDefault();
    scrollToSection(sectionName);
  };

  return (
    <div className="hero fade-in">
      <div className="hero__inner">
        <p className="hero__wave">
          <a
            href="#about"
            aria-label="Hello, my name is Waqar"
            onClick={(event) => jumpTo(event, "about")}
          >
            <span className="hero__wave-hand" aria-hidden="true">
              👋
            </span>
          </a>
        </p>
        <h1 className="hero__title">I make websites.</h1>
        <div className="hero__content">
          <p>
            I am a software engineer at{" "}
            <a href={LINKS.NINJA} className="hero__link">
              Ninja
            </a>
            <br />
            and a React trainer at{" "}
            <a
              href={LINKS.PSEUDOSQUARE}
              className="hero__link hero__link--mastodon"
            >
              Pseudosquare
            </a>
            .
          </p>
        </div>
        <div className="hero__actions">
          <a
            className="btn btn--primary"
            href="#projects"
            onClick={(event) => jumpTo(event, "projects")}
          >
            View projects
          </a>
          <a
            className="btn btn--glass"
            href="#contact"
            onClick={(event) => jumpTo(event, "contact")}
          >
            Get in touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
