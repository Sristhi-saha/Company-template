import { motion } from "framer-motion";
import './slider.css';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { ProjectGallery } from "./choose";

export const HowCan = () => {
  const data1 = [
    {
      sectionTitle: "How Can We Help You?",
      sectionSubtitle: "We provide cutting-edge solutions to bring your ideas to life.",
      helpOptions: [
        {
          id: 1,
          title: "Website Development",
          description: "Build responsive, high-performance websites tailored to your needs.",
          image: "/assets/images/services/website-development.png",
          link: "/services/website-development",
          icon: <i className="fa-solid fa-screwdriver-wrench"></i>
        },
        {
          id: 2,
          title: "Mobile App Development",
          description: "Made with love, our apps are designed for both iOS and Android.",
          image: "/assets/images/services/mobile-app-development.png",
          link: "/services/app-development",
          icon: <i className="fa-solid fa-heart"></i>
        },
        {
          id: 3,
          title: "UI/UX Design",
          description: "Stunning and user-friendly designs that keep users engaged.",
          image: "/assets/images/services/ui-ux-design.png",
          link: "/services/ui-ux-design",
          icon: <i className="fa-solid fa-palette"></i>
        },
        {
          id: 4,
          title: "E-commerce Solutions",
          description: "Scalable, secure online stores built with modern frameworks.",
          image: "/assets/images/services/ecommerce.png",
          link: "/services/ecommerce",
          icon: <i className="fa-solid fa-cart-shopping"></i>
        },
        {
          id: 5,
          title: "Maintenance & Support",
          description: "Keep your site or app running smoothly with ongoing support.",
          image: "/assets/images/services/maintenance.png",
          link: "/services/maintenance",
          icon: <i className="fa-solid fa-wrench"></i>
        },
        {
          id: 6,
          title: "Free Consultation",
          description: "Let’s talk! Schedule a call to discuss your project idea.",
          image: "/assets/images/services/consultation.png",
          link: "/contact",
          icon: <i className="fa-solid fa-comments"></i>
        }
      ]
    }
  ];

  return (
    <motion.div
      className="main-how-can-help"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* WHO WE ARE SECTION */}
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.p
          className="text-left testimonial-heading py-2"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Who We Are
        </motion.p>

        <h1 className="how-sub-an">
          Dedicated to building digital experiences that matter
        </h1>

        <div className="row d-flex justify-content-between align-items-center py-3">
          <div className="col-lg-6 col-md-12">
            <p className="an">
              The name <span className="orbit">'Orbital Webworks'</span> reflects our approach to web development. <span className="orbit">'Orbital'</span> signifies the idea of our work revolving around our clients' needs and adapting to the changing digital landscape. It also represents the interconnected nature of the internet, where everything is in constant motion and evolution. <span className="orbit">'Webworks'</span> emphasizes our focus on creating innovative, functional, and customized web solutions that help businesses thrive in the digital world.
            </p>
          </div>

          <div className="col-lg-6 col-md-12">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: false,amount:0.3 }}
            >
              <DotLottieReact
                src="https://lottie.host/cf20b818-9d1c-417d-85a4-5d52505bbf30/9PSsRmEVuE.lottie"
                loop
                autoplay
                style={{ width: "100%", height: "100%" }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* HOW CAN WE HELP SECTION */}
      <div className="container py-5">
        <motion.p
          className="text-center testimonial-heading py-5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{once:false,amount:0.3}}
        >
          How can we help you?
        </motion.p>

        <motion.h1
          className="text-center how-sub"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          From sleek websites to custom web solutions — tell us your vision, and we’ll bring it to life.
        </motion.h1>

        <div className="row" style={{ marginTop: "65px" }}>
          {data1[0].helpOptions.map((option, index) => (
            <motion.div
              className="col-lg-4 col-md-6 mb-5"
              key={option.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="card-how h-100 shadow-sm">
                <div className="img-in d-flex justify-content-center align-items-center">
                  <div className="img-how text-center">
                    {option.icon}
                  </div>
                </div>
                <div className="card-body my-3">
                  <p className="card-text">{option.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* PROJECT GALLERY SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once:false }}
      >
        <ProjectGallery />
      </motion.div>
    </motion.div>
  );
};
