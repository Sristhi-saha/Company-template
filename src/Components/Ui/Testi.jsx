
import { motion } from "framer-motion";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { data } from "../Data/tesi-data";
import "./Testimonials.css";

export const Testimonials = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="testimonial-main">
      <div className="container py-5" style={{ paddingBottom: "60px" }}>
        {/* Animated Headings */}
        <motion.p
          className="text-center testimonial-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          style={{ paddingTop: "40px" }}
        >
          What Our Clients Say
        </motion.p>

        <motion.h1
          className="text-center testimonial-sub mb-5"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ duration: 1.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          We are Feeling Very Proud For That
        </motion.h1>

        {/* Swiper Testimonials */}
        <Swiper
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination, Autoplay]}
          className="testimonial-swiper py-5"
        >
          {data.map(({ name, photo, testimonial }, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                className="card text-center p-4 shadow-md h-100"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <img
                  src={photo}
                  className="card-img-top rounded-circle mx-auto"
                  style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  alt={name}
                />
                <div className="card-body">
                  <h5 className="card-title-slid mt-3">{name}</h5>
                  <p className="card-text">{testimonial}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
