import { motion } from 'framer-motion';

export const Incrad = () => {
    const cards = [
        {
            title: "Design",
            desc: "Design that speaks, engages, and elevates your brand."
        },
        {
            title: "Development",
            desc: "Clean, scalable code that powers seamless digital experiences."
        },
        {
            title: "Deployment",
            desc: "Reliable and optimized deployment for smooth performance across platforms."
        }
    ];

    return (
        <div className="container-fluid" style={{ paddingBottom: "100px" }}>
            <div className="row second">
                <motion.p className='main-heading-card text-center'
                    initial={{ y: -100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    We are Basically Focus On
                </motion.p>
                <motion.h2 className='sub-heading-card mb-4 text-center'
                    initial={{ y: -100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    We focus on delivering innovative, user-centric web solutions that blend design and functionality.
                </motion.h2>

                {cards.map((item, idx) => (
                    <motion.div className="col-lg-4 col-md-6 col-sm-12 mb-4"
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: false, amount: 0.3 }}
                        key={idx}
                    >
                        <div className="card py-4 text-center shadow-sm h-100">
                            <h5>{item.title}</h5>
                            <p>{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
