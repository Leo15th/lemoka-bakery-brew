import mapImg from "../assets/map.png"
export default function VisitUs(){
    return(
        <section className="visit-us-section bg-background px-8 py-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-6xl mx-auto md:gap-12 lg:gap-20">
                <div className="header text-center md:text-left space-y-2 my-auto">
                    <p className="section-label">VISIT US</p>
                    <h2 className="section-title">Find Us Near Kamala Beach</h2>
                    <p className="section-description">Enjoy freshly baked pastries, handcrafted drinks, and a welcoming atmosphere just moments away from Kamala Beach.</p>
                </div>
                <div className="rounded-2xl p-8 text-center shadow-md space-y-4 shadow-primary">
                    <div>
                        <img src={mapImg} alt="Lémoka location map" className="min-w-full min-h-full rounded-2xl shadow-md"/>
                    </div>
                    <div>
                    <h3 className="text-xl text-title font-bold font-heading md:text-2xl mb-2 md:mb-4">Kamala Beach</h3>
                    <p className="text-description">Phuket, Thailand</p>
                    </div>
                    <div>
                    <p className="font-semibold text-text mb-2">Open Daily</p>
                    <p className="font-normal mb-8">8:00 AM - 5:00 PM</p>
                    </div>
                    <a href="https://maps.app.goo.gl/G6zs8tzbAGT2nbjP8" className="button-secondary" target="_blank" rel="noopener noreferrer">
                    Get Directions
                    </a>
                </div>
            </div>
        </section>
    )
}