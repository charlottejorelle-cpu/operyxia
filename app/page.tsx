export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-2 rounded-full bg-gray-100 text-sm font-medium">
            Automatisation & Agents IA
          </span>

          <h1 className="text-6xl font-bold mt-6 leading-tight">
            Gagnez du temps.
            <br />
            Automatisez votre business avec l'IA.
          </h1>

          <p className="text-xl text-gray-600 mt-6">
            Operyxia conçoit des agents IA capables de répondre aux clients,
            qualifier des prospects, automatiser les tâches répétitives et
            accélérer votre croissance.
          </p>

          <div className="flex gap-4 mt-10">
            <a
              href="#contact"
              className="px-6 py-4 bg-black text-white rounded-xl"
            >
              Réserver un audit gratuit
            </a>

            <a
              href="#services"
              className="px-6 py-4 border rounded-xl"
            >
              Découvrir les solutions
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-12">
          Ce que nous automatisons
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              Agents commerciaux IA
            </h3>
            <p>
              Qualification automatique des prospects et réponses instantanées.
            </p>
          </div>

          <div className="border rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              Support client IA
            </h3>
            <p>
              Assistance 24h/24 et réduction des coûts de support.
            </p>
          </div>

          <div className="border rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              Automatisation métier
            </h3>
            <p>
              Connexion de vos outils et suppression des tâches répétitives.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Passez à l'échelle avec l'IA
          </h2>

          <p className="text-xl text-gray-600 mt-4">
            Moins d'opérations manuelles. Plus de ventes. Plus de croissance.
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="text-4xl font-bold">
          Réservez votre audit gratuit
        </h2>

        <p className="mt-4 text-gray-600">
          Découvrez comment l'IA peut transformer votre activité.
        </p>

        <a
          href="mailto:contact@operyxia.com"
          className="inline-block mt-8 px-8 py-4 bg-black text-white rounded-xl"
        >
          Nous contacter
        </a>
      </section>
    </main>
  );
}