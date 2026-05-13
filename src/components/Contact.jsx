function Contact() {
  return (
    <section id="contact" className="bg-gray-100 dark:bg-zinc-950 text-black dark:text-white px-8 py-24">

      {/* Titre */}
      <div className="text-center">

        <h2 className="text-4xl md:text-5xl font-bold">
          Réservez votre
          <span className="text-orange-500"> table</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Contactez-nous pour une réservation ou une commande.
        </p>

      </div>

      {/* Formulaire */}
      <div className="max-w-4xl mx-auto mt-16 bg-gray-100 dark:bg-zinc-900 p-10 rounded-3xl shadow-2xl">

        <form className="grid md:grid-cols-2 gap-6">

          {/* Nom */}
          <input
            type="text"
            placeholder="Votre nom"
            className="bg-white dark:bg-black p-4 rounded-xl outline-none border border-zinc-700 focus:border-orange-500 text-gray-600 dark:text-gray-400"
          />

          {/* Téléphone */}
          <input
            type="text"
            placeholder="Votre téléphone"
            className="bg-white dark:bg-black p-4 rounded-xl outline-none border border-zinc-700 focus:border-orange-500 text-gray-600 dark:text-gray-400"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Votre email"
            className="bg-white dark:bg-black p-4 rounded-xl outline-none border border-zinc-700 focus:border-orange-500 text-gray-600 dark:text-gray-400"
          />

          {/* Nombre de personnes */}
          <input
            type="number"
            placeholder="Nombre de personnes"
            className="bg-white dark:bg-black p-4 rounded-xl outline-none border border-zinc-700 focus:border-orange-500 text-gray-600 dark:text-gray-400"
          />

          {/* Message */}
          <textarea
            placeholder="Votre message"
            rows="5"
            className="md:col-span-2 bg-white dark:bg-black p-4 rounded-xl outline-none border border-zinc-700 focus:border-orange-500  text-gray-600 dark:text-gray-400"
          ></textarea>

          {/* Bouton */}
          <button
            className="md:col-span-2 bg-orange-500 py-4 rounded-xl text-lg font-semibold hover:bg-orange-600 transition"
          >
            Réserver maintenant
          </button>

        </form>

      </div>

    </section>
  )
}

export default Contact