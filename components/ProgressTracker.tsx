'use client'

import { useState, useEffect } from 'react'
import { Module } from '@/types'
import { FiCheckCircle } from 'react-icons/fi'

interface ProgressTrackerProps {
  pathId: string
  modules: Module[]
}

export default function ProgressTracker({ pathId, modules }: ProgressTrackerProps) {
  const [completedModules, setCompletedModules] = useState<string[]>([])
  
  useEffect(() => {
    // Cargar progreso del localStorage
    const saved = localStorage.getItem(`progress_${pathId}`)
    if (saved) {
      setCompletedModules(JSON.parse(saved))
    }
  }, [pathId])

  const totalModules = modules.length
  const completedCount = completedModules.length
  const progress = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-primary-200 sticky top-24">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Tu Progreso
      </h3>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Completado</span>
          <span className="font-bold text-primary-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
        <span>{completedCount} de {totalModules} módulos</span>
        <FiCheckCircle className="w-5 h-5 text-green-500" />
      </div>

      {/* CTA */}
      <button className="w-full px-4 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105">
        {progress === 0 ? 'Comenzar Ahora' : progress === 100 ? 'Obtener Certificado 🎓' : 'Continuar Aprendiendo'}
      </button>

      {progress === 100 && (
        <p className="text-xs text-center text-gray-500 mt-3">
          🎉 ¡Felicidades! Has completado la ruta
        </p>
      )}
    </div>
  )
}

