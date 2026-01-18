import { Card4 } from "./Card4";
import { motion } from "framer-motion";
import './card.css'

export const Card3 = () => {
  const descriptions = [
    "Leading software development company specializing in scalable web and mobile solutions. Trusted by global brands for high-performance applications.",
    "Experts in creating visually stunning and fast-performing websites and apps tailored to business goals.",
    "Award-winning agency known for transforming business ideas into intelligent digital products with user-centric design.",
    "Known for seamless user experiences and robust app architecture. Experts in Flutter, React Native, and Next.js.",
    "Trusted by startups and enterprises alike for delivering reliable, fast, and scalable digital solutions."
  ];

  return (
    <>
      <motion.div
        className="card4-overlap-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: -60 }}
        transition={{ duration: 0.8 }}
      >
        <Card4 />
      </motion.div>

      <div className="main-card-3 p-5">
        <div className="container">
          <div className="row">
            {/* Left Image */}
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="img-card px-3">
                <img
                  src="https://i0.wp.com/www.techquintal.com/wp-content/uploads/2022/03/Web-Hosting-for-Programmers.jpg?fit=1024%2C576&ssl=1"
                  alt="Design Support"
                  height={300}
                  style={{ borderRadius: "8px", objectFit: "cover" }}
                  className="w-100"
                />
              </div>
            </motion.div>

            {/* Right Text */}
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.h2
                className="sub-heading-card-3 "
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Stay focused on your business. Let us handle the design.
              </motion.h2>

              <motion.p
                className="card-para"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut,
                quam? Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Cupiditate, eius!
              </motion.p>

              <div className="indo-card">
                {descriptions.map((data, index) => (
                  <motion.div
                    className="single mb-3"
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: false }}
                  >
                    {data}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};
