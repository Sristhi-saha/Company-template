import { Navbar } from "../Components/Ui/Navbar"
import { ProjectSlider } from "../Components/Ui/Project-slider"
import { Card5 } from "../Components/Ui/Card5"
import { Technology } from "../Components/Ui/Techonology"
import { motion } from "framer-motion";

export const Project = () => {
    return (
        <>
            <div className="project-main ">

                <div className="py-3">
                    <Navbar />
                </div>
                <div className="content-project text-left">
                    <motion.p className="project-main-heading"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 2 }}
                        viewport={{ once: false, amount: 0.2 }}
                    >Crafting Digital Products That Inspire and Deliver Results </motion.p>
                    <motion.h2 className="sub-project"
                     initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 2 }}
                        viewport={{ once: false, amount: 0.2 }}
                    >We support our clients with dedication, fast responses, and reliable delivery to help them thrive in a changing business world.</motion.h2>
                </div>
            </div>
            <div className="" style={{marginTop:"-20px"}}>
                <Technology />
            </div>
            <div className="">
                <Card5 />
            </div>
            <div className="">
                
            </div>
        </>
    )
}