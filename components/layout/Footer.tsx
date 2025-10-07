import Link from 'next/link'
import { FiTwitter, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🎓</span>
              <span className="text-xl font-bold text-gray-900">
                LearningPaths
              </span>
            </Link>
            <p className="text-gray-600 text-sm mb-4">
              Organizamos el mejor contenido educativo gratuito de internet en rutas de aprendizaje claras y efectivas.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600">
                <FiGithub className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600">
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:hola@learningpaths.io" className="text-gray-400 hover:text-primary-600">
                <FiMail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Rutas Populares */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Rutas Populares</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/rutas/frontend-developer-completo-2025" className="text-gray-600 hover:text-primary-600 text-sm">
                  Desarrollo Frontend
                </Link>
              </li>
              <li>
                <Link href="/rutas/diseno-ui-ux-desde-cero" className="text-gray-600 hover:text-primary-600 text-sm">
                  Diseño UI/UX
                </Link>
              </li>
              <li>
                <Link href="/rutas/python-data-science-machine-learning" className="text-gray-600 hover:text-primary-600 text-sm">
                  Data Science
                </Link>
              </li>
              <li>
                <Link href="/rutas/marketing-digital-seo-completo" className="text-gray-600 hover:text-primary-600 text-sm">
                  Marketing Digital
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-primary-600 text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/guias" className="text-gray-600 hover:text-primary-600 text-sm">
                  Guías
                </Link>
              </li>
              <li>
                <Link href="/comunidad" className="text-gray-600 hover:text-primary-600 text-sm">
                  Comunidad
                </Link>
              </li>
              <li>
                <Link href="/preguntas-frecuentes" className="text-gray-600 hover:text-primary-600 text-sm">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre-nosotros" className="text-gray-600 hover:text-primary-600 text-sm">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-600 hover:text-primary-600 text-sm">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-gray-600 hover:text-primary-600 text-sm">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="text-gray-600 hover:text-primary-600 text-sm">
                  Términos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} LearningPaths. Todos los derechos reservados.
          </p>
          <p className="text-gray-600 text-sm mt-4 md:mt-0">
            Hecho con ❤️ para la comunidad de autodidactas
          </p>
        </div>
      </div>
    </footer>
  )
}

