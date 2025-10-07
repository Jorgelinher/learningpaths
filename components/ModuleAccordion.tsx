'use client'

import { useState } from 'react'
import { Module } from '@/types'
import { FiChevronDown, FiPlay, FiFileText, FiCode, FiBook, FiZap } from 'react-icons/fi'
import VideoPlayer from './VideoPlayer'
import { OriginalContentRenderer } from './OriginalContentRenderer'

interface ModuleAccordionProps {
  modules: Module[]
  pathId: string
}

export default function ModuleAccordion({ modules, pathId }: ModuleAccordionProps) {
  const [openModule, setOpenModule] = useState<string | null>(null)
  const [expandedResource, setExpandedResource] = useState<string | null>(null)

  const toggleModule = (moduleId: string) => {
    setOpenModule(openModule === moduleId ? null : moduleId)
    setExpandedResource(null)
  }

  const toggleResourcePlayer = (resourceId: string) => {
    setExpandedResource(expandedResource === resourceId ? null : resourceId)
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <FiPlay className="w-4 h-4" />
      case 'article':
        return <FiFileText className="w-4 h-4" />
      case 'interactive':
        return <FiCode className="w-4 h-4" />
      case 'original_content':
        return <FiZap className="w-4 h-4" />
      default:
        return <FiBook className="w-4 h-4" />
    }
  }

  const getLanguageBadge = (language: string, hasSubtitles?: boolean) => {
    if (language === 'es') {
      return <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium">🇪🇸 Español</span>
    }
    if (language === 'en' && hasSubtitles) {
      return <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">🇬🇧 English (subs ES)</span>
    }
    return null
  }

  return (
    <div className="space-y-3">
      {modules.map((module) => (
        <div
          key={module.id}
          className="border border-gray-200 rounded-lg overflow-hidden hover:border-primary-300 transition-colors"
        >
          {/* Module Header */}
          <button
            onClick={() => toggleModule(module.id)}
            className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start space-x-4 text-left flex-grow">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-sm">
                {module.order}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  {module.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {module.description}
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>{module.resources.length} recursos</span>
                  <span>•</span>
                  <span>{module.estimatedTime}</span>
                </div>
              </div>
            </div>
            <FiChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                openModule === module.id ? 'transform rotate-180' : ''
              }`}
            />
          </button>

          {/* Module Content */}
          {openModule === module.id && (
            <div className="bg-gray-50 p-5 border-t border-gray-200">
              <div className="space-y-4">
                {module.resources.map((resource) => (
                  <div key={resource.id}>
                    <div
                      className={`p-4 bg-white rounded-lg border-2 transition-all ${
                        expandedResource === resource.id
                          ? 'border-primary-300'
                          : 'border-transparent hover:border-primary-200'
                      }`}
                    >
                      {/* Resource Header */}
                      <div className="flex items-start space-x-3 mb-2">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                            {getResourceIcon(resource.type)}
                          </div>
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h4 className="font-semibold text-gray-900">
                              {resource.title}
                            </h4>
                            {getLanguageBadge(resource.language, resource.hasSubtitles)}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {resource.description}
                          </p>
                          <div className="flex items-center flex-wrap gap-3 text-xs text-gray-500">
                            <span className="font-medium">{resource.platform}</span>
                            <span>•</span>
                            <span>{resource.duration}</span>
                            <span>•</span>
                            <span className="text-green-600 font-medium">✓ Gratis</span>
                          </div>

                          {/* Warning if English */}
                          {resource.language === 'en' && resource.warning && (
                            <div className="mt-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                              {resource.warning}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2 mt-3">
                        {resource.type === 'video' && resource.embedEnabled && (
                          <button
                            onClick={() => toggleResourcePlayer(resource.id)}
                            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-sm font-medium flex items-center space-x-2"
                          >
                            <FiPlay className="w-4 h-4" />
                            <span>{expandedResource === resource.id ? 'Ocultar Video' : 'Ver Aquí'}</span>
                          </button>
                        )}
                        {resource.type === 'original_content' && (
                          <button
                            onClick={() => toggleResourcePlayer(resource.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium flex items-center space-x-2"
                          >
                            <FiZap className="w-4 h-4" />
                            <span>{expandedResource === resource.id ? 'Ocultar Contenido' : 'Ver Contenido'}</span>
                          </button>
                        )}
                        {resource.url && (
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
                          >
                            Ver en {resource.platform} →
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Embedded Video Player */}
                    {expandedResource === resource.id && resource.type === 'video' && resource.embedEnabled && (
                      <div className="mt-4 p-4 bg-white rounded-lg border-2 border-primary-200">
                        <VideoPlayer
                          resourceId={resource.id}
                          pathId={pathId}
                          moduleId={module.id}
                          url={resource.url}
                          title={resource.title}
                          youtubeId={resource.youtubeId}
                          onComplete={() => {
                            console.log('Video completed!')
                            // Aquí puedes agregar lógica adicional
                          }}
                        />
                      </div>
                    )}

                    {/* Original Content Renderer */}
                    {expandedResource === resource.id && resource.type === 'original_content' && resource.originalContent && (
                      <div className="mt-4">
                        <OriginalContentRenderer
                          content={resource.originalContent}
                          resourceId={resource.id}
                          onComplete={() => {
                            console.log('Original content completed!')
                            // Aquí puedes agregar lógica adicional
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Skills Covered */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">
                  Habilidades que desarrollarás:
                </p>
                <div className="flex flex-wrap gap-2">
                  {module.skillsCovered.map((skill, index) => (
                    <span
                      key={index}
                      className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

