import chef from "../assets/chef.webp"
import { motion } from "framer-motion"

function About() {
    return(
        <section id="about" className="bg-gray-100 dark:bg-zinc-950 text-black dark:text-white px-8 py-24">

            <motion.div className="flex flex-col md:flex-row items-center gap-16" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>

                {/* Image */}
                <div className="flex-1">
                    <img src={chef} alt="chef" loading="lazy" decoding="async" className="rounded-3xl shadow-2xl"/>
                </div>

                {/* Texte */}
                <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                        Nous servons une cuisine de qualité avec 
                        <span className="text-orange-500"> passion</span>
                    </h2>

                    <p className="text-gray-600 dark:text-gray-400 mt-6 text-lg leading-relaxed">
                        Chez SavoryBite, nous croyons que la nourriture est bien plus
                        qu’un simple repas. Nos chefs préparent chaque plat avec passion,
                        créativité et des ingrédients frais afin d’offrir une expérience
                        culinaire unique et mémorable.
                    </p>

                    {/* Statistiques */}
                    <div className="grid grid-cols-3 gap-6 mt-6">

                        <div>
                            <h3 className="text-4xl font-bold text-orange-500">
                                10+
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Années d’expérience
                            </p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-orange-500">
                                200+
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Plats disponibles
                            </p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-orange-500">
                                5K+
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Clients satisfaits
                            </p>
                        </div>

                    </div>

                </div>
            </motion.div>
        </section>
    )
}
export default About