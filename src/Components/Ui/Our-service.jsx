import { motion } from "framer-motion";
import './slider.css'
export const OurService = () => {

  let data = [
    {
      image: "https://tse1.mm.bing.net/th/id/OIP.QL2Vau-V942fPUyk6BcYRAHaE7?w=2000&h=1331&rs=1&pid=ImgDetMain&o=7&rm=3",
      des: "We build modern, responsive websites that perform across all devices and help grow your online presence.",
    },
    {
      image: "https://static.vecteezy.com/system/resources/previews/003/514/497/original/design-studio-concept-isolated-development-of-graphics-pictures-brand-logo-people-scene-in-flat-cartoon-design-illustration-for-blogging-website-mobile-app-promotional-materials-vector.jpg",
      des: "Custom mobile applications for Android and iOS to meet your business needs and user expectations.",
    }
    , {
      image: "https://tse2.mm.bing.net/th/id/OIP.8HEGtI7afPCTtpvPd7suGgHaEr?w=705&h=446&rs=1&pid=ImgDetMain&o=7&rm=3",
      des: "Scalable web apps powered by robust backend systems and optimized frontend frameworks.",
    },// {
    //     image: "https://tse1.mm.bing.net/th/id/OIP.UjNNYK04ExJA2owep_2YIQHaEt?w=1024&h=651&rs=1&pid=ImgDetMain&o=7&rm=3",
    //     des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
    // }
    // 


  ]

  return (
    <>
      <div className="main-our-service">
        <div className="container py-5">
          <motion.p className="text-center testimonial-heading py-2" initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, }}>Our great services</motion.p>
          <motion.h1 className="text-center testimonial-sub" initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 3 }}
            viewport={{ once: true, amount: 0.3 }}
          >We provide a wide range of solutions to help your business grow with technology, creativity, and innovation.
          </motion.h1>

          <div className="row gx-4">
            {data.map((da, index) => (
              <motion.div
                key={index}
                className="col-12 col-md-6 col-lg-4 mb-4"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.div
                  className="card-service rounded shadow-sm"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="card-service-img position-relative overflow-hidden">
                    <motion.img
                      src={da.image}
                      alt="service"
                      className="service-card-inner"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div
                      className="card-overlay d-flex align-items-center justify-content-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="overlay-text text-white text-center">{da.des}</p>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}


          </div>
        </div>
      </div>
    </>
  )
}