import mapImg from "../assets/map.png"
export default function VisitUs(){
    return(
        <section className="bg-orange-50">
            <div className="p-8 grid grid-cols-1 gap-6 bg-orange-50 md:grid-cols-2 max-w-6xl mx-auto md:gap-12 lg:gap-20">
                <div className="header text-center md:text-left space-y-2 my-auto">
                    <p className="font-mono text-primary font-bold tracking-wider text-lg lg:text-xl">VISIT US</p>
                    <h3 className="font-serif text-primary text-shadow-2xs text-shadow-amber-800 text-2xl font-bold md:text-3xl">Find Us Near Kamala Beach</h3>
                    <p className="text-base text-gray-700 font-medium text-center mx-auto block md:text-left md:text-lg">Enjoy freshly baked pastries, handcrafted drinks, and a welcoming atmosphere just moments away from Kamala Beach.</p>
                </div>
                <div className="rounded-2xl p-8 text-center shadow-md space-y-4 shadow-amber-900">
                    <div>
                        <img src={mapImg} alt="Lémoka location map" className="min-w-full min-h-full rounded-2xl shadow-md"/>
                    </div>
                    <div>
                    <h3 className="text-xl font-bold">Kamala Beach</h3>
                    <p className="text-gray-600">Phuket, Thailand</p>
                    </div>
                    <div>
                    <p className="font-semibold">Open Daily</p>
                    <p>8:00 AM - 5:00 PM</p>
                    </div>
                    <a href="https://maps.app.goo.gl/G6zs8tzbAGT2nbjP8" className="px-6 py-3 rounded-lg bg-primary text-white font-medium cursor-pointer hover:bg-secondary hover:text-primary hover:text-shadow-2xs hover:text-shadow-amber-300 hover:shadow-md hover:shadow-primary" target="_blank" rel="noopener noreferrer">
                    Get Directions
                    </a>
                </div>
            </div>
        </section>
    )
}