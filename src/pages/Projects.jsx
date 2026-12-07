import React from "react";
import { projectsList } from "../data/projects";

const linkLabel = (url) =>
  url.includes("play.google.com") ? "Google Play" : "Visit website";

const ExternalIcon = () => (
  <svg
    className="project__action-icon"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const ProjectCard = ({ project, featured = false }) => {
  return (
    <li className="projects__item">
      <article
        className={`project${featured ? " project--featured" : ""}`}
        style={{
          "--project-bg": project.backgroundColor,
          "--project-image-position": project.imagePosition || "center",
        }}
      >
        <a
          className="project__link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="project__media">
            <img
              src={project.image}
              alt={`${project.name} logo`}
              width="500"
              height="500"
              className={`project__image${
                project.imageFit === "contain" ? " project__image--contain" : ""
              }`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="project__body">
            {featured ? (
              <p className="project__kicker">Personal project</p>
            ) : null}
            <h4 className="project__title">{project.name}</h4>
            <p className="project__description">{project.description}</p>
            <span className="project__action">
              {linkLabel(project.link)}
              <ExternalIcon />
            </span>
          </div>
        </a>
      </article>
    </li>
  );
};

const Projects = () => {
  const featured = projectsList.filter((project) => project.featured);
  const rest = projectsList.filter((project) => !project.featured);

  return (
    <div className="projects">
      <header className="page__header">
        <h2 className="page__title">Projects</h2>
      </header>

      <div className="projects__group">
        <h3 className="projects__group-title">Personal</h3>
        <ul className="projects__list projects__list--featured">
          {featured.map((project) => (
            <ProjectCard project={project} featured key={project.name} />
          ))}
        </ul>
      </div>

      <div className="projects__group">
        <h3 className="projects__group-title">More projects</h3>
        <ul className="projects__list">
          {rest.map((project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Projects;
