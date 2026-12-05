import { Link } from "react-router-dom"
import { navLinks } from "../../data/generalData"
import { BsEnvelopeHeartFill, BsFillPhoneFill, BsFacebook, BsInstagram, BsTiktok } from "react-icons/bs"
import { BiSolidEditLocation } from "react-icons/bi"
export default function Footer(){
    return(
        <footer className="pb-4 pt-6 px-4 bg-secondary">
            <div className="max-w-7xl mx-auto">
                {/* header start */}
                <div className="flex flex-col justify-center items-center gap-2">
                    <h3 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-xl font-bold lg:text-2xl">LÉMOKA</h3>
                    <p className="text-base text-gray-200 text-center mb-2 max-w-md md:text-lg">Freshly baked pastries and specialty coffee.</p>
                </div>
                {/* divider */}
                <div className="h-px bg-primary w-4/5 mx-auto mb-6"></div>
                {/* header end */}
                <div className="mainContainer grid grid-cols-1 text-center mb-6 md:grid-cols-2 items-center">
                    <div className="px-4 py-2">
                        <ul className="flex flex-col gap-4">
                            {
                                navLinks.map((n,index)=>(
                                    <li key={index} className="text-primary font-bold border border-amber-400/50 rounded-xl w-4/5 max-w-xs mx-auto shadow-md shadow-amber-900/50 font-mono tracking-wider hover:bg-primary hover:text-secondary md:text-lg cursor-pointer">
                                        <Link className="block w-full py-1" to={n.path}>
                                            {n.name}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/* divider */}
                    <div className="h-px bg-primary w-4/5 mx-auto my-6 md:hidden"></div>
                    <div className="px-4 py-2 w-4/5 mx-auto">
                        <h3 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-xl font-bold mb-3 md:text-2xl">Contact</h3>
                        <ul className="flex flex-col items-start space-y-4 md:text-lg">
                            <li className="text-base text-gray-200 text-justify mb-2 flex items-center gap-4"><BiSolidEditLocation className="text-primary md:text-lg"/><span>Kamala, Kathu, Phuket</span></li>
                            <li className="text-base text-gray-200 text-justify mb-2 flex items-center gap-4"><BsFillPhoneFill className="text-primary md:text-lg"/><span>+66xxxxxxx</span></li>
                            <li className="text-base text-gray-200 text-justify mb-2 flex items-center gap-4"><BsEnvelopeHeartFill className="text-primary md:text-lg"/><span>hello@lémoka.com</span></li>
                        </ul>
                    </div>
                </div>
                {/* divider */}
                <div className="h-px bg-primary w-4/5 mx-auto mb-6"></div>
                {/* footer start */}
                <div className="socialLinks text-center mb-8">
                    <h4 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-xl font-bold mb-3 md:text-2xl md:mb-8">Social Links</h4>
                    <ul className="flex items-center gap-4 justify-center text-primary md:gap-20">
                        <li className="cursor-pointer text-2xl hover:text-amber-700 hover:-translate-y-0.5 hover:scale-105 md:text-3xl"><BsFacebook/></li>
                        <li className="cursor-pointer text-2xl hover:text-amber-700 hover:-translate-y-0.5 hover:scale-105 md:text-3xl">
                            <BsInstagram/>
                        </li>
                        <li className="cursor-pointer text-2xl hover:text-amber-700 hover:-translate-y-0.5 hover:scale-105 md:text-3xl">
                            <BsTiktok/>
                        </li>
                    </ul>
                </div>
                <div  className="text-center text-sm text-gray-400">© 2026 Lémoka Bakery & Brew.<br className="md:hidden"/> All rights reserved.</div>
            </div>
        </footer>
    )
}