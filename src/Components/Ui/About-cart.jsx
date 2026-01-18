import './card.css'
import { motion } from 'framer-motion';
export const AboutCart = () => {
    let data = [
        {
            id: "1",
            heading: "Creativity.Discover talent",
            des: "At Orbital Webworks, creativity drives everything we do. We don’t just build websites — we uncover unique talent and transform bold ideas into digital realities that inspire and engage."
        },
        {
            id: "2",
            heading: "Technology.Expert analysis",
            des: "At Orbital Webworks, we leverage cutting-edge technology to deliver expert analysis and insights. Our team stays ahead of industry trends, ensuring your digital presence is not only current but also future-proof."
        },
        {
            id: "3",
            heading: "Discover.Explore work",
            des: "At Orbital Webworks, we believe in the power of exploration. Our team dives deep into understanding your unique needs, ensuring that every project is a true reflection of your vision and goals."
        }
    ]
    return (
        <>
            <div className="main-about-cart">
                <div className="container">
                    <motion.p className='main-heading-card text-center' initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: false, amount: 0.2 }} style={{ marginTop: "-15px" }}>Our Speciality</motion.p>
                    <motion.h2 className="sub-heading-card text-center" initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 2 }}
                        viewport={{ once: false, amount: 0.2 }}>Crafting visually stunning, high-performance websites that leave a lasting impact.</motion.h2>
                    <div className="row">
                        {data.map((data) => {
                            return (
                                <div className="main-about- col-lg-4 col-md-12 py-5">
                                    <motion.div className="con"
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 2 }}
                                        viewport={{ once: false, amount: 0.2 }}>

                                        <div className="up d-flex">
                                            <h1 style={{ fontWeight: 600 }}>{data.id}.</h1>
                                            <h4 className="py-2 px-2" style={{ fontWeight: 600 }}>{data.heading}</h4>
                                        </div>
                                        <p>{data.des}</p>
                                    </motion.div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}