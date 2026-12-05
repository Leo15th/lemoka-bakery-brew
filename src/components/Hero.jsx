import heroImg from "../assets/hero-img.webp"
import { Link } from "react-router-dom"
export default function Hero(){
    return(
        <section className="hero relative min-h-[calc(100vh-64px)] px-8 py-10 flex justify-center pt-24">
            {/* overlay background */}
            <div className="absolute inset-0 z-30 bg-black/40"></div>
            {/* text div */}
            <div className="relative z-40 space-y-2 px-4 text-center max-w-lg md:space-y-8 lg:max-w-lg lg:space-y-12">
                {/* sub heading */}
                <span className="font-mono text-gray-200 text-md block lg:text-lg tracking-widest">KAMALA BEACH  •  PHUKET</span>
                {/* main heading */}
                <h2 className="text-2xl text-shadow-2xs text-shadow-secondary font-serif text-primary font-bold mb-6 lg:text-3xl">Freshly Roasted Thai Coffee & Homemade Cakes in Kamala</h2>
                {/* description */}
                <p className="text-md text-gray-200 text-center mb-8 mx-auto lg:text-lg">Freshly baked pastries, specialty coffee, and a warm café experience near Kamala Beach.</p>
                
                {/*cta btns */}
                <div className="grid mx-auto max-w-xs w-full grid-cols-1 gap-4">
                    <Link to="/menu" className="px-4 py-2 w-full rounded-xl font-bold text-center shadow-primary shadow-sm bg-secondary/80 backdrop-blur-lg text-primary hover:-translate-y-1 hover:bg-emerald-900 text-md lg:text-lg">Explore Menu</Link>
                    <button className="px-4 cursor-pointer py-2 w-full rounded-xl font-bold shadow-secondary shadow-sm border backdrop-blur-xs text-primary text-md hover:bg-primary hover:text-secondary hover:-translate-y-1 md:hidden">Order on Grab</button>
                </div>
            </div>
            {/* img div */}
            <div className="absolute inset-0 z-20">
                <img src={heroImg} alt="" className="w-full h-full object-cover"/>
            </div>
        </section>
    )
}