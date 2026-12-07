import { Routes, Route } from "react-router-dom"
import Nav from "./components/layout/Nav"
import Home from "../public/Home"
import Menu from "./pages/Menu"
import Footer from "./components/layout/Footer"
export default function App(){
  return(
    <>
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