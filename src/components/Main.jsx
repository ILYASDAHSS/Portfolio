import React from "react";
import Imge from "../assets/image_P.webp";
import Resume from "../assets/CV_ILYAS_DAHSS.pdf";
import "./main.css"
function Main() {
  return (
    <main className="main-section" id="home">
      <div className="main-content">
        <h1>Welcome to My Portfolio</h1>
        <p>This is the main section of my portfolio website.</p>
        <p>
          Here you can find information about my projects, skills, and
          experience as a developer and designer in various fields. Feel free to
          explore and reach out if you have any questions or opportunities for
          collaboration!
        </p>

        <a href={Resume} download="Ilyas_Resume.pdf">
          <button className="download-btn">My Resume</button>
        </a>
      </div>

      <div className="main-image">
        <img src={Imge} alt="Portfolio Main" />
      </div>
    </main>
    
  );
}

export default Main;
