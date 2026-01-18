import "./slider.css";
import { motion } from "framer-motion";

export const ContactUS = () => {
  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 200); // Reset after 200ms
  };
  return (
    <div className="main-contact-form py-2">
      {/* Heading */}
      <motion.div
        className="contact-heading py-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <p className="main-heading-card text-center" style={{ marginTop: "15px" }}>
          Contact Us
        </p>
        <h2 className="sub-heading-card text-center" style={{ marginTop: "-10px" }}>
          For any query feel free to contact us any time.
        </h2>
      </motion.div>

      {/* Contact Form Section */}
      <div className="container" style={{paddingBottom:"40px"}}>
        <div className="row">
          {/* Left Image */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div className="main-contact-image">
              <img
                src="https://resie.co.uk/wp-content/uploads/2022/08/Resie-mortgage-app.png"
                alt="Contact illustration"
                height={400}
                className="img-fluid"
              />
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            className="col-lg-6 contact-form"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <form className="main-contact-info">
              <div className="input-box">
                 <span>Full Name</span>
                <input type="text" required />
              </div>
              <div className="input-box">
                 <span>Email</span>
                <input type="email" required />
              </div>
              <div className="input-box">
                <span>Type your message...</span>
                <textarea rows="4" required></textarea>
              </div>
              <div className="btnn my-3 text-center">
                <motion.button
                 className={`btn ${'clicked' ? 'clicked' : ''}`}
      onClick={handleClick}
                  transition={{ duration: 0.3 }}
                  
                >
                  <h6 className="text-center m-0">Send</h6>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
