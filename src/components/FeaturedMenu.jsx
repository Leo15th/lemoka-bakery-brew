import {menuItems} from "../data/menuData"
import ImgCard from "./ImgCard"
export default function FeaturedMenu(){
    const featuredItems = menuItems.filter((item)=> item.featured)
    return(
        <section className="feature-menu-section py-10 px-8 bg-background">
            <div className="text-center px-4 mb-6 mx-auto space-y-2 max-w-md md:space-y-4 lg:max-w-lg lg:space-y-8 md:mb-8 lg:mb-10">
                <p className="section-label">LÉMOKA SELECTION</p>
                <h2 className="section-title">Made Fresh Every Day</h2>
                <p className="section-description">Freshly baked pastries and specialty coffee, crafted daily with care and quality ingredients.</p>
            </div>
            <div className="grid grid-cols-1 max-w-7xl mx-auto gap-7 md:grid-cols-2 lg:grid-cols-4 px-4 md:px-6">
                {featuredItems.map((item)=>(
                    <ImgCard key={item.id} item={item}/>
                ))}
            </div>
        </section>
    )
}