'use client'

import { RecommendedTool } from '@/types'
import { FiExternalLink } from 'react-icons/fi'

interface AffiliateCardProps {
  tool: RecommendedTool
  onClickTracking?: () => void
}

export default function AffiliateCard({ tool, onClickTracking }: AffiliateCardProps) {
  const handleClick = () => {
    if (onClickTracking) {
      onClickTracking()
    }
    // Aquí podrías añadir tracking analytics
    console.log('Affiliate click:', tool.name)
  }

  return (
    <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg p-6 border-2 border-primary-200 hover:border-primary-400 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{tool.icon || '🛠️'}</span>
          <div>
            <h4 className="font-bold text-gray-900">{tool.name}</h4>
            <span className="text-sm font-semibold text-primary-700">{tool.price}</span>
          </div>
        </div>
      </div>
      
      <p className="text-gray-700 text-sm mb-4">
        {tool.description}
      </p>

      <a
        href={tool.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handleClick}
        className="inline-flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm"
      >
        <span>Ver Oferta</span>
        <FiExternalLink className="w-4 h-4" />
      </a>

      <p className="text-xs text-gray-500 mt-3">
        💡 Link de afiliado - Apoyamos el proyecto sin costo extra para ti
      </p>
    </div>
  )
}

