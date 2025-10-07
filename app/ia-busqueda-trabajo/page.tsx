// Página del módulo de IA para búsqueda de trabajo
import { Metadata } from 'next';
import { aiJobSearchModules } from '@/data/aiJobSearchModules';
import { FiZap, FiExternalLink, FiCheckCircle, FiStar } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'IA para Búsqueda de Trabajo | LearningPaths',
  description: 'Aprende a usar ChatGPT, Claude y otras herramientas de IA para optimizar tu CV, preparar entrevistas y encontrar trabajo. Guías completas con prompts específicos.',
  keywords: ['ia busqueda trabajo', 'chatgpt cv', 'optimizacion cv ia', 'entrevistas tecnicas ia', 'networking digital'],
};

export default function AIJobSearchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <FiZap className="w-8 h-8 mr-3" />
              <h1 className="text-4xl font-bold">IA para Búsqueda de Trabajo</h1>
            </div>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Domina ChatGPT, Claude y otras herramientas de IA para optimizar tu CV, 
              preparar entrevistas y encontrar trabajo. Guías completas con prompts específicos.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">🤖 ChatGPT</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">🧠 Claude</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">💼 LinkedIn</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">📝 CV Optimization</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-green-600 mb-2">15%</div>
            <div className="text-gray-600">Tasa de respuesta con IA</div>
            <div className="text-sm text-gray-500">vs 3% tradicional</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">5-10</div>
            <div className="text-gray-600">Entrevistas por mes</div>
            <div className="text-sm text-gray-500">vs 1-2 sin IA</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-purple-600 mb-2">50%</div>
            <div className="text-gray-600">Menos tiempo de búsqueda</div>
            <div className="text-sm text-gray-500">con estrategias de IA</div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {aiJobSearchModules.map((module) => (
            <div key={module.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              {/* Module Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {module.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {module.description}
                    </p>
                  </div>
                  <div className="flex items-center text-yellow-500">
                    <FiStar className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Module Content */}
              <div className="p-6">
                {/* Tools */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <FiZap className="w-4 h-4 mr-2" />
                    Herramientas Recomendadas
                  </h4>
                  <div className="space-y-2">
                    {module.tools.slice(0, 3).map((tool, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-900">{tool.name}</div>
                          <div className="text-sm text-gray-600">{tool.description}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs px-2 py-1 rounded ${
                            tool.isFree ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {tool.isFree ? 'Gratis' : 'Pago'}
                          </span>
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <FiExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prompts */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Prompts Específicos</h4>
                  <div className="space-y-3">
                    {module.prompts.slice(0, 2).map((prompt, index) => (
                      <div key={index} className="p-3 bg-blue-50 rounded-lg">
                        <div className="font-medium text-blue-900 mb-1">{prompt.title}</div>
                        <div className="text-sm text-blue-700 mb-2">{prompt.expectedOutput}</div>
                        <div className="text-xs text-blue-600">
                          Dificultad: {prompt.difficulty === 'beginner' ? 'Principiante' : 
                                     prompt.difficulty === 'intermediate' ? 'Intermedio' : 'Avanzado'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Examples */}
                {module.examples.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Ejemplos Prácticos</h4>
                    <div className="space-y-2">
                      {module.examples.slice(0, 1).map((example, index) => (
                        <div key={index} className="p-3 bg-green-50 rounded-lg">
                          <div className="font-medium text-green-900 mb-1">{example.title}</div>
                          <div className="text-sm text-green-700">{example.explanation}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-medium">
                    Ver Guía Completa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">¿Listo para Revolucionar tu Búsqueda de Trabajo?</h2>
          <p className="text-lg mb-6 text-green-100">
            Aprende a usar IA para optimizar tu CV, preparar entrevistas y encontrar trabajo más rápido.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/rutas"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Ver Todas las Rutas
            </a>
            <a
              href="/dashboard"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Mi Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
