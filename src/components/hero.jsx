import food from "../assets/food.webp"
import { motion } from "framer-motion"

function Hero() {
  return (
    <section id="home" className="bg-white dark:bg-black text-black dark:text-white min-h-screen pt-32 flex flex-col md:flex-row items-center justify-between px-8 py-10 gap-10">

      {/* Texte */}
      <motion.div className="max-w-2xl" initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          
            Découvrez la 
          <span className="text-orange-500"> meilleure cuisine délicieuse</span>
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mt-6 text-lg">
          Découvrez des plats savoureux préparés avec passion et des ingrédients frais.
          Vivez une expérience culinaire inoubliable avec SavoryBite.
        </p>

        <div className="mt-8 flex gap-4">

          <button className="bg-orange-500 px-6 py-3 cursor-pointer rounded-full text-lg hover:bg-orange-600 transition">
            Commandez maintenant
          </button>

          <button className="border cursor-pointer border-black dark:border-white px-6 py-3 rounded-full text-lg hover:bg-white hover:text-black transition">
            Afficher le menu
          </button>

        </div>

      </motion.div>

      {/* Image */}
      <motion.div initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} >
        <img
          src={food}
          alt="food"
          loading="lazy"
          decoding="async"
          className="w-[450px] md:w-[550px] rounded-3xl shadow-2xl"
        />
      </motion.div>

    </section>
  )
}

export default Hero