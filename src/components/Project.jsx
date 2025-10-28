import React from "react";
import "./Project.css";
import weatherAppImg from "../assets/weatherApp.jpg";
import chessAppImg from "../assets/chess.png";
import hardwareSiteImg from "../assets/doctor.png";

function Project() {
  const projects = [
    {
      id: 1,
      title: "Weather Dashboard",
      description:
        "A Node.js + Express app that fetches live weather data using the OpenWeatherMap API. Includes caching and rate limiting for performance.",
      image: weatherAppImg,
      link: "https://github.com/ILYASDAHSS/weather-dashboard",
      tech: ["Node.js", "Express", "API", "HTML", "CSS"],
    },
    {
      id: 2,
      title: "JavaScript Chess Game",
      description:
        "A fully functional chess game built using pure JavaScript, including logic for piece movement, board interactions, and turns and it's good .",
      image: chessAppImg,
      link: "https://github.com/ilyas/js-chess-game",
      tech: ["JavaScript", "HTML", "CSS"],
    },
    {
      id: 3,
      title: "SEHTEK",
      description:
        "A health information website is a platform that provides reliable, accessible, and educational content about medical topics, healthy habits .",
      image: hardwareSiteImg,
      link: "https://github.com/ilyas/hardware-info-site",
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <section className="project-section">
      <h1 className="project-title" id="projects">My Projects</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t, index) => (
                <span key={index}>{t}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <button className="project-btn">View Project</button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
