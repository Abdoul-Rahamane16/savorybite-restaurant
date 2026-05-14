import { motion } from "framer-motion"

import burger from "../assets/burger.webp"
import pizza from "../assets/pizza.jfif"
import chicken from "../assets/poulet.webp"

const dishes = [
  {
    id: 1,
    name: "Burger Spécial",
    price: "6000fcfa",
    image: burger,
    description: "Délicieux burger préparé avec des ingrédients frais."
  },

  {
    id: 2,
    name: "Pizza Italienne",
    price: "9000fcfa",
    image: pizza,
    description: "Pizza croustillante avec fromage premium."
  },

  {
    id: 3,
    name: "Poulet Frit",
    price: "7500fcfa",
    image: chicken,
    description: "Poulet croustillant et savoureux."
  }
]

function PopularDishes() {
  return (

    <motion.section
      id="menu"
      className="bg-white dark:bg-black text-black dark:text-white px-8 py-20"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >

      {/* Titre */}
      <div className="text-center">

        <h2 className="text-4xl md:text-5xl font-bold">
          Nos plats
          <span className="text-orange-500"> populaires</span>
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mt-4">
          Découvrez les plats préférés de nos clients.
        </p>

      </div>

      {/* Cartes */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">

        {
          dishes.map((dish) => (

            <div
              key={dish.id}
              className="relative bg-gray-100 dark:bg-zinc-900 rounded-3xl overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 transition duration-300"
            >

              {/* Badge */}
              <div className="absolute bg-orange-500 text-white px-4 py-1 rounded-full mt-4 ml-4">
                Popular
              </div>

              {/* Image */}
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                decoding="async"
                className="w-full h-60 object-cover"
              />

              {/* Contenu */}
              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {dish.name}
                </h3>

                {/* Étoiles */}
                <div className="flex items-center gap-1 mt-2 text-orange-400">
                  ⭐ ⭐ ⭐ 
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {dish.description}
                </p>

                {/* Prix + bouton */}
                <div className="flex justify-between items-center mt-6">

                  <span className="text-orange-500 text-2xl font-bold">
                    {dish.price}
                  </span>

                  <button className="bg-orange-500 px-4 py-2 rounded-full hover:bg-orange-600 transition">
                    Commander
                  </button>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </motion.section>

  )
}

export default PopularDishes