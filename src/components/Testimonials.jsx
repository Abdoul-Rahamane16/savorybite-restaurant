import { motion } from "framer-motion"

function Testimonials() {
  return (
    <motion.section className="bg-white dark:bg-black text-black dark:text-white px-8 py-24" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>

      {/* Titre */}
      <div className="text-center">

        <h2 className="text-4xl md:text-5xl font-bold">
          Ce que disent nos
          <span className="text-orange-500"> clients</span>
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mt-4">
          Découvrez les avis de nos clients satisfaits.
        </p>

      </div>

      {/* Cartes */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">

        {/* Carte 1 */}
        <div className="bg-gray-100 dark:bg-zinc-900 p-8 rounded-3xl hover:scale-105 transition duration-300">

          <div className="text-orange-400 text-xl">
            ⭐ ⭐ ⭐ ⭐ ⭐
          </div>

          <p className="text-gray-600 dark:text-gray-400 mt-6 leading-relaxed">
            Une expérience incroyable ! Les plats étaient délicieux
            et le service impeccable.
          </p>

          <div className="mt-6">

            <h3 className="text-xl font-bold">
              Ulrich 
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Client fidèle
            </p>

          </div>

        </div>

        {/* Carte 2 */}
        <div className="bg-gray-100 dark:bg-zinc-900 p-8 rounded-3xl hover:scale-105 transition duration-300">

          <div className="text-orange-400 text-xl">
            ⭐ ⭐ ⭐ ⭐ ⭐
          </div>

          <p className="text-gray-600 dark:text-gray-400 mt-6 leading-relaxed">
            Le meilleur restaurant que j’ai essayé cette année.
            Je recommande fortement !
          </p>

          <div className="mt-6">

            <h3 className="text-xl font-bold">
              Mariana
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Cliente satisfaite
            </p>

          </div>

        </div>

        {/* Carte 3 */}
        <div className="bg-gray-100 dark:bg-zinc-900 p-8 rounded-3xl hover:scale-105 transition duration-300">

          <div className="text-orange-400 text-xl">
            ⭐ ⭐ ⭐ ⭐ ⭐
          </div>

          <p className="text-gray-600 dark:text-gray-400 mt-6 leading-relaxed">
            Ambiance magnifique, nourriture excellente
            et personnel très accueillant.
          </p>

          <div className="mt-6">

            <h3 className="text-xl font-bold">
              Abdoul 
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Amateur de gastronomie
            </p>

          </div>

        </div>

      </div>

    </motion.section>
  )
}

export default Testimonials