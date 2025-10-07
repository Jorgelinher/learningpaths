import { MetadataRoute } from 'next'
import { learningPaths, categories } from '@/data/learningPaths'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://learningpaths.io'

  // Rutas estáticas
  const routes = [
    '',
    '/rutas',
    '/categorias',
    '/sobre-nosotros',
    '/blog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Rutas de learning paths
  const pathRoutes = learningPaths.map((path) => ({
    url: `${baseUrl}/rutas/${path.slug}`,
    lastModified: new Date(path.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: path.featured ? 0.9 : 0.7,
  }))

  // Rutas de categorías
  const categoryRoutes = categories.map((category) => ({
    url: `${baseUrl}/categorias/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...routes, ...pathRoutes, ...categoryRoutes]
}

