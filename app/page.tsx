import Link from 'next/link'
import PathCard from '@/components/PathCard'
import AdBanner from '@/components/monetization/AdBanner'
import { getFeaturedPaths, categories } from '@/data/learningPaths'
import { FiSearch, FiTrendingUp, FiAward, FiZap } from 'react-icons/fi'

export default function HomePage() {
  const featuredPaths = getFeaturedPaths()

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800 text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight animate-fade-in">
              Aprende Cualquier Habilidad
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                100% Gratis
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 animate-slide-up">
              Rutas de aprendizaje curadas con los mejores recursos gratuitos de internet. 
              Sin trucos, sin muros de pago. Solo contenido de calidad organizado para tu éxito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link
                href="/rutas"
                className="px-8 py-4 bg-white text-primary-700 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Explorar Rutas Gratis 🚀
              </Link>
              <Link
                href="#categorias"
                className="px-8 py-4 bg-primary-500/30 backdrop-blur-sm border-2 border-white/50 text-white rounded-lg font-bold text-lg hover:bg-primary-500/50 transition-all"
              >
                Ver Categorías
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">10+</div>
                <div className="text-blue-200 text-sm md:text-base mt-1">Rutas Curadas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">500+</div>
                <div className="text-blue-200 text-sm md:text-base mt-1">Recursos Gratis</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">5k+</div>
                <div className="text-blue-200 text-sm md:text-base mt-1">Estudiantes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Banner Superior */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdBanner adSlot="1234567890" adFormat="horizontal" />
      </div>

      {/* Featured Paths */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Rutas Más Populares 🔥
              </h2>
              <p className="text-gray-600">
                Las rutas que más están transformando carreras ahora mismo
              </p>
            </div>
            <Link
              href="/rutas"
              className="hidden md:flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700"
            >
              <span>Ver todas</span>
              <FiTrendingUp />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPaths.map((path) => (
              <PathCard key={path.id} path={path} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              href="/rutas"
              className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700"
            >
              <span>Ver todas las rutas</span>
              <FiTrendingUp />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorias" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Explora por Categoría
            </h2>
            <p className="text-gray-600 text-lg">
              Encuentra la ruta perfecta para tu objetivo profesional
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categorias/${category.slug}`}
                className="group bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all border-2 border-transparent hover:border-primary-200"
              >
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {category.pathCount} rutas
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Banner Medio */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdBanner adSlot="0987654321" adFormat="auto" />
      </div>

      {/* Why LearningPaths Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              ¿Por Qué LearningPaths?
            </h2>
            <p className="text-gray-600 text-lg">
              No solo encontramos los recursos, los organizamos para tu éxito
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiZap className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Curación Experta
              </h3>
              <p className="text-gray-600">
                Cada recurso es verificado y evaluado por la comunidad. Solo lo mejor llega a nuestras rutas.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiSearch className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Orden Lógico
              </h3>
              <p className="text-gray-600">
                No más perderse en YouTube. Seguimos un orden probado de básico a avanzado.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Tracking de Progreso
              </h3>
              <p className="text-gray-600">
                Marca tu progreso, mantén la motivación y obtén un certificado al finalizar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            ¿Listo para Cambiar tu Vida?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Miles de personas ya están aprendiendo gratis. Únete a la comunidad hoy.
          </p>
          <Link
            href="/registro"
            className="inline-block px-10 py-4 bg-white text-primary-700 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Comenzar Ahora - Es Gratis 🎓
          </Link>
          <p className="mt-4 text-sm text-blue-200">
            No se requiere tarjeta de crédito. Acceso inmediato.
          </p>
        </div>
      </section>
    </>
  )
}

