'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ProgressManager } from '@/lib/progressManager'
import { learningPaths } from '@/data/learningPaths'
import { UserProgress } from '@/types'
import { FiAward, FiClock, FiTrendingUp, FiTarget, FiBook, FiCalendar } from 'react-icons/fi'

export default function DashboardClient() {
  const [progress, setProgress] = useState<UserProgress[]>([])
  const [stats, setStats] = useState({
    totalPaths: 0,
    completedModules: 0,
    hoursStudied: 0,
    currentStreak: 0,
  })

  useEffect(() => {
    // Cargar progreso
    const userProgress = ProgressManager.getAllProgress()
    setProgress(userProgress)

    // Calcular estadísticas
    const completedModules = userProgress.reduce(
      (acc, p) => acc + p.completedModules.length,
      0
    )

    // Estimar horas estudiadas (asumiendo 2 horas por módulo completado)
    const hoursStudied = completedModules * 2

    // Calcular racha (simplificado - en producción usarías fechas reales)
    const streak = userProgress.length > 0 ? 
      Math.floor((Date.now() - new Date(userProgress[0].startedAt).getTime()) / (1000 * 60 * 60 * 24)) : 0

    setStats({
      totalPaths: userProgress.length,
      completedModules,
      hoursStudied,
      currentStreak: Math.min(streak, 30), // Cap a 30 días para el ejemplo
    })
  }, [])

  const getPathData = (pathId: string) => {
    return learningPaths.find(p => p.id === pathId)
  }

  const calculateProgress = (pathProgress: UserProgress) => {
    const path = getPathData(pathProgress.pathId)
    if (!path) return 0
    return Math.round((pathProgress.completedModules.length / path.modules.length) * 100)
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Mi Dashboard de Aprendizaje
        </h1>
        <p className="text-gray-600 text-lg">
          Sigue tu progreso y mantén tu racha de aprendizaje activa 🔥
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Racha */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl">🔥</span>
            <FiTrendingUp className="w-6 h-6 opacity-80" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.currentStreak}</div>
          <div className="text-orange-100 text-sm">Días de racha</div>
        </div>

        {/* Horas Estudiadas */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <FiClock className="w-8 h-8" />
            <span className="text-sm bg-white/20 px-2 py-1 rounded">Total</span>
          </div>
          <div className="text-3xl font-bold mb-1">{stats.hoursStudied}h</div>
          <div className="text-blue-100 text-sm">Horas estudiadas</div>
        </div>

        {/* Módulos Completados */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <FiAward className="w-8 h-8" />
            <FiTarget className="w-6 h-6 opacity-80" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.completedModules}</div>
          <div className="text-green-100 text-sm">Módulos completados</div>
        </div>

        {/* Rutas Activas */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <FiBook className="w-8 h-8" />
            <span className="text-2xl">📚</span>
          </div>
          <div className="text-3xl font-bold mb-1">{stats.totalPaths}</div>
          <div className="text-purple-100 text-sm">Rutas en progreso</div>
        </div>
      </div>

      {/* Rutas en Progreso */}
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-200 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Tus Rutas en Progreso</h2>
          <Link
            href="/rutas"
            className="text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            Explorar más →
          </Link>
        </div>

        {progress.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aún no has empezado ninguna ruta
            </h3>
            <p className="text-gray-600 mb-6">
              ¡Explora nuestras rutas de aprendizaje y empieza tu viaje hoy!
            </p>
            <Link
              href="/rutas"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              Ver Todas las Rutas
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {progress.map((pathProgress) => {
              const path = getPathData(pathProgress.pathId)
              if (!path) return null

              const progressPercent = calculateProgress(pathProgress)
              const lastAccessed = new Date(pathProgress.lastAccessedAt).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
              })

              return (
                <Link
                  key={pathProgress.pathId}
                  href={`/rutas/${path.slug}`}
                  className="block p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all border-2 border-transparent hover:border-primary-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4 flex-grow">
                      <span className="text-4xl">{path.icon}</span>
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                          {path.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {pathProgress.completedModules.length} de {path.modules.length} módulos completados
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <FiCalendar className="w-3 h-3" />
                            <span>Última vez: {lastAccessed}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-600 mb-1">
                        {progressPercent}%
                      </div>
                      <div className="text-xs text-gray-500">Completado</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                      style={{ width: `${progressPercent}%` }}
                    >
                      {progressPercent > 10 && (
                        <span className="text-white text-xs font-bold">
                          {progressPercent}%
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>

      {/* Motivación y Tips */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Motivación */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-bold mb-3">💪 Sigue Así!</h3>
          <p className="text-indigo-100 mb-4">
            {stats.completedModules === 0 
              ? "El mejor momento para empezar es ahora. Da el primer paso hacia tu nueva carrera." 
              : stats.completedModules < 5
              ? "¡Gran comienzo! La consistencia es la clave del éxito. Intenta estudiar un poco cada día."
              : stats.completedModules < 20
              ? "¡Vas muy bien! Ya has completado varios módulos. Sigue con esa energía."
              : "¡Eres increíble! Tu dedicación es admirable. Estás cada vez más cerca de tu objetivo."}
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-sm">
            <strong>Tip del día:</strong> Los mejores desarrolladores dedican al menos 30 minutos diarios a aprender algo nuevo.
          </div>
        </div>

        {/* Próximos Pasos */}
        <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 Próximos Pasos</h3>
          <ul className="space-y-3">
            {progress.length === 0 ? (
              <>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-600">→</span>
                  <span className="text-gray-700">Elige una ruta de aprendizaje</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-600">→</span>
                  <span className="text-gray-700">Completa tu primer módulo</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-600">→</span>
                  <span className="text-gray-700">Empieza tu racha de aprendizaje</span>
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-gray-700">Has empezado tu viaje de aprendizaje</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-600">→</span>
                  <span className="text-gray-700">Continúa donde lo dejaste</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-600">→</span>
                  <span className="text-gray-700">Completa un módulo hoy</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

