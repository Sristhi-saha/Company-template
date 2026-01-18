import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './card.css';

export const Vison = () => {
  const [activeCard, setActiveCard] = useState('vision');

  const handleToggle = (type) => {
    setActiveCard(prev => (prev === type ? null : type));
  };

  return (
    <div className="main-about-vision py-5 position-relative">
      <div className="overlay"></div>
      <div className="container">
        <div className="row align-items-center">
          {/* Left Text & Buttons */}
          <div className="col-lg-6 col-md-12 text-white mb-4 mb-lg-0">
            <h2 className="mb-3">Our Main Goal is to Satisfy Customer Requirements.</h2>
            <p className="mb-4">
              We aim to be a leading provider of innovative solutions that empower businesses to thrive in the digital age.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button
                style={{ width: '150px', backgroundColor: 'transparent' ,fontWeight: 'bold' ,color:"#fff",padding:"20px",border:"2px solid #fff",borderRadius:"8px"}}
                className={`btnn ${activeCard === 'vision' ? 'btn-light' : 'btn-outline-light'}`}
                onClick={() => handleToggle('vision')}
              >
                Our Vision
              </button>
              <button
                className={`btnn ${activeCard === 'mission' ? 'btn-light' : 'btn-outline-light'}`}
                onClick={() => handleToggle('mission')}
                style={{ width: '150px' , backgroundColor: 'transparent' ,fontWeight: 'bold'  ,color:"#fff",padding:"20px" ,border:"2px solid #fff",borderRadius:"8px" }
                }
              >
                Our Mission
              </button>
            </div>
          </div>

          {/* Right Side Card */}
          <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center">
            {activeCard === 'vision' && (
              <motion.div
                className="card-content"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h4 className="mb-2">Our Vision</h4>
                <p>
                  To be a leading provider of innovative solutions that empower businesses to thrive in the digital age.
                </p>
              </motion.div>
            )}

            {activeCard === 'mission' && (
              <motion.div
                className="card-content "
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h4 className="mb-2">Our Mission</h4>
                <p>
                  Our mission is to deliver high-quality, tailored digital solutions that solve real-world challenges and add measurable value to our clients’ operations.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
