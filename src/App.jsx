import { useEffect, useState } from "react"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import PopularDishes from "./components/PopularDishes"
import About from "./components/About"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"

function App() {

  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

  }, [darkMode])

  return (

    <div className="bg-white dark:bg-black transition duration-500">

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Hero />
      <PopularDishes />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <ScrollToTop />

    </div>

  )
}

export default App