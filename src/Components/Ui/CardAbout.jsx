import './card.css';
import { motion } from "framer-motion";
import { Incrad } from './InCrad';

export const CardAbout = () => {
    return (
        <div className="main-about-card ">
            <div className="container">
                {/* Top Section */}
                <div className="row align-items-center">
                    
                    {/* Text Column with Animation */}
                    <motion.div
                        className="col-lg-6 col-md-12 mb-4"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <p className="main-heading-card">
                            Empowering Businesses with Custom Digital Solutions
                        </p>
                        <h2 className="sub-heading-card mb-3">
                            Great Design + Smart Development = Real Business Growth
                        </h2>
                        <p style={{ fontSize: "18px", lineHeight: "1.7" }}>
                            From responsive websites to cutting-edge mobile apps, we help businesses thrive in the digital space.
                            Our team combines beautiful UI with robust development to deliver solutions that are scalable, secure, and user-friendly.
                        </p>
                    </motion.div>

                    {/* Image Column with Animation */}
                    <div className="col-lg-6 col-md-12">
                        <div className="row g-3">
                            <div className="col-6">
                                <motion.img
                                    src="https://www.pxdraft.com/wrap/raino/raino/static/img/md-bg-3.jpg"
                                    alt="Design 1"
                                    className="img-fluid rounded w-100"
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    viewport={{ once: true }}
                                />
                            </div>
                            <div className="col-6">
                                <motion.img
                                    src="https://www.pxdraft.com/wrap/raino/raino/static/img/md-bg-4.jpg"
                                    alt="Design 2"
                                    className="img-fluid rounded w-100"
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    viewport={{ once: true }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
