import { AboutHome } from "../Components/Ui/About-home";
import { Testimonials } from "../Components/Ui/Testi";
import Counter from "../Components/Ui/Counter";
import { Navbar } from "../Components/Ui/Navbar";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { HowCan } from "../Components/Ui/HowCan";
import { OurService } from "../Components/Ui/Our-service";
import { Attach } from "../Components/Ui/Attach";
import { Technology } from "../Components/Ui/Techonology";
import { Faqs } from "../Components/Ui/Faqs";
import { ProjectGallery } from "../Components/Ui/choose";

export const Home = () => {
  const navigate = useNavigate()
  function goToContact() {
    navigate(`/Contact-us`)
  }

  return (
    <>
      <section className="hero-container parallax-hero">
        <Navbar />
        {/* Hero Video */}
        {/* <div className="video">
            <video autoPlay loop muted className="hero-video" src="/video22.mp4">
              <source src="/video22.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="hero-overlay"></div> */}

        <motion.div
          className="hero-content py-4"
          // initial={{ opacity: 0, y: 50 }}
          // animate={{ opacity: 1, y: 0 }}
          // transition={{ duration: 1 }}
          // viewport={{ once: false, amount: 0.2 }}

        >
          <motion.h1
      className="hero-heading gradient-text py-3"
      data-text="Innovation Starts at Orbital Webworks and Ends with Success"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className=" floating-orb" style={{left:"10%",top:"10%"}}></div>
      <div className=" floating-orb" style={{left:"30%",top:"60%"}}></div>
      <div className=" floating-orb" style={{left:"55%",top:"10%"}}></div>
      <div className=" floating-orb" style={{left:"60%",top:"10%"}}></div>

      <span className="shimmer">
        Innovation Starts at{' '}
        <span className="inline-logo">
          <img
            src="/orbital-webworks.png"
            alt="Orbital Webworks"
            height={120}
            className="orbital-logo"
          />
        </span>{' '}
        and Ends with Success
      </span>
    </motion.h1>
          {/* <span className="hero-banner" style={{ textAlign: "center", padding: "2rem", display: "inline-block" }}>
            <h2 style={{ textAlign: "center" }}>
              Transforming Ideas
              <img src="/orbital-webworks.png" alt="Orbital Webworks Logo" style={{ height: "40px", verticalAlign: "middle", margin: "0 10px" }} />
              Into Digital Reality
            </h2>
          </span> */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: false, amount: 0.2 }}
            className="hero-description-p"
          >
            {/* We design, develop, and deliver innovative digital solutions that elevate brands and engage users. */}
            {/* The name <span className="orbit">Orbital Webworks</span> reflects our approach to web development. <span className="orbit">'Orbital'</span> signifies the idea of our work revolving around our client's needs and adapting to the changing digital landscape. It also represents the interconnected nature of the internet, where everything is in constant motion and evolution. <span className="orbit">'Webworks'</span> emphasizes our focus on creating innovative, functional, and customized web solutions that help businesses thrive in the digital world. */}
            <div className="orbit-ring">
  <img src="/01.png" alt="Orbit ring" />
</div>
          </motion.p>

          <motion.div
            className="buttons py-1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <button aria-label="Engage To Us" className="my-2" onClick={() => {
              goToContact()
            }}>
              <span>Let's Connect</span>
            </button>
          </motion.div>
        </motion.div>
      </section>
        <div className="">
        <Technology />
      </div>

      {/* <div className="">
        <ProjectGallery />
      </div> */}
     
      <motion.section
        className="about-in"
      //   initial={{ opacity: 0,}}
      //   whileInView={{ opacity: 1 }}
      //   transition={{ duration: 0.8 }}
      //  viewport={{ once: false, amount: 0.2 }}

      >
        <HowCan />
        {/* <div className="">
        <ProjectGallery />
      </div> */}
        {/* <OurService /> */}
      </motion.section>
      {/*  */}
      <div className="attach">
        <Attach />
      </div>
      <AboutHome />


      <motion.section
        className="testimonials-home"
      // initial={{ opacity: 0,}}
      // whileInView={{ opacity: 1,}}
      // transition={{ duration: 0.8 }}
      // viewport={{ once: false, amount: 0.2 }}

      >
        {/* <Testimonials /> */}
        <Faqs />
      </motion.section>
    </>
  );
};
