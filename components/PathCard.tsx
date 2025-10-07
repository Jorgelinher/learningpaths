import Link from 'next/link'
import Image from 'next/image'
import { LearningPath } from '@/types'
import { FiClock, FiUsers, FiStar, FiTrendingUp } from 'react-icons/fi'

interface PathCardProps {
  path: LearningPath
}

export default function PathCard({ path }: PathCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  }

  const difficultyLabels = {
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
  }

  return (
    <Link href={`/rutas/${path.slug}`}>
      <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={path.thumbnail}
            alt={path.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {path.featured && (
            <div className="absolute top-3 right-3 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center space-x-1">
              <FiTrendingUp className="w-3 h-3" />
              <span>Popular</span>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColors[path.difficulty]}`}>
              {difficultyLabels[path.difficulty]}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-grow flex flex-col">
          {/* Icon & Category */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-2xl">{path.icon}</span>
            <span className="text-sm font-medium text-primary-600">
              {path.category.replace('-', ' ').toUpperCase()}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
            {path.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {path.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {path.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
            {path.tags.length > 3 && (
              <span className="text-xs text-gray-500">
                +{path.tags.length - 3}
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-1">
              <FiClock className="w-4 h-4" />
              <span>{path.totalDuration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiUsers className="w-4 h-4" />
              <span>{path.studentsEnrolled.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiStar className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold">{path.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

