import lemokaImg from "../assets/lemoka.webp"
export default function AboutPreview(){
    return(
        <section className="px-8 py-10 bg-white grid grid-cols-1 gap-8 md:grid-cols-2 items-center max-w-7xl mx-auto">
            <div className="order-2 md:order-1 md:px-4">
                <img src={lemokaImg} alt="Lémoka Interior Photo" loading="lazy" className="w-full aspect-video object-cover object-top rounded-2xl" />
            </div>
            <div className="text-center md:text-left space-y-2 order-1 md:order-2 md:px-4">
                <p className="font-mono text-primary font-bold tracking-wider text-lg lg:text-xl">ABOUT LÉMOKA</p>
                <h3 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-2xl font-bold md:text-3xl">A Cozy Bakery & Brew <br/>Near Kamala Beach</h3>
                <p className="text-base text-gray-700 font-medium text-center mx-auto block md:text-left md:text-lg">Inspired by the relaxed atmosphere of Kamala Beach, Lémoka Bakery & Brew offers freshly baked pastries, specialty coffee, and a welcoming space to enjoy everyday moments.</p>
            </div>
        </section>
    )
}