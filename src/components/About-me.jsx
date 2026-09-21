import React from "react";
import "./about-me.css";
import ProfilePic from "../assets/image_P.webp";

function AboutMe({ language }) {
  const isFrench = language === "fr";

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src={ProfilePic} alt="Ilyas Dahss" />
        </div>
        <div className="about-content">
          <h1 className="about-title">{isFrench ? "À propos" : "About Me"}</h1>
          <p>
            {isFrench ? (
              <>
                Bonjour ! Je suis <strong>Ilyas Dahss</strong>, un développeur web
                passionné spécialisé dans la création de sites modernes, réactifs et
                faciles à utiliser. J'aime transformer les idées en expériences
                numériques interactives et j'apprends sans cesse de nouvelles
                technologies pour améliorer mes compétences.
              </>
            ) : (
              <>
                Hello! I’m <strong>Ilyas Dahss</strong>, a passionate web developer
                specializing in creating modern, responsive, and user-friendly
                websites. I love turning ideas into interactive digital
                experiences, and I enjoy learning new technologies to enhance my
                skills.
              </>
            )}
          </p>
          <p>
            {isFrench ? (
              <>
                J'ai de l'expérience en <strong>React, Node.js, PHP, MySQL</strong>
                et dans d'autres technologies web modernes. Quand je ne code pas,
                j'aime explorer les dernières tendances technologiques et créer des
                projets personnels.
              </>
            ) : (
              <>
                I have experience in <strong>React, Node.js, PHP, MySQL</strong>, and
                other modern web technologies. When I’m not coding, I enjoy
                exploring new tech trends and building personal projects.
              </>
            )}
          </p>

          <div className="about-skills">
            <h2>{isFrench ? "Compétences" : "Skills"}</h2>
            <div className="skills-list">
              <span>React</span>
              <span>Laravel</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>HTML & CSS</span>
              <span>PHP</span>
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>Tailwind CSS</span>
              <span>Bootstrap</span>
              <span>API Integration</span>
              <span>Responsive Design</span>
              <span>Git & GitHub</span>
              <span>Agile Development</span>
              <span>UI/UX Design</span>
            </div>
          </div>

          <div className="about-fun-facts">
            <h2>{isFrench ? "Faits amusants" : "Fun Facts"}</h2>
            <ul>
              <li>{isFrench ? "💻 J'adore créer des projets web pour m'entraîner et pour le plaisir." : "💻 I love building web projects for practice and fun."}</li>
              <li>{isFrench ? "🎮 Les jeux vidéo et les échecs me gardent stratégique et concentré." : "🎮 Gaming & chess keep me strategic and focused."}</li>
              <li>{isFrench ? "🌎 J'aime découvrir les tendances technologiques du monde entier." : "🌎 I enjoy learning about tech trends around the world."}</li>
              <li>📧 dahssilyas@gmail.com</li>
              <li>📱 +212 716986713</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
