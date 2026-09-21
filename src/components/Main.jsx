import React from "react";
import Imge from "../assets/image_P.webp";
import Resume from "../assets/CV_ILYAS_DAHSS.pdf";
import "./main.css";

function Main({ language }) {
  const content = {
    en: {
      title: "Welcome to My Portfolio",
      subtitle: "This is the main section of my portfolio website.",
      description:
        "Here you can find information about my projects, skills, and experience as a developer and designer in various fields. Feel free to explore and reach out if you have any questions or opportunities for collaboration!",
      button: "My Resume",
      alt: "Portfolio Main",
    },
    fr: {
      title: "Bienvenue dans mon Portfolio",
      subtitle: "Ceci est la section principale de mon site portfolio.",
      description:
        "Ici, vous pouvez trouver des informations sur mes projets, mes compétences et mon expérience en tant que développeur et designer dans divers domaines. N'hésitez pas à explorer et à me contacter si vous avez des questions ou des opportunités de collaboration !",
      button: "Mon CV",
      alt: "Portfolio Principal",
    },
  };

  const text = content[language];

  return (
    <main className="main-section" id="home">
      <div className="main-content">
        <h1>{text.title}</h1>
        <p>{text.subtitle}</p>
        <p>{text.description}</p>

        <a href={Resume} download="Ilyas_Resume.pdf">
          <button className="download-btn">{text.button}</button>
        </a>
      </div>

      <div className="main-image">
        <img src={Imge} alt={text.alt} />
      </div>
    </main>
  );
}

export default Main;
