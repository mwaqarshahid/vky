import React from "react";
import avatar from "../assets/images/waqar-shahid-800.jpg";
import { socialsList } from "../data/socials";
import { LINKS } from "../shared/contants";

const About = () => {

  const yearsOfExperience = Math.floor(
    (new Date() - new Date("2018-11")) / (1000 * 60 * 60 * 24 * 365)
  );

  return (
    <div className="page page--about">
      <header className="page__header">
        <h2 className="page__title">Hey there.</h2>
      </header>
      <div className="page__content page__content--fullwidth">
        <div className="about">
          <div className="about__header">
            <div className="about__photo">
              <img
                src={avatar}
                alt="Muhammad Waqar Shahid"
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about__intro lead">
              <p>
                I am Waqar Shahid, a website and mobile application developer based in
                Lahore and Faisalabad, Pakistan.
              </p>
              <p>
                I have been building stuff on the web for the last {yearsOfExperience} years,
                working with clients across various countries and industries.
              </p>
              <p>
                My focus is on creating engaging, accessible and performant
                interfaces for humans.
              </p>
            </div>
          </div>
          <div className="about__content markdown">
            <h3>Work</h3>
            <p>
              I work at{" "}
              <a href={LINKS.NINJA} target="_blank" rel="noopener noreferrer">
                Ninja
              </a>
              , a rapid delivery service providing essential items like
              groceries, bakery goods, coffee and beauty products in less than
              30 minutes.
            </p>

            <h3>Writing</h3>
            <p>
              I like writing about benefits of remote work and eager to help
              people over{" "}
              <a href={LINKS.POSTS} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              . Longer notes are on{" "}
              <a href={LINKS.MEDIUM} target="_blank" rel="noopener noreferrer">
                Medium
              </a>
              .
            </p>

            <h3>Offline</h3>
            <p>
              When I am not writing code, I play{" "}
              <a href={LINKS.DOTA} target="_blank" rel="noopener noreferrer">
                DOTA-2
              </a>{" "}
              and Badminton. I am an enthusiastic{" "}
              <a
                href={LINKS.PHOTOGRAPHY}
                target="_blank"
                rel="noopener noreferrer"
              >
                photographer
              </a>
              . I also know the lyrics to most{" "}
              <a href={LINKS.MUSIC} target="_blank" rel="noopener noreferrer">
                Akcent
              </a>{" "}
              songs by heart.
            </p>

            <h3>Online</h3>
            <ul className="about__social">
              {socialsList.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.link}
                    target="_blank"
                    rel="me noopener noreferrer"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
