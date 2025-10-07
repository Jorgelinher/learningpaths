import { Metadata } from 'next'
import DashboardClient from '@/components/DashboardClient'

export const metadata: Metadata = {
  title: 'Mi Dashboard | LearningPaths',
  description: 'Visualiza tu progreso y estadísticas de aprendizaje',
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DashboardClient />
      </div>
    </div>
  )
}

