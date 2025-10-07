'use client'

import { useState, useEffect } from 'react'
import { FiGlobe } from 'react-icons/fi'

interface LanguageFilterProps {
  onFilterChange: (filter: 'all' | 'es' | 'es-priority') => void
}

export default function LanguageFilter({ onFilterChange }: LanguageFilterProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'es' | 'es-priority'>('all')

  useEffect(() => {
    // Cargar preferencia guardada
    const saved = localStorage.getItem('languageFilter')
    if (saved) {
      setSelectedFilter(saved as 'all' | 'es' | 'es-priority')
    }
  }, [])

  const handleFilterChange = (filter: 'all' | 'es' | 'es-priority') => {
    setSelectedFilter(filter)
    localStorage.setItem('languageFilter', filter)
    onFilterChange(filter)
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <FiGlobe className="w-5 h-5 text-primary-600" />
        <h3 className="font-semibold text-gray-900">Preferencia de Idioma</h3>
      </div>

      <div className="space-y-3">
        <label className="flex items-start space-x-3 cursor-pointer group">
          <input
            type="radio"
            name="language"
            value="all"
            checked={selectedFilter === 'all'}
            onChange={() => handleFilterChange('all')}
            className="mt-1 w-4 h-4 text-primary-600"
          />
          <div>
            <div className="font-medium text-gray-900 group-hover:text-primary-600">
              Todo el contenido
            </div>
            <div className="text-sm text-gray-600">
              Español e inglés con subtítulos
            </div>
          </div>
        </label>

        <label className="flex items-start space-x-3 cursor-pointer group">
          <input
            type="radio"
            name="language"
            value="es-priority"
            checked={selectedFilter === 'es-priority'}
            onChange={() => handleFilterChange('es-priority')}
            className="mt-1 w-4 h-4 text-primary-600"
          />
          <div>
            <div className="font-medium text-gray-900 group-hover:text-primary-600">
              🇪🇸 Priorizar español
            </div>
            <div className="text-sm text-gray-600">
              Mostrar primero contenido en español
            </div>
          </div>
        </label>

        <label className="flex items-start space-x-3 cursor-pointer group">
          <input
            type="radio"
            name="language"
            value="es"
            checked={selectedFilter === 'es'}
            onChange={() => handleFilterChange('es')}
            className="mt-1 w-4 h-4 text-primary-600"
          />
          <div>
            <div className="font-medium text-gray-900 group-hover:text-primary-600">
              🇪🇸 Solo español
            </div>
            <div className="text-sm text-gray-600">
              Ocultar contenido en inglés
            </div>
          </div>
        </label>
      </div>

      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-blue-800">
          💡 <strong>Nota:</strong> Todo el contenido en inglés que mostramos tiene subtítulos en español de alta calidad.
        </p>
      </div>
    </div>
  )
}

