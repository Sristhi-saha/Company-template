import { motion } from "framer-motion";
import { Vison } from "../Components/Ui/Vison";
import { Navbar } from "../Components/Ui/Navbar";
import { CardAbout } from "../Components/Ui/CardAbout";
import { AboutCount } from "../Components/Ui/About-counter";
import { AboutCart } from "../Components/Ui/About-cart";
import { Team } from "../Components/Ui/team";
import { Incrad } from "../Components/Ui/InCrad";



export function About() {
  return (
    <>

      <section className="main-about">
        <div className="about-overlay"></div>
        <Navbar />
        <motion.div className="content-about text-center "
         initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
        >
          <motion.p className="aboutUs-main-heading"
               initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
               >Your <span className="orbit-about">Web</span> Visionaries</motion.p>
          <motion.h2 className="sub-aboutUs"
          initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
          >Fast, reliable, and professional — we finish your project within 10 days Your project, our priority.</motion.h2>
        </motion.div>

      </section>
      <motion.div  className="countert mt-0"
        initial={{ opacity: 0, x:-50 }}
        whileInView={{ opacity: 1, x:0}}
        transition={{ duration: 0.8 }}
       viewport={{ once: false, amount: 0.2 }}> <AboutCount /></motion.div>
       <motion.div className="section"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
       viewport={{ once: false, amount: 0.2 }}><AboutCart /></motion.div>
       <Vison />
       <motion.section
        className="about-in"
      //   initial={{ opacity: 0, y: -50 }}
      //   whileInView={{ opacity: 1, y: 0 }}
      //   transition={{ duration: 0.8 }}
      //  viewport={{ once: false, amount: 0.2 }}

      >
        <Team />
          <Incrad />
        <CardAbout />
      </motion.section>
    </>
  )
}