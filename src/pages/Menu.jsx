import { useState } from "react"
import { menuItems } from "../data/menuData"
import ImgCard from "../components/ImgCard"

export default function Menu(){
    const [selectedCategory, setSelectedCategory] = useState("all")
    const filteredItems = selectedCategory === "all" ? menuItems : menuItems.filter((item)=> item.category === selectedCategory)
    const categories = ["all", ...new Set(menuItems.map((item)=>item.category))]
    return(
        <>
            <section id="header" className="text-center space-y-2 py-10 px-10">
                <p>LÉMOKA MENU</p>
                <h1 className="text-2xl font-bold">Crafted for Every Moment</h1>
                <p>From rich espresso and creamy lattes to freshly baked pastries, explore the flavors that make every visit to Lémoka special.</p>
            </section>
            <section id="main">
                <div className="categories grid grid-cols-1 gap-3 mb-6 px-8">
                    {categories.map((cat,index)=>(
                        <button key={index} className={`rounded-lg cursor-pointer w-full ${selectedCategory === cat ? "bg-primary" : "bg-amber-200"}`} onClick={()=>setSelectedCategory(cat)}>{cat}</button>
                    ))}
                </div>
                <div className="menu-items grid grid-cols-1">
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