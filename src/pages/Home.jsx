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
                <meta property="og:title" content="Lémoka Bakery & Brew: cozy café & bakery near Kamala." />
                <meta property="og:site_name" content="Lémoka Bakery & Brew" />
                <meta property="og:description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                <meta property="og:image" content="https://lemoka-bakery-brew.vercel.app/OG-Img.jpg" />
                <meta property="og:image:type" content="image/jpeg" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:url" content="https://lemoka-bakery-brew.vercel.app/" />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Lémoka Bakery & Brew: cozy café & bakery near Kamala." />
                <meta name="twitter:description" content="Lémoka Bakery & Brew is a charming bakery located near Kamala Beach, offering a delightful selection of freshly baked goods and artisanal coffee." />
                <meta name="twitter:image" content="https://lemoka-bakery-brew.vercel.app/OG-Img.webp" />
                <meta name="twitter:image:alt" content="Lémoka Bakery & Brew café and bakery near Kamala Beach" />
            </Helmet>
            <Hero/>
            <FeaturedMenu/>
            <AboutPreview/>
            <VisitUs/>
        </>
    )
}