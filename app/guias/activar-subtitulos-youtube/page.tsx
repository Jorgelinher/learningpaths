import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowLeft } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Cómo Activar Subtítulos en YouTube | LearningPaths',
  description: 'Guía paso a paso para activar subtítulos en español en videos de YouTube',
}

export default function SubtitulosGuiaPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/rutas"
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Volver a Rutas</span>
        </Link>

        {/* Header */}
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            📺 Cómo Activar Subtítulos en YouTube
          </h1>
          <p className="text-lg text-gray-600">
            Guía paso a paso para activar subtítulos en español y aprovechar al máximo los recursos en inglés
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 prose prose-lg max-w-none">
          <h2>¿Por qué usar subtítulos?</h2>
          <p>
            Muchos de los mejores recursos educativos en tecnología están en inglés. Sin embargo, la mayoría tienen 
            subtítulos en español de alta calidad. Esto te permite:
          </p>
          <ul>
            <li>Acceder al mejor contenido educativo del mundo</li>
            <li>Aprender el vocabulario técnico en inglés (esencial para tu carrera)</li>
            <li>Entender completamente el contenido gracias a los subtítulos</li>
          </ul>

          <h2>Paso 1: Identifica el botón de subtítulos</h2>
          <div className="bg-gray-100 p-6 rounded-lg my-6">
            <p className="font-semibold mb-2">En la barra de control del video, busca el ícono "CC" o "Subtítulos"</p>
            <div className="bg-white p-4 rounded border-2 border-gray-300 text-center">
              <span className="text-4xl">📝</span>
              <p className="mt-2 text-sm text-gray-600">Botón "CC" (Closed Captions)</p>
            </div>
          </div>

          <h2>Paso 2: Activa los subtítulos</h2>
          <ol>
            <li>Haz click en el botón "CC" en la barra de control del video</li>
            <li>Si no aparecen automáticamente, haz click en el ícono de configuración (⚙️)</li>
            <li>Selecciona "Subtítulos"</li>
            <li>Elige "Español" de la lista de idiomas disponibles</li>
          </ol>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-6">
            <p className="font-semibold text-blue-900 mb-2">💡 Tip Pro:</p>
            <p className="text-blue-800">
              La mayoría de los videos en YouTube tienen subtítulos automáticos. Aunque no son perfectos, 
              ayudan mucho a seguir el contenido. Los videos que recomendamos tienen subtítulos de alta calidad.
            </p>
          </div>

          <h2>Paso 3: Ajusta el tamaño y estilo (opcional)</h2>
          <p>Para mejorar la lectura, puedes personalizar los subtítulos:</p>
          <ol>
            <li>Haz click en el ícono de configuración (⚙️)</li>
            <li>Selecciona "Subtítulos" → "Opciones"</li>
            <li>Ajusta:
              <ul>
                <li>Tamaño de fuente (recomendado: 150% o más grande)</li>
                <li>Color de fondo (recomendado: negro con 75% opacidad)</li>
                <li>Estilo de fuente</li>
              </ul>
            </li>
          </ol>

          <h2>Atajos de Teclado Útiles</h2>
          <div className="grid md:grid-cols-2 gap-4 my-6">
            <div className="bg-gray-100 p-4 rounded">
              <div className="font-mono font-bold text-lg text-primary-600">C</div>
              <p className="text-sm text-gray-700">Activar/desactivar subtítulos</p>
            </div>
            <div className="bg-gray-100 p-4 rounded">
              <div className="font-mono font-bold text-lg text-primary-600">Espacio</div>
              <p className="text-sm text-gray-700">Pausar/reproducir video</p>
            </div>
            <div className="bg-gray-100 p-4 rounded">
              <div className="font-mono font-bold text-lg text-primary-600">←/→</div>
              <p className="text-sm text-gray-700">Retroceder/adelantar 5 segundos</p>
            </div>
            <div className="bg-gray-100 p-4 rounded">
              <div className="font-mono font-bold text-lg text-primary-600">J/L</div>
              <p className="text-sm text-gray-700">Retroceder/adelantar 10 segundos</p>
            </div>
          </div>

          <h2>Si no hay subtítulos en español</h2>
          <p>
            Algunos videos muy nuevos o especializados pueden no tener subtítulos en español todavía. En ese caso:
          </p>
          <ul>
            <li>Activa los subtítulos automáticos en inglés (ayudan a seguir el audio)</li>
            <li>Usa la velocidad de reproducción más lenta (0.75x) en configuración</li>
            <li>Pausa frecuentemente y toma notas</li>
            <li>Busca el mismo tema en español en nuestra plataforma</li>
          </ul>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6">
            <p className="font-semibold text-green-900 mb-2">✅ Importante:</p>
            <p className="text-green-800">
              Solo incluimos videos en inglés si tienen subtítulos en español de buena calidad O si son 
              absolutamente esenciales y no existe alternativa en español. Tu aprendizaje es nuestra prioridad.
            </p>
          </div>

          <h2>¿Necesitas ayuda?</h2>
          <p>
            Si tienes problemas activando los subtítulos o encuentras un video sin subtítulos en español, 
            contáctanos a <a href="mailto:hola@learningpaths.io" className="text-primary-600 hover:text-primary-700">hola@learningpaths.io</a> y 
            te ayudaremos a encontrar una alternativa.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-8 bg-primary-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">¿Listo para aprender?</h3>
          <p className="text-blue-100 mb-6">
            Ahora que sabes cómo activar los subtítulos, explora nuestras rutas de aprendizaje.
          </p>
          <Link
            href="/rutas"
            className="inline-block px-8 py-4 bg-white text-primary-700 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Ver Todas las Rutas →
          </Link>
        </div>
      </div>
    </div>
  )
}

