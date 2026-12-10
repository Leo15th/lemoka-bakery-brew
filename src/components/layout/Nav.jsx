import { Link } from "react-router-dom"
import { useState } from "react"
import { navLinks } from "../../data/generalData"
export default function Nav(){
    const [isOpen, setIsOpen] = useState(false)
    return(
        <>
        <nav className="bg-primary fixed w-screen z-50 flex justify-between px-8 py-2 items-center h-16 md:px-12 lg:px-16 lg:py-4">
            {/* logo */}
            <Link to="/" className="font-heading font-bold text-secondary text-3xl tracking-tight transition-all duration-300 hover:scale-110">Lémoka</Link>
            {/* hamburger icon */}
            <button type="button" aria-label="Open Menu" aria-expanded={isOpen} className="w-7 h-7 relative cursor-pointer md:hidden"  onClick={()=>setIsOpen(!isOpen)}>
                <span className={`w-7 h-0.5 bg-secondary absolute transition-all duration-300 ${isOpen ? "rotate-45 top-3":"rotate-0 top-1"}`}></span>
                <span className={`w-7 h-0.5 top-3 bg-secondary absolute transition-all duration-300 ${isOpen ? "translate-x-full opacity-0 pointer-events-none":"translate-x-0 opacity-100 pointer-events-auto"}`}></span>
                <span className={`w-7 h-0.5 bg-secondary absolute transition-all duration-300 ${isOpen ? "-rotate-45 top-3":"rotate-0 top-5"}`}></span>
            </button>

            {/* for mobile menu */}
            <div className={`absolute top-full right-0  border-l border-b shadow-gray-600/40 shadow-lg border-gray-400/50 rounded-bl-2xl backdrop-brightness-100 bg-primary text-secondary backdrop-blur-2xl text-xl z-40 transition-all duration-300 md:hidden ${isOpen ? "translate-x-0 opacity-100 pointer-events-auto": "translate-x-full opacity-0 pointer-events-none"}`}>
                <ul className="flex flex-col font-bold px-4 space-y-4 py-3 mb-2 gap-4 items-center">
                    {
                        navLinks.map((n)=>(
                            <li key={n.path} className="hover:text-secondary-hover transition-colors font-mono tracking-wider">
                                <Link to={n.path} onClick={()=>setIsOpen(false)}>{n.name}</Link>
                            </li>
                        ))
                    }
                    <li className="hover:text-secondary-hover transition-colors cursor-pointer font-mono tracking-wider">
                        <a href="https://app.grab.com/s/ee44AlFP" rel="noopener noreferrer" target="blank">Order on Grab</a>
                    </li>
                </ul>
            </div>
            {/* for medium to large screen */}
            <div className="hidden md:block">
                <ul className="flex gap-6">
                    {
                        navLinks.map((n)=>(
                            <li key={n.name} className="text-secondary font-medium text-lg tracking-wider hover:text-secondary-hover">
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