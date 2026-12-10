import mapImg from "../assets/map.png"
import { motion } from "motion/react"
export default function VisitUs(){
    return(
        <section className="visit-us-section bg-background px-8 py-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-6xl mx-auto md:gap-12 lg:gap-20">
                <div className="header text-center md:text-left space-y-2 my-auto">
                    <motion.p initial={{opacity:0, y: 20}} whileInView={{opacity: 1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.2}} className="section-label">VISIT US</motion.p>
                    <motion.h2 initial={{opacity:0, y: 20}} whileInView={{opacity: 1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.3}} className="section-title">Find Us Near Kamala Beach</motion.h2>
                    <motion.p initial={{opacity:0, y: 20}} whileInView={{opacity: 1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.4}} className="section-description text-center md:text-left">Enjoy freshly baked pastries, handcrafted drinks, and a welcoming atmosphere just moments away from Kamala Beach.</motion.p>
                </div>
                <motion.div initial={{opacity:0, y: 20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.6}} className="rounded-2xl p-8 text-center shadow-md space-y-4 shadow-primary">
                    <div>
                        <img src={mapImg} alt="Lémoka location map" className="w-full h-full rounded-2xl shadow-md"/>
                    </div>
                    <div>
                        <h3 className="text-xl text-title font-bold font-heading md:text-2xl mb-2 md:mb-4">Kamala Beach</h3>
                        <p className="text-description">Phuket, Thailand</p>
                    </div>
                    <div>
                        <p className="font-semibold text-text mb-2">Open Daily</p>
                        <p className="font-normal mb-8">8:00 AM - 5:00 PM</p>
                    </div>
                    <a href="https://maps.app.goo.gl/G6zs8tzbAGT2nbjP8" className="button-secondary" target="_blank" rel="noopener noreferrer">
                    Get Directions
                    </a>
                </motion.div>
            </div>
        </section>
    )
}