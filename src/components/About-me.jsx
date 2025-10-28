import React from "react";
import "./about-me.css";
import ProfilePic from "../assets/image_P.webp"; // Replace with your image

function AboutMe() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src={ProfilePic} alt="Ilyas Dahss" />
        </div>
        <div className="about-content">
          <h1 className="about-title">About Me</h1>
          <p>
            Hello! I’m <strong>Ilyas Dahss</strong>, a passionate web developer
            specializing in creating modern, responsive, and user-friendly
            websites. I love turning ideas into interactive digital
            experiences, and I enjoy learning new technologies to enhance my
            skills.
          </p>
          <p>
            I have experience in <strong>React, Node.js, PHP, MySQL</strong>, and
            other modern web technologies. When I’m not coding, I enjoy
            exploring new tech trends and building personal projects.
          </p>

          <div className="about-skills">
            <h2>Skills</h2>
            <div className="skills-list">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>HTML & CSS</span>
              <span>PHP & MySQL</span>
              <span>UI/UX Design</span>
              
            </div>
          </div>

          <div className="about-fun-facts">
            <h2>Fun Facts</h2>
            <ul>
              <li>💻 I love building web projects for practice and fun.</li>
              <li>🎮 Gaming & chess keep me strategic and focused.</li>
              <li>🌎 I enjoy learning about tech trends around the world.</li>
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
