import { Card } from "../Components/Ui/Card2"
import { Card4 } from "../Components/Ui/Card4";
import { Card3 } from "../Components/Ui/Card3"
import { Faqs } from "../Components/Ui/Faqs";
import { Navbar } from "../Components/Ui/Navbar"
import { motion } from 'framer-motion';
import Counter from "../Components/Ui/Counter";
import { Vison } from "../Components/Ui/Vison";

export const Service = ()=>{
    return(
        <>
        <div className="main-service">
            <div className="about-overlay-ser"></div>
           <div>
             <Navbar />
           </div>
            <div className="content text-center py-5">
               <motion.p className="service-main-heading"
               initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
               >We are awesome Service Provider</motion.p>
               <motion.h2 className="sub-service py-2"initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}>We value your time and trust. If we fail to deliver your project within 10 days, we’ll refund 100% of your payment — no questions asked. Your satisfaction and confidence in our commitment are our top priorities.</motion.h2>
            </div>
        </div>
        <div>
             <motion.section
                    className="countert mt-0"
                  //   initial={{ opacity: 0, y:10 }}
                  //   whileInView={{ opacity: 1, y:0}}
                  //   transition={{ duration: 0.8 }}
                  //  viewport={{ once: false, amount: 0.2 }}
                    style={{marginTop:"-70px"}}
                  >
                    <Counter />
                  </motion.section>
            <Card />
            <motion.div className=""
        initial={{ opacity: 0, x:-50 }}
        whileInView={{ opacity: 1, x:0}}
        transition={{ duration: 0.8 }}
       viewport={{ once: false, amount: 0.2 }}
>
                <Card3 />
            </motion.div>
        </div>

        </>
    )
}