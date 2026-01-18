import { useLocation, useNavigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaChevronDown } from "react-icons/fa";
import "./slider.css";

export const View = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const project = location.state;

  const goingBack = () => {
    navigate("/project");
  };

  const handleToggle = (subItem) => {
    console.log("Toggled:", subItem);
    navigate("/details",{state: subItem});
  }

  return (
    <div className="main-project-details">
      {/* Header */}
      <div className="py-3">
        <Navbar />
        <motion.div
          className="heading-project-details text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {project?.title || "Project Details"}
        </motion.div>
      </div>

      {/* Content */}
      {project ? (
        <div className="project-details-content container text-center py-4">
          {/* Lottie Animation */}
          {project.gif && (
            <div className="mb-4 pic">
              <DotLottieReact
                src={project.gif}
                loop
                autoplay
                style={{  height: "auto", margin: "0 auto" }}
                className="picture"
              />
            </div>
          )}

          {/* Items List */}
          <div className="row justify-content-center">
            {project.items.map((subItem, index) => (
              <div key={index} className="col-md-4 mb-4">
                <motion.div
                  className="project-item-card p-3 shadow-sm h-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <img
                    src={subItem.image}
                    alt={subItem.title}
                    className="img-fluid mb-3 rounded"
                    style={{ maxHeight: "180px", objectFit: "cover", width: "100%" }}
                  />
                  <h5>{subItem.title}</h5>
                   <div className="div-inn">
                    <div
                                    className="view-more-icon d-flex justify-content-center align-items-center gap-2 mt-2"
                                    onClick={() => handleToggle(subItem)}
                                    style={{ cursor: "pointer" }}
                                  >
                                    <span>View More</span>
                                    <FaChevronDown />
                                  </div>
                   </div>
                </motion.div>
              </div>
            ))}
          </div>

          <button className="btn button mt-4" onClick={goingBack}>
            Back to Projects
          </button>
        </div>
      ) : (
        <p className="text-center py-5">No project details available</p>
      )}
    </div>
  );
};
