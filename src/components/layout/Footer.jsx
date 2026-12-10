import { Link } from "react-router-dom"
import { navLinks } from "../../data/generalData"
import { BsEnvelopeHeartFill, BsFillPhoneFill, BsFacebook, BsInstagram, BsTiktok } from "react-icons/bs"
import { BiSolidEditLocation } from "react-icons/bi"
export default function Footer(){
    return(
        <footer className="pb-4 pt-6 px-4 bg-primary">
            <div className="max-w-7xl mx-auto">
                {/* header start */}
                <div className="flex flex-col justify-center items-center gap-2">
                    <p className="text-xl text-shadow-2xs text-secondary font-bold mb-6 lg:text-2xl font-heading">LÉMOKA</p>
                    <p className="hero-description">Freshly baked pastries and specialty coffee.</p>
                </div>
                {/* divider */}
                <div className="h-px bg-secondary w-4/5 mx-auto my-6"></div>
                {/* header end */}
                <div className="mainContainer grid grid-cols-1 text-center mb-6 md:grid-cols-2 items-center">
                    <div className="px-4 py-2">
                        <ul className="flex flex-col gap-4">
                            {
                                navLinks.map((n,index)=>(
                                    <li key={index} className="w-4/5 max-w-xs mx-auto shadow-md transition-all duration-300 rounded-xl font-bold text-center bg-secondary text-primary hover:-translate-y-1 hover:bg-primary hover:text-secondary-hover hover:border-2 hover:border-secondary text-base lg:text-lg">
                                        <Link className="block w-full py-1" to={n.path}>
                                            {n.name}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/* divider */}
                    <div className="h-px bg-secondary w-4/5 mx-auto my-6 md:hidden"></div>
                    <div className="px-4 py-2 w-4/5 mx-auto">
                        <h3 className="font-heading text-secondary text-shadow-md text-2xl font-bold mb-3 md:text-3xl">Contact</h3>
                        <ul className="flex flex-col items-start space-y-4 md:text-lg">
                            <li>
                                <a className="flex items-center gap-4 text-base font-body font-semibold transition-all duration-300 text-secondary tracking-wider md:text-lg hover:text-secondary-hover hover:scale-105" href="https://maps.app.goo.gl/G6zs8tzbAGT2nbjP8">
                                    <BiSolidEditLocation/>
                                    <span>Kamala, Kathu, Phuket</span>
                                </a>
                            </li>
                            <li>
                                <a className="flex items-center gap-4 text-base font-body font-semibold transition-all duration-300 text-secondary tracking-wider md:text-lg hover:text-secondary-hover hover:scale-105" href="tel:+66656507969">
                                    <BsFillPhoneFill/>
                                    <span>+66 656507969</span>
                                </a>
                            </li>
                            <li>
                                <a className="flex items-center gap-4 text-base font-body font-semibold transition-all duration-300 text-secondary tracking-wider md:text-lg hover:text-secondary-hover hover:scale-105" href="mailto:hello@lemoka.com">
                                    <BsEnvelopeHeartFill/>
                                    <span>hello@lemoka.com</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* divider */}
                <div className="h-px bg-secondary w-4/5 mx-auto mb-6"></div>
                {/* footer start */}
                <div className="socialLinks text-center mb-8">
                    <h3 className="font-heading text-secondary text-shadow-md text-2xl font-bold mb-6 md:text-3xl">Social Links</h3>
                    <ul className="flex items-center justify-center text-secondary gap-10 md:gap-20">
                        <li className="transition-all duration-300 hover:scale-125">
                            <a className="text-2xl hover:text-secondary-hover md:text-3xl" href="">
                                <BsFacebook/>
                                </a>
                        </li>
                        <li className="transition-all duration-300 hover:scale-125">
                            <a className="text-2xl hover:text-secondary-hover md:text-3xl" href="">
                                <BsInstagram/>
                                </a>
                        </li>
                        <li className="transition-all duration-300 hover:scale-125">
                            <a className="text-2xl hover:text-secondary-hover md:text-3xl" href="">
                                <BsTiktok/>
                                </a>
                        </li>
                    </ul>
                </div>
                <div  className="text-center text-sm text-secondary-hover select-none">© 2026 Lémoka Bakery & Brew.<br className="md:hidden"/> All rights reserved.</div>
            </div>
        </footer>
    )
}