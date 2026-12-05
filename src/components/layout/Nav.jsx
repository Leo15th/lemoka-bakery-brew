import { Link } from "react-router-dom"
import { useState } from "react"
import { navLinks } from "../../data/generalData"
export default function Nav(){
    const [isOpen, setIsOpen] = useState(false)
    return(
        <>
        <nav className="bg-secondary fixed w-screen z-50 flex justify-between px-8 py-2 items-center h-16 md:px-12 lg:px-16 lg:py-4">
            {/* logo */}
            <h1 className="font-serif text-3xl font-bold tracking-tight text-primary hover:scale-105 transition-colors">
                <Link to="/">Lémoka</Link>
            </h1>
            {/* hamburger icon */}
            <div className="w-7 h-7 relative cursor-pointer md:hidden" onClick={()=>setIsOpen(!isOpen)}>
                <span className={`w-7 h-0.5 bg-primary absolute transition-all duration-300 ${isOpen ? "rotate-45 top-3":"rotate-0 top-1"}`}></span>
                <span className={`w-7 h-0.5 top-3 bg-primary absolute transition-all duration-300 ${isOpen ? "translate-x-full opacity-0 pointer-events-none":"translate-x-0 opacity-100 pointer-events-auto"}`}></span>
                <span className={`w-7 h-0.5 bg-primary absolute transition-all duration-300 ${isOpen ? "-rotate-45 top-3":"rotate-0 top-5"}`}></span>
            </div>

            {/* for mobile menu */}
            <div className={`absolute top-full right-0  border-l border-b shadow-gray-600/40 shadow-lg border-gray-400/50 rounded-bl-2xl backdrop-brightness-100 bg-transparant text-primary backdrop-blur-2xl text-xl z-40 transition-all duration-300 md:hidden ${isOpen ? "translate-x-0 opacity-100 pointer-events-auto": "translate-x-full opacity-0 pointer-events-none"}`}>
                <ul className="flex flex-col font-bold px-4 space-y-4 py-3 mb-2 gap-4 items-center text-shadow-sm text-shadow-amber-800">
                    {
                        navLinks.map((n)=>(
                            <li key={n.path} className="hover:text-primary/70 transition-colors font-mono tracking-wider">
                                <Link to={n.path}>{n.name}</Link>
                            </li>
                        ))
                    }
                    <li className="hover:text-primary/70 transition-colors cursor-pointer font-mono tracking-wider">Order on Grab</li>
                </ul>
            </div>
            {/* for medium to large screen */}
            <div className="hidden md:block">
                <ul className="flex gap-6">
                    {
                        navLinks.map((n)=>(
                            <li key={n.name} className="text-primary font-medium text-lg tracking-wider hover:text-amber-700">
                                <Link to={n.path}>{n.name}</Link>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </nav>
        </>
    )
}