import { useEffect, useState } from "react"
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa"

function Navbar({ darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {

    const handleScroll = () => {

      const sections = ["home", "menu", "about", "contact"]

      sections.forEach((section) => {

        const element = document.getElementById(section)

        if (element) {

          const top = element.offsetTop - 150
          const height = element.offsetHeight

          if (
            window.scrollY >= top &&
            window.scrollY < top + height
          ) {
            setActiveSection(section)
          }

        }

      })

    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }

  }, [])

  return (

    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-black text-black dark:text-white px-8 py-5 flex justify-between items-center z-50 shadow-lg">

      {/* Logo */}
      <h1 className="text-3xl font-bold text-orange-500">
        SavoryBite
      </h1>

      {/* Menu Desktop */}
      <ul className="hidden md:flex gap-8 text-lg">

        <a
          href="#home"
          className={activeSection === "home"
            ? "text-orange-500"
            : "hover:text-orange-500"}
        >
          Accueil
        </a>

        <a
          href="#menu"
          className={activeSection === "menu"
            ? "text-orange-500"
            : "hover:text-orange-500"}
        >
          Menu
        </a>

        <a
          href="#about"
          className={activeSection === "about"
            ? "text-orange-500"
            : "hover:text-orange-500"}
        >
          À propos
        </a>

        <a
          href="#contact"
          className={activeSection === "contact"
            ? "text-orange-500"
            : "hover:text-orange-500"}
        >
          Contact
        </a>

      </ul>

      {/* Actions droite */}
      <div className="flex items-center gap-4">

        {/* Bouton Dark/Light */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-2xl"
        >

          {
            darkMode
              ? <FaSun className="text-yellow-400" />
              : <FaMoon className="text-black dark:text-white" />
          }

        </button>

        {/* Bouton Desktop */}
        <button className="hidden md:block cursor-pointer bg-orange-500 px-5 py-2 rounded-full hover:bg-orange-600 transition">
          Réserver
        </button>

        {/* Icône Mobile */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Menu Mobile */}
      {
        menuOpen && (

          <div className="absolute top-20 left-0 w-full bg-zinc-900 text-white flex flex-col items-center gap-6 py-8 md:hidden">

            <a href="#home">Accueil</a>
            <a href="#menu">Menu</a>
            <a href="#about">À propos</a>
            <a href="#contact">Contact</a>

          </div>

        )
      }

    </nav>

  )
}

export default Navbar