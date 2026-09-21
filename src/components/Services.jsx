import "./Services.css";

function Services({ language }) {
  const services = [
    {
      id: 1,
      title: {
        en: "Web Development",
        fr: "Développement Web",
      },
      description: {
        en: "Building responsive and dynamic websites using modern technologies like React, Node.js, and more.",
        fr: "Création de sites web responsives et dynamiques avec des technologies modernes comme React, Node.js et bien plus encore.",
      },
    },
    {
      id: 2,
      title: {
        en: "UI/UX Design",
        fr: "Design UI/UX",
      },
      description: {
        en: "Designing user-friendly interfaces and experiences that are both visually appealing and functional.",
        fr: "Conception d'interfaces et d'expériences ergonomiques, à la fois esthétiques et fonctionnelles.",
      },
    },
    {
      id: 3,
      title: {
        en: "Consulting",
        fr: "Conseil",
      },
      description: {
        en: "Providing expert advice on web development best practices, technology stacks, and project planning.",
        fr: "Offre de conseils experts sur les meilleures pratiques du développement web, les stacks technologiques et la planification de projets.",
      },
    },
  ];

  return (
    <section className="services-section" id="services">
      <h1 className="services-title">{language === "en" ? "My Services" : "Mes Services"}</h1>
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <h2>{service.title[language]}</h2>
            <p>{service.description[language]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;