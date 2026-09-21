import React from "react";
import "./Project.css";
import weatherAppImg from "../assets/weatherApp.jpg";
import jobPlatformImg from "../assets/job-rent.jpeg";
import urbanRentImg from "../assets/urbanrent.png";

function Project({ language }) {
  const projects = [
    {
      id: 1,
      title: "Weather Dashboard",
      description: {
        en: "Weather Dashboard is a modern full-stack weather application that delivers live forecasts using the OpenWeatherMap API in a clean, user-friendly interface. The project focuses on real-time data retrieval, efficient performance, and a polished user experience, with caching and rate limiting implemented to improve reliability and responsiveness. It is designed to help users quickly check current conditions and plan ahead with accurate, up-to-date weather information.",
        fr: "Weather Dashboard est une application météo moderne et complète qui affiche des prévisions en temps réel via l'API OpenWeatherMap dans une interface claire et conviviale. Le projet met l'accent sur la récupération de données temps réel, les performances optimisées et une expérience utilisateur soignée, avec mise en cache et limitation de débit pour améliorer la fiabilité et la réactivité. Il est conçu pour aider les utilisateurs à consulter rapidement les conditions actuelles et à planifier leur journée avec des informations météorologiques précises et à jour.",
      },
      image: weatherAppImg,
      link: "https://github.com/ILYASDAHSS/weather-dashboard",
      tech: ["Node.js", "Express", "API", "HTML", "CSS"],
    },
    {
      id: 2,
      title: "UrbanRent",
      description: {
        en: "UrbanRent is a full-stack rental platform designed to connect property owners and renters in one streamlined digital ecosystem. Owners can publish listings, manage availability, and handle rental requests, while renters can search properties, view details, and submit booking requests with a clear, user-friendly workflow. The application also includes role-based dashboards for owners, renters, and administrators, making it a complete property management solution for modern real-estate operations.",
        fr: "UrbanRent est une plateforme complète de location immobilière conçue pour connecter les propriétaires et les locataires au sein d'un écosystème numérique fluide. Les propriétaires peuvent publier des annonces, gérer la disponibilité et traiter les demandes de location, tandis que les locataires peuvent rechercher des biens, consulter les détails et soumettre des demandes de réservation via un processus simple et intuitif. L'application inclut également des tableaux de bord selon le rôle pour les propriétaires, les locataires et les administrateurs, ce qui en fait une solution complète de gestion immobilière pour les opérations modernes du secteur.",
      },
      image: urbanRentImg,
      link: "https://github.com/ILYASDAHSS/urbanrent",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    },
    {
      id: 3,
      title: "Job Platform",
      description: {
        en: "Our Laravel-based job platform is a complete recruitment solution designed to connect job seekers and employers in a secure, efficient, and user-friendly environment. It includes user authentication, password reset flows, and role-based access so employers and candidates each have a tailored experience. Employers can create, edit, and delete job listings, while job seekers can search by keyword, category, or location and filter results to find the best opportunities. The platform is built to be responsive across desktop, tablet, and mobile devices and can also support admin monitoring for users, listings, and platform activity. Developed with Laravel, it offers a scalable and performance-oriented foundation suitable for startups, recruitment agencies, and modern hiring marketplaces.",
        fr: "Notre plateforme d'emploi basée sur Laravel est une solution complète de recrutement conçue pour connecter les chercheurs d'emploi et les employeurs dans un environnement sécurisé, efficace et facile à utiliser. Elle inclut l'authentification des utilisateurs, la réinitialisation du mot de passe et un accès selon le rôle, afin que chaque type d'utilisateur dispose d'une expérience personnalisée. Les employeurs peuvent créer, modifier et supprimer des offres d'emploi, tandis que les candidats peuvent rechercher des postes par mot-clé, catégorie ou localisation et filtrer les résultats pour trouver les meilleures opportunités. La plateforme est conçue pour être responsive sur ordinateur, tablette et mobile, et peut également inclure le suivi administratif des utilisateurs, des offres et de l'activité de la plateforme. Développée avec Laravel, elle offre une base évolutive et performante, idéale pour les startups, les agences de recrutement et les marchés de l'emploi modernes.",
      },
      image: jobPlatformImg,
      link: "https://github.com/ILYASDAHSS/Full-Featured-Laravel-Job-Portal",
      tech: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    },
  ];

  const label = language === "en" ? "My Projects" : "Mes Projets";
  const buttonLabel = language === "en" ? "View Project" : "Voir le projet";

  return (
    <section className="project-section">
      <h1 className="project-title" id="projects">{label}</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description[language]}</p>
            <div className="project-tech">
              {project.tech.map((t, index) => (
                <span key={index}>{t}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <button className="project-btn">{buttonLabel}</button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
