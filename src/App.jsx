import { Routes, Route } from "react-router-dom"
import ScrollToTop from "./components/ScrollToTop"
import Nav from "./components/layout/Nav"
import Home from "./pages/Home"
import Menu from "./pages/Menu"
import Footer from "./components/layout/Footer"
export default function App(){
  return(
    <>
      <ScrollToTop/>
      <Nav/>
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/menu" element={<Menu/>}/>
        </Routes>
      </main>
      <Footer/>
    </>
  )
}