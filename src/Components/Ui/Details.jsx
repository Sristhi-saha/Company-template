import { useLocation, useNavigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { motion } from "framer-motion";

export const Details = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const project = location.state;

  return (
    <div className="main-project-details-in">
      <div className="py-1">
        <Navbar />
        <motion.div
          className="container heading-project-details text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {project?.title || "Project Details"}
        </motion.div>
      </div>

      {project ? (
        <div className=" row align-items-center text-center p-5 d-flex justify-content-center flex-wrap">
          {/* Animated Image */}
          <motion.div
            className=" col-lg-6 col-md-12 img-details"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="mb-4"
              width="100%"
            />
          </motion.div>

          {/* Animated Details */}
    <motion.div
  className="detal col-12 col-md-10 col-lg-6 px-3 px-md-4 text-start"
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6, delay: 0.5 }}
>
  {project.Technology && (
    <>
      <h5 className="mt-4">🔧 Technologies Used:</h5>
      <ul className="list-unstyled">
        {project.Technology.map((tech, index) => (
          <li key={index}>• {tech}</li>
        ))}
      </ul>
    </>
  )}

  {project.features && (
    <>
      <h5 className="mt-4">✨ Features:</h5>
      <ul className="list-unstyled">
        {project.features.map((feature, index) => (
          <li key={index}>• {feature}</li>
        ))}
      </ul>
    </>
  )}

  {project.welearnFromit && (
    <>
      <h5 className="mt-4">📘 What We Learned:</h5>
      <p>{project.welearnFromit}</p>
    </>
  )}

  {project.Challanges && (
    <>
      <h5 className="mt-4">🚧 Challenges Faced:</h5>
      <p>{project.Challanges}</p>
    </>
  )}
</motion.div>

        </div>
      ) : (
        <p className="text-center mt-5">No project details available</p>
      )}

      {/* Animated Button */}
      <motion.div
        className="pb-5"
        style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <button className="btn button mt-4" onClick={() => navigate(-1)}>
          Back to Projects
        </button>
      </motion.div>
    </div>
  );
};
