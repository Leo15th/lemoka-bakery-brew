import lemokaImg from "../assets/lemoka.webp"
import { motion } from "motion/react"
export default function AboutPreview(){
    return(
        <section className="about-preview-section px-8 py-10 bg-background-secondary">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center max-w-7xl mx-auto">
                <div className="order-2 md:order-1 md:px-4">
                    <motion.img initial={{opacity:0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.6}} src={lemokaImg} alt="Lémoka Interior Photo" loading="lazy" className="w-full aspect-video object-cover object-top rounded-2xl" />
                </div>
                <div className="text-center md:text-left space-y-2 order-1 md:order-2 md:px-4">
                    <motion.p initial={{opacity:0, y: 20}} whileInView={{opacity:1, y: 0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.2}} className="section-label">ABOUT LÉMOKA</motion.p>
                    <motion.h2 initial={{opacity:0, y: 20}} whileInView={{opacity:1, y: 0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.3}} className="section-title">A Cozy Bakery & Brew <br/>Near Kamala Beach</motion.h2>
                    <motion.p initial={{opacity:0, y: 20}} whileInView={{opacity:1, y: 0}} viewport={{once:true}} transition={{duration: 0.6,delay:0.4}} className="section-description md:text-left">Inspired by the relaxed atmosphere of Kamala Beach, Lémoka Bakery & Brew offers freshly baked pastries, specialty coffee, and a welcoming space to enjoy everyday moments.</motion.p>
                </div>
            </div>
        </section>
    )
}