import PathCard from '@/components/PathCard'
import AdBanner from '@/components/monetization/AdBanner'
import { learningPaths, categories } from '@/data/learningPaths'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Todas las Rutas de Aprendizaje | LearningPaths',
  description: 'Explora todas nuestras rutas de aprendizaje gratuitas. Programación, diseño, marketing, data science y más.',
  openGraph: {
    title: 'Rutas de Aprendizaje Gratuitas',
    description: 'Descubre rutas curadas para aprender cualquier habilidad digital gratis',
  },
}

export default function RutasPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Todas las Rutas de Aprendizaje
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Explora nuestra colección completa de rutas curadas. Cada una diseñada para llevarte desde principiante hasta profesional.
          </p>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdBanner adSlot="1111111111" adFormat="horizontal" />
      </div>

      {/* Filters (futuro feature - por ahora solo visual) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium">
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className="px-4 py-2 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-100 border border-gray-200"
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Paths Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {learningPaths.map((path) => (
            <PathCard key={path.id} path={path} />
          ))}
        </div>

        {/* Ad entre contenido */}
        <div className="my-12">
          <AdBanner adSlot="2222222222" adFormat="auto" />
        </div>

        {/* CTA para agregar más */}
        <div className="mt-16 text-center bg-white rounded-xl p-12 border-2 border-dashed border-gray-300">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            ¿No encuentras lo que buscas?
          </h3>
          <p className="text-gray-600 mb-6">
            Estamos constantemente añadiendo nuevas rutas. Sugiérenos qué quieres aprender.
          </p>
          <a
            href="mailto:sugerencias@learningpaths.io?subject=Sugerencia de Nueva Ruta"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Sugerir una Ruta
          </a>
        </div>
      </section>
    </div>
  )
}

