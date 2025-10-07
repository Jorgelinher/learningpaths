import { Metadata } from 'next'
import { FiHeart, FiTarget, FiUsers } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Sobre Nosotros | LearningPaths',
  description: 'Conoce la historia detrás de LearningPaths y nuestra misión de democratizar la educación digital.',
}

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre LearningPaths
          </h1>
          <p className="text-xl text-blue-100">
            Organizamos el caos de internet para que puedas enfocarte en lo que importa: aprender.
          </p>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl p-8 md:p-12 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Nuestra Historia
          </h2>
          <div className="prose prose-lg text-gray-700 space-y-4">
            <p>
              LearningPaths nació de una frustración personal. Pasamos incontables horas buscando tutoriales 
              en YouTube, artículos en Medium y cursos gratuitos, solo para darnos cuenta de que estábamos más 
              perdidos que cuando empezamos.
            </p>
            <p>
              Internet está lleno de recursos educativos increíbles y completamente gratuitos. El problema no es 
              la falta de contenido, sino el <strong>exceso de información sin estructura</strong>.
            </p>
            <p>
              Así que decidimos crear lo que nos hubiera gustado tener cuando empezamos: una plataforma que 
              organiza el mejor contenido gratuito de internet en rutas de aprendizaje claras, lógicas y efectivas.
            </p>
            <p>
              No creamos contenido. No vendemos cursos. Simplemente <strong>curamos, organizamos y validamos</strong> los 
              mejores recursos que ya existen, ahorrándote semanas de búsqueda y confusión.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Nuestros Valores
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiHeart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Educación Accesible
            </h3>
            <p className="text-gray-600">
              Creemos que el conocimiento debe ser gratuito y accesible para todos, sin importar tu situación económica.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiTarget className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Calidad sobre Cantidad
            </h3>
            <p className="text-gray-600">
              No listamos todo lo que encontramos. Solo incluimos recursos que realmente valen tu tiempo.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiUsers className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Comunidad Primero
            </h3>
            <p className="text-gray-600">
              Las mejores rutas son construidas con feedback de la comunidad. Tus sugerencias nos mejoran.
            </p>
          </div>
        </div>
      </section>

      {/* Cómo nos sostenemos */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            ¿Cómo Nos Sostenemos?
          </h2>
          <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
            <p className="text-gray-700 mb-4">
              LearningPaths es <strong>100% gratuito para los estudiantes</strong>. Nos financiamos a través de:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Publicidad no intrusiva:</strong> Mostramos anuncios relevantes que no interrumpen tu aprendizaje.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Enlaces de afiliados:</strong> Si decides comprar una herramienta que recomendamos, ganamos una pequeña 
                  comisión sin costo extra para ti.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Membresía Premium opcional:</strong> Para quienes quieren apoyarnos y obtener beneficios extras 
                  (pero todo el contenido base es gratis).
                </span>
              </li>
            </ul>
            <p className="text-gray-600 text-sm mt-4">
              💡 Nuestro modelo es transparente: mientras más valor te damos, más sostenible es el proyecto.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Únete a Nuestra Comunidad
        </h2>
        <p className="text-gray-600 mb-8">
          Más de 5,000 estudiantes ya están aprendiendo con nosotros. ¿Qué esperas?
        </p>
        <a
          href="/rutas"
          className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-bold text-lg hover:bg-primary-700 transition-all transform hover:scale-105"
        >
          Explorar Rutas Gratis
        </a>
      </section>
    </div>
  )
}

