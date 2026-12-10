import {Helmet} from "react-helmet-async"
import Hero from "../components/Hero"
import FeaturedMenu from "../components/FeaturedMenu"
import AboutPreview from "../components/AboutPreview"
import VisitUs from "../components/VisitUs"
export default function Home(){
    return(
        <>
            <Helmet>
                <link rel="canonical" href="https://lemoka-bakery-brew.vercel.app/"/>
                <title>Lémoka Bakery & Brew | Bakery & Coffee Near Kamala Beach</title>
                <meta name="description" content="Located near Kamala Beach, Lémoka Bakery & Brew offers a charming selection of fresh baked goods and artisanal coffee." />
            </Helmet>
            <Hero/>
            <FeaturedMenu/>
            <AboutPreview/>
            <VisitUs/>
        </>
    )
}