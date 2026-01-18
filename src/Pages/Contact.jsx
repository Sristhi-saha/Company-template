import { Navbar } from "../Components/Ui/Navbar";
import { ContactUS } from "../Components/Ui/ContactFormSlide";
import { ContactCard } from "../Components/Ui/ContactCard";
import { motion } from "framer-motion";

export const Contact = () => {
  return (
    <>
      <div className="main-contact">
        <div className="py-3">
          <Navbar />
        </div>
        <motion.div
          className="content-project text-left container my-"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <p className="contact-main-heading py-1">Get In Touch With Us</p>
          <h2 className="sub-contact " style={{paddingBottom:"20px"}}>
            We always stay with our clients and respect their business. We
            deliver 100% and provide instant response to help them succeed in a
            constantly changing and challenging business world.
          </h2>
        </motion.div>
      </div>
      <motion.div>
        <ContactCard />
      </motion.div>
      <motion.div
        // initial={{ opacity: 0, y: 20 }}
        // whileInView={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.8 }}
        // viewport={{ once: false, amount: 0.2 }}
      >
        <ContactUS />
      </motion.div>
    </>
  );
};
