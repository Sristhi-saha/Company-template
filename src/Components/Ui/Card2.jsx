import { motion } from 'framer-motion';
import './card.css';

export const Card = () => {
  const data = [
    {
      name: "Creative Thinking",
      description: "Creative thinking & design",
      des:"We focus on innovative design solutions that captivate and engage users.",
      color: "#07BFF4",
      borderColor: "#2196F3"
    },
    {
      name: "Pixel Perfect",
      description: "Pixel perfect design",
      des:"We ensure every detail is meticulously crafted for a flawless user experience.",
      color: "#FF8ED4",
      borderColor: "#9C27B0"
    },
    {
      name: "Affordable",
      description: "Reasonable pricing",
      des:"We offer competitive pricing without compromising on quality and time.",
      color: "#E8F5E9",
      borderColor: "#4CAF50"
    }
  ];

  return (
    <div className="card-main ">
      <motion.p className='main-heading-card text-center' initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, amount: 0.2 }} style={{ marginTop: "-15px" }}>Our Speciality</motion.p>
      <motion.h2 className="sub-heading-card text-center" initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2}}
        viewport={{ once: false, amount: 0.2 }}>Design with purpose. Code with precision.</motion.h2>
      <div className="container">
        <div className="row justify-content-center card2 py-5 px-3">
          {data.map((item, index) => (
            <div className="col-lg-3 col-md-12 col-sm-12">
            <motion.div
              key={index}
              className="card-outer"
              style={{ borderColor: item.borderColor }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="card-inner "
                style={{ backgroundColor: item.color }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <p>{item.name}</p>
                <h2>{item.description}</h2>
                <p>
                  {item.des}
                </p>
              </motion.div>
            </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
