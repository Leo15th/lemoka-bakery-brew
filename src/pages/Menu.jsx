    import { useState } from "react"
    import { menuItems } from "../data/menuData"
    import {Helmet} from "react-helmet-async"
    import ImgCard from "../components/ImgCard"

    export default function Menu(){
        const [selectedCategory, setSelectedCategory] = useState("all")
        const filteredItems = selectedCategory === "all" ? menuItems : menuItems.filter((item)=> item.category === selectedCategory)
        const categories = ["all", ...new Set(menuItems.map((item)=>item.category))]
        return(
            <>
                <Helmet>
                    <link rel="canonical" href="https://lemoka-bakery-brew.vercel.app/menu"/>
                    <title>Menu | Lémoka Bakery & Brew</title>
                    <meta name="description" content="Explore the delightful menu of Lémoka Bakery & Brew, featuring freshly baked pastries, rich espresso, creamy lattes, and more. Discover the flavors that make every visit special." />
                    <meta property="og:title" content="Lémoka Bakery & Brew: cozy café & bakery near Kamala." />
                    <meta property="og:description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                    <meta property="og:site_name" content="Lémoka Bakery & Brew" />
                    <meta property="og:image" content="https://lemoka-bakery-brew.vercel.app/OG-Img.webp" />
                    <meta property="og:url" content="https://lemoka-bakery-brew.vercel.app/menu" />
                    <meta property="og:type" content="website" />
                    <meta name="twitter:card" content="summary_large_image" />
                    <meta name="twitter:title" content="Lémoka Bakery & Brew: cozy café & bakery near Kamala." />
                    <meta name="twitter:description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                    <meta name="twitter:image" content="https://lemoka-bakery-brew.vercel.app/OG-Img.webp" />
                    <meta name="twitter:image:alt" content="Lémoka Bakery & Brew café and bakery near Kamala Beach" />
                </Helmet>
                <section className="text-center space-y-2 py-10 px-10 max-w-7xl mx-auto">
                    <p className="font-mono text-primary font-bold tracking-wider text-lg lg:text-xl">LÉMOKA MENU</p>
                    <h1 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-2xl font-bold md:text-3xl">Crafted for Every Moment</h1>
                    <p className="text-base text-gray-700 font-medium text-center mx-auto block md:text-left md:text-lg">From rich espresso and creamy lattes to freshly baked pastries, explore the flavors that make every visit to Lémoka special.</p>
                </section>
                <section id="main" className="max-w-7xl mx-auto px-6">
                    <div className="categories grid grid-cols-2 gap-3 mb-6 md:grid-cols-4">
                        {categories.map((cat,index)=>(
                            <button key={index} className={`rounded-lg py-3 font-medium transition-colors cursor-pointer w-full capitalize ${selectedCategory === cat ? "bg-primary text-white" : "bg-amber-100 text-gray-700"}`} onClick={()=>setSelectedCategory(cat)}>{cat}</button>
                        ))}
                    </div>
                    <div className="menu-items grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {filteredItems.map((item)=>(
                            <ImgCard key={item.id}
                                item={item}
                            />
                        ))}
                    </div>
                </section>
            </>
        )
    }