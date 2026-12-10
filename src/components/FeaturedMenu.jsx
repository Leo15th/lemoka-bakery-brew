import {menuItems} from "../data/menuData"
import { motion } from "motion/react"
import ImgCard from "./ImgCard"
export default function FeaturedMenu(){
    const featuredItems = menuItems.filter((item)=> item.featured)
    return(
        <section className="feature-menu-section py-10 px-8 bg-background">
            <div className="text-center px-4 mb-6 mx-auto space-y-2 max-w-md md:space-y-4 lg:max-w-lg lg:space-y-8 md:mb-8 lg:mb-10">
                <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay: 0.1}} className="section-label">LÉMOKA SELECTION</motion.p>
                <motion.h2 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay: 0.2}} className="section-title">Made Fresh Every Day</motion.h2>
                <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay: 0.3}} className="section-description text-center">Freshly baked pastries and specialty coffee, crafted daily with care and quality ingredients.</motion.p>
            </div>
            <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration: 0.6,delay: 0.3}} className="grid grid-cols-1 max-w-7xl mx-auto gap-7 md:grid-cols-2 lg:grid-cols-4 px-4 md:px-6">
                {featuredItems.map((item)=>(
                    <ImgCard key={item.id} item={item}/>
                ))}
            </motion.div>
        </section>
    )
}