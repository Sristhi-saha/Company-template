
import React from "react";
import Marquee from "react-fast-marquee";
import "./slider.css";

export const Technology = () => {
  const techStack = [
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
    { image: "https://tse1.mm.bing.net/th/id/OIP.yMEsQ5pCVMp4mARXDdgLnwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
  ];

  return (
    <div className="main-technology">
      
      <Marquee speed={40} pauseOnHover gradient={false}>
        {techStack.map((tech, index) => (
          <div className="tech-item" key={index}>
            <img src={tech.image} alt={`tech-${index}`} />
          </div>
        ))}
      </Marquee>
    </div>
  );
};
