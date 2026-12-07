import {Helmet} from "react-helmet-async"
import Hero from "../src/components/Hero"
import FeaturedMenu from "../src/components/FeaturedMenu"
import AboutPreview from "../src/components/AboutPreview"
import VisitUs from "../src/components/VisitUs"
export default function Home(){
    return(
        <>
            <Helmet>
                <link rel="canonical" href="https://lemoka-bakery-brew.vercel.app/"/>
                <title>Lémoka Bakery & Brew | Bakery & Coffee Near Kamala Beach</title>
                <meta name="description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                <meta property="og:title" content="Lémoka Bakery & Brew" />
                <meta property="og:description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                <meta property="og:image" content="https://lemoka-bakery-brew.vercel.app/og-image.png" />
                <meta property="og:url" content="https://lemoka-bakery-brew.vercel.app/" />
                <meta property="og:type" content="website" />
            </Helmet>
            <Hero/>
            <FeaturedMenu/>
            <AboutPreview/>
            <VisitUs/>
        </>
    )
}