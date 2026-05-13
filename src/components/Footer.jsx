function Footer() {
  return (
    <footer className="bg-white dark:bg-black text-black dark:text-white px-8 py-16 border-t border-zinc-800">

      <div className="grid md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>

          <h2 className="text-3xl font-bold text-orange-500">
            SavoryBite
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">
            Une expérience culinaire moderne avec des plats délicieux
            et un service de qualité.
          </p>

        </div>

        {/* Navigation */}
        <div>

          <h3 className="text-xl font-bold mb-4">
            Navigation
          </h3>

          <ul className="space-y-3 text-gray-600 dark:text-gray-400">

            <li className="hover:text-orange-500 cursor-pointer">
              Accueil
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Menu
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              À propos
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Contact
            </li>

          </ul>

        </div>

        {/* Horaires */}
        <div>

          <h3 className="text-xl font-bold mb-4">
            Horaires
          </h3>

          <ul className="space-y-3 text-gray-600 dark:text-gray-400">

            <li>Lundi - Vendredi : 9h - 22h</li>
            <li>Samedi : 10h - 23h</li>
            <li>Dimanche : Fermé</li>

          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-xl font-bold mb-4">
            Contact
          </h3>

          <ul className="space-y-3 text-gray-600 dark:text-gray-400">

            <li>+229 01 94 35 99 71</li>
            <li>contact@savorybite.com</li>
            <li>Cotonou, Bénin</li>

          </ul>

        </div>

      </div>

      {/* Bas footer */}
      <div className="border-t border-zinc-800 mt-12 pt-6 text-center text-gray-600 dark:text-gray-400">

        © 2026 SavoryBite — Tous droits réservés.

      </div>

    </footer>
  )
}

export default Footer