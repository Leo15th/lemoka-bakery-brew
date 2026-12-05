import {menuItems} from "../data/menuData"
import ImgCard from "./ImgCard"
export default function FeaturedMenu(){
    const featuredItems = menuItems.filter((item)=> item.featured)
    return(
        <section className="py-12 px-4 bg-orange-50">
            <div className="text-center px-4 mb-6 mx-auto space-y-2 max-w-md md:space-y-4 lg:max-w-lg lg:space-y-8 md:mb-8 lg:mb-10">
                <p className="font-mono text-primary font-bold tracking-wider text-lg lg:text-xl">LÉMOKA SELECTION</p>
                <h3 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-2xl font-bold md:text-3xl">Made Fresh Every Day</h3>
                <p className="text-md text-gray-700 font-medium text-center mx-auto block md:text-center md:text-lg">Freshly baked pastries and specialty coffee, crafted daily with care and quality ingredients.</p>
            </div>
            <div className="grid grid-cols-1 max-w-7xl mx-auto gap-7 md:grid-cols-2 lg:grid-cols-4 px-4 md:px-6">
                {featuredItems.map((item)=>(
                    <ImgCard key={item.id} item={item}/>
                ))}
            </div>
        </section>
    )
}