import { motion } from "framer-motion";
import { Testimonials } from "./Testi";

export const AboutHome = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <section className="AboutHome">
      <div className="container py-5">
        <div className="row">
          {/* Left Image Grid with animation */}
          <motion.div
            className="pinterest-images col-lg-6 col-md-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {[ 
              "https://static.vecteezy.com/system/resources/previews/012/744/791/large_2x/cute-girl-working-on-computer-cartoon-icon-illustration-people-and-technology-icon-concept-isolated-premium-flat-cartoon-style-vector.jpg",
              "https://tse3.mm.bing.net/th/id/OIP.HLzvjlYm7beYClMjxQBo7gHaE7?w=580&h=386&rs=1&pid=ImgDetMain&o=7&rm=3",
              "https://tse2.mm.bing.net/th/id/OIP.scWvMOsNXtIJX6qUotkClAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
              "https://tse4.mm.bing.net/th/id/OIP.r-1P-DQqRHXgs1h7X6lqZgHaE8?w=963&h=642&rs=1&pid=ImgDetMain&o=7&rm=3",
            ].map((src, index) => (
              <motion.div
                key={index}
                className="box"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <img src={src} alt={`About image ${index + 1}`} />
              </motion.div>
            ))}
          </motion.div>

          {/* Right Text with staggered animation */}
          <motion.div
            className="heading col-lg-6 col-md-12"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div className="short" variants={item}>
              Why-choose-us
            </motion.div>

            <div className="details">
              <motion.h2 variants={item}>
                One of the fastest way to gain business success
              </motion.h2>
              <motion.p variants={item}>
                Whether you're launching your first website, revamping an old one,
                or looking for custom web solutions,{" "}
                <span className="orbit">Orbital Webworks</span> is here to elevate
                your digital presence.
                <br />
                Let us know what you're looking for — from design to deployment,
                we've got you covered.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Testimonials section below */}
      <Testimonials />
    </section>
  );
};
