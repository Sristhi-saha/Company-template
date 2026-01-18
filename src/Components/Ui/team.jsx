import React from 'react';
import { motion } from 'framer-motion';
import "./slider.css";

const teamData = [
  {
    name: "Snehasish Bhurisreshtha",
    role: "Full Stack Developer",
    image: "/team1.avif",
  },
  {
    name: "Basudeb Paul chowdhury",
    role: "Mobile Application Developer",
    image: "/team1.avif",
  }, {
    name: "Saikat",
    role: "Full Stack Developer",
    image: "/team1.avif",
  },
  {
    name: "Sristhi Saha",
    role: "Frontend Developer",
    image: "/team1.avif",
  },
  {
    name: "Biswajit Halder",
    role: "Sales Manager",
    image: "/team1.avif",
  }
];

export const Team = () => {
  return (
    <div className="container-fluid text-center">
      <div className="row second">
        <motion.p className='main-heading-card text-center'
          initial={{ y: -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          The Team Behind the Vision
        </motion.p>

        <motion.h2 className='sub-heading-card mb-4 text-center'
          initial={{ y: -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          Driven by purpose. Aligned by vision. Committed to excellence.
        </motion.h2>

        {teamData.map((member, index) => {
          const isLast = index === teamData.length - 1;
          const isOdd = teamData.length % 2 !== 0;

          return (
            <div
              key={index}
              className={`col-lg-3 col-md-6 col-sm-12 mb-5 p-3 mt-4 ${isLast && isOdd ? "mx-auto" : ""}`}
            >
              <div className="wrapper">
                <div className="box-area hover-card">
                  <div className="shape" style={{ backgroundImage: `url(${member.image})` }}></div>
                  <div className="content1">
                    <h3>{member.name}</h3>
                    <h5>{member.role}</h5>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};
