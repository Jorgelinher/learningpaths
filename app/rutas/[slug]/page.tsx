import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Metadata } from 'next'
import { getPathBySlug, learningPaths } from '@/data/learningPaths'
import AdBanner from '@/components/monetization/AdBanner'
import AffiliateCard from '@/components/monetization/AffiliateCard'
import ProgressTracker from '@/components/ProgressTracker'
import ModuleAccordion from '@/components/ModuleAccordion'
import { FiClock, FiUsers, FiStar, FiCheckCircle, FiTarget } from 'react-icons/fi'

interface PathPageProps {
  params: {
    slug: string
  }
}

// Generate static params para SSG
export async function generateStaticParams() {
  return learningPaths.map((path) => ({
    slug: path.slug,
  }))
}

// Generate metadata dinámico
export async function generateMetadata({ params }: PathPageProps): Promise<Metadata> {
  const path = getPathBySlug(params.slug)
  
  if (!path) {
    return {
      title: 'Ruta no encontrada',
    }
  }

  return {
    title: `${path.title} | LearningPaths`,
    description: path.fullDescription,
    keywords: path.keywords,
    openGraph: {
      title: path.metaTitle || path.title,
      description: path.metaDescription || path.fullDescription,
      images: [path.thumbnail],
      type: 'article',
    },
  }
}

export default function PathDetailPage({ params }: PathPageProps) {
  const path = getPathBySlug(params.slug)

  if (!path) {
    notFound()
  }

  const difficultyLabels = {
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-purple-600 text-white pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-4xl">{path.icon}</span>
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                  {difficultyLabels[path.difficulty]}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {path.title}
              </h1>
              
              <p className="text-xl text-blue-100 mb-6">
                {path.fullDescription}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center space-x-2">
                  <FiClock className="w-5 h-5" />
                  <span>{path.totalDuration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiUsers className="w-5 h-5" />
                  <span>{path.studentsEnrolled.toLocaleString()} estudiantes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiStar className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                  <span className="font-semibold">{path.rating} / 5</span>
                </div>
              </div>

              <button className="px-8 py-4 bg-white text-primary-700 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
                Comenzar Ahora 🚀
              </button>
            </div>

            {/* Image */}
            <div className="relative h-80 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={path.thumbnail}
                alt={path.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* What You'll Learn */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <FiTarget className="text-primary-600" />
                <span>Lo que Lograrás</span>
              </h2>
              <ul className="space-y-3">
                {path.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <FiCheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ad Banner */}
            <AdBanner adSlot="3333333333" adFormat="horizontal" />

            {/* Modules */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Contenido del Curso
              </h2>
              <p className="text-gray-600 mb-6">
                {path.modules.length} módulos · {path.totalDuration} de contenido
              </p>
              <ModuleAccordion modules={path.modules} pathId={path.id} />
            </div>

            {/* Prerequisites */}
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Requisitos Previos
              </h2>
              <ul className="space-y-2">
                {path.prerequisites.map((prereq, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-600">•</span>
                    <span className="text-gray-700">{prereq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Progress Card (si el usuario está registrado) */}
            <ProgressTracker pathId={path.id} modules={path.modules} />

            {/* Ad Sidebar */}
            <AdBanner adSlot="4444444444" adFormat="vertical" className="sticky top-24" />

            {/* Recommended Tools */}
            {path.recommendedTools && path.recommendedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">
                  🛠️ Herramientas Recomendadas
                </h3>
                {path.recommendedTools.map((tool, index) => (
                  <AffiliateCard key={index} tool={tool} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Ad */}
        <div className="my-12">
          <AdBanner adSlot="5555555555" adFormat="horizontal" />
        </div>
      </div>
    </div>
  )
}

