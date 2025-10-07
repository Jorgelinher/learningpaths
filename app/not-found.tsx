import Link from 'next/link'
import { FiHome, FiSearch } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="text-8xl font-bold text-primary-600 mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Página No Encontrada
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Lo sentimos, no pudimos encontrar la página que buscas. 
          Puede que haya sido movida o eliminada.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            <FiHome className="w-5 h-5" />
            <span>Volver al Inicio</span>
          </Link>
          <Link
            href="/rutas"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-50 border-2 border-gray-200 transition"
          >
            <FiSearch className="w-5 h-5" />
            <span>Explorar Rutas</span>
          </Link>
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-bold text-gray-900 mb-2">¿Buscabas algo específico?</h3>
          <p className="text-gray-600 text-sm mb-4">
            Estas son nuestras rutas más populares:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link href="/rutas/frontend-developer-completo-2025" className="text-primary-600 hover:underline text-sm">
              Desarrollo Frontend
            </Link>
            <span className="text-gray-400">•</span>
            <Link href="/rutas/diseno-ui-ux-desde-cero" className="text-primary-600 hover:underline text-sm">
              Diseño UI/UX
            </Link>
            <span className="text-gray-400">•</span>
            <Link href="/rutas/python-data-science-machine-learning" className="text-primary-600 hover:underline text-sm">
              Data Science
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

