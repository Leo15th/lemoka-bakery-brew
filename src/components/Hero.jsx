import { Link } from "react-router-dom"
import { motion } from "motion/react"
export default function Hero(){
    return(
        <section className="hero-section relative min-h-[calc(100vh-64px)] px-8 py-10 flex justify-center pt-24">
            {/* overlay background */}
            <div className="absolute inset-0 z-30 bg-black/40"></div>
            {/* text div */}
            <div className="relative z-40 space-y-2 px-4 text-center max-w-lg md:space-y-8 lg:max-w-lg lg:space-y-12">
                {/* sub heading */}
                <motion.p initial={{opacity: 0, y: 20}} animate={{opacity:1, y: 0}} transition={{delay: 0,duration: 0.6}} className="hero-label block mb-5">KAMALA BEACH  •  PHUKET</motion.p>
                {/* main heading */}
                <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y: 0}} transition={{delay: 0.15,duration: 0.6}} className="hero-title">Freshly Roasted Thai Coffee & Homemade Cakes in Kamala</motion.h1>
                {/* description */}
                <motion.p initial={{opacity:0, y:20}} animate={{opacity:1, y: 0}} transition={{delay: 0.3,duration: 0.6}} className="hero-description">Freshly baked pastries, specialty coffee, and a warm café experience near Kamala Beach.</motion.p>
                
                {/*cta btns */}
                <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y: 0}} transition={{delay: 0.45,duration: 0.6}} className="grid mx-auto max-w-xs w-full grid-cols-1 gap-4 mt-6">
                    <Link to="/menu" className="button-primary">Explore Menu</Link>
                    <a href="https://app.grab.com/s/ee44AlFP" className="button-secondary md:hidden" target="_blank" rel="noopener noreferrer">Order on Grab</a>
                </motion.div>
            </div>
            {/* img div */}
            <div className="absolute inset-0 z-20">
                <img src="/hero-img.webp" alt="Hero Image for Lémoka" className="w-full h-full object-cover" fetchPriority="high"/>
            </div>
        </section>
    )
}