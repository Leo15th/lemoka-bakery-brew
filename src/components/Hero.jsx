import { Link } from "react-router-dom"
export default function Hero(){
    return(
        <section className="hero-section relative min-h-[calc(100vh-64px)] px-8 py-10 flex justify-center pt-24">
            {/* overlay background */}
            <div className="absolute inset-0 z-30 bg-black/40"></div>
            {/* text div */}
            <div className="relative z-40 space-y-2 px-4 text-center max-w-lg md:space-y-8 lg:max-w-lg lg:space-y-12">
                {/* sub heading */}
                <span className="hero-label block mb-5">KAMALA BEACH  •  PHUKET</span>
                {/* main heading */}
                <h1 className="hero-title">Freshly Roasted Thai Coffee & Homemade Cakes in Kamala</h1>
                {/* description */}
                <p className="hero-description">Freshly baked pastries, specialty coffee, and a warm café experience near Kamala Beach.</p>
                
                {/*cta btns */}
                <div className="grid mx-auto max-w-xs w-full grid-cols-1 gap-4 mt-6">
                    <Link to="/menu" className="button-primary">Explore Menu</Link>
                    <a href="https://app.grab.com/s/ee44AlFP" className="button-secondary md:hidden" target="_blank" rel="noopener noreferrer">Order on Grab</a>
                </div>
            </div>
            {/* img div */}
            <div className="absolute inset-0 z-20">
                <img src="/hero-img.webp" alt="Hero Image for Lémoka" className="w-full h-full object-cover" fetchPriority="high"/>
            </div>
        </section>
    )
}