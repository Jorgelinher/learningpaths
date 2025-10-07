/**
 * Sistema de gestión de progreso del usuario
 * Usa LocalStorage para persistir el progreso sin necesidad de backend
 */

import { UserProgress } from '@/types'

const STORAGE_PREFIX = 'learningpaths_'

export class ProgressManager {
  /**
   * Obtiene el progreso de un usuario para una ruta específica
   */
  static getProgress(pathId: string, userId: string = 'guest'): UserProgress | null {
    if (typeof window === 'undefined') return null
    
    const key = `${STORAGE_PREFIX}progress_${userId}_${pathId}`
    const data = localStorage.getItem(key)
    
    if (!data) return null
    
    try {
      return JSON.parse(data) as UserProgress
    } catch {
      return null
    }
  }

  /**
   * Marca un módulo como completado
   */
  static completeModule(pathId: string, moduleId: string, userId: string = 'guest'): UserProgress {
    const progress = this.getProgress(pathId, userId) || {
      userId,
      pathId,
      completedModules: [],
      completedResources: [],
      startedAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString(),
      completionPercentage: 0,
    }

    if (!progress.completedModules.includes(moduleId)) {
      progress.completedModules.push(moduleId)
    }

    progress.lastAccessedAt = new Date().toISOString()

    // Guardar
    this.saveProgress(progress)

    return progress
  }

  /**
   * Marca un recurso como completado
   */
  static completeResource(
    pathId: string,
    resourceId: string,
    userId: string = 'guest'
  ): UserProgress {
    const progress = this.getProgress(pathId, userId) || {
      userId,
      pathId,
      completedModules: [],
      completedResources: [],
      startedAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString(),
      completionPercentage: 0,
    }

    if (!progress.completedResources.includes(resourceId)) {
      progress.completedResources.push(resourceId)
    }

    progress.lastAccessedAt = new Date().toISOString()

    this.saveProgress(progress)

    return progress
  }

  /**
   * Calcula el porcentaje de completitud
   */
  static calculateCompletion(
    completedModules: number,
    totalModules: number
  ): number {
    if (totalModules === 0) return 0
    return Math.round((completedModules / totalModules) * 100)
  }

  /**
   * Guarda el progreso en localStorage
   */
  private static saveProgress(progress: UserProgress): void {
    if (typeof window === 'undefined') return
    
    const key = `${STORAGE_PREFIX}progress_${progress.userId}_${progress.pathId}`
    localStorage.setItem(key, JSON.stringify(progress))

    // Trigger evento para que los componentes se actualicen
    window.dispatchEvent(
      new CustomEvent('learningpaths:progress-updated', {
        detail: { pathId: progress.pathId },
      })
    )
  }

  /**
   * Obtiene todas las rutas en progreso de un usuario
   */
  static getAllProgress(userId: string = 'guest'): UserProgress[] {
    if (typeof window === 'undefined') return []
    
    const allProgress: UserProgress[] = []
    const prefix = `${STORAGE_PREFIX}progress_${userId}_`

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(prefix)) {
        const data = localStorage.getItem(key)
        if (data) {
          try {
            allProgress.push(JSON.parse(data))
          } catch {
            // Skip invalid data
          }
        }
      }
    }

    return allProgress
  }

  /**
   * Guarda el progreso de un video específico
   */
  static saveVideoProgress(resourceId: string, progressPercent: number, userId: string = 'guest'): void {
    if (typeof window === 'undefined') return
    
    const key = `${STORAGE_PREFIX}video_${userId}_${resourceId}`
    localStorage.setItem(key, progressPercent.toString())
  }

  /**
   * Obtiene el progreso de un video
   */
  static getVideoProgress(resourceId: string, userId: string = 'guest'): number {
    if (typeof window === 'undefined') return 0
    
    const key = `${STORAGE_PREFIX}video_${userId}_${resourceId}`
    const progress = localStorage.getItem(key)
    return progress ? parseFloat(progress) : 0
  }

  /**
   * Resetea el progreso de una ruta
   */
  static resetProgress(pathId: string, userId: string = 'guest'): void {
    if (typeof window === 'undefined') return
    
    const key = `${STORAGE_PREFIX}progress_${userId}_${pathId}`
    localStorage.removeItem(key)
  }

  /**
   * Exporta el progreso para backup
   */
  static exportProgress(): string {
    if (typeof window === 'undefined') return '{}'
    
    const allData: Record<string, any> = {}

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(STORAGE_PREFIX)) {
        const data = localStorage.getItem(key)
        if (data) {
          allData[key] = JSON.parse(data)
        }
      }
    }

    return JSON.stringify(allData, null, 2)
  }

  /**
   * Importa progreso desde backup
   */
  static importProgress(jsonData: string): boolean {
    if (typeof window === 'undefined') return false
    
    try {
      const data = JSON.parse(jsonData)
      
      Object.entries(data).forEach(([key, value]) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.setItem(key, JSON.stringify(value))
        }
      })

      return true
    } catch {
      return false
    }
  }
}

/**
 * Hook para tracking de analytics (Google Analytics, etc.)
 */
export class AnalyticsTracker {
  static trackPathView(pathId: string, pathTitle: string): void {
    if (typeof window === 'undefined') return
    
    // Google Analytics 4
    if (window.gtag) {
      window.gtag('event', 'view_learning_path', {
        path_id: pathId,
        path_title: pathTitle,
      })
    }

    console.log('📊 Analytics: Viewed path', pathId)
  }

  static trackModuleComplete(pathId: string, moduleId: string): void {
    if (typeof window === 'undefined') return
    
    if (window.gtag) {
      window.gtag('event', 'complete_module', {
        path_id: pathId,
        module_id: moduleId,
      })
    }

    console.log('📊 Analytics: Completed module', moduleId)
  }

  static trackAffiliateClick(toolName: string, affiliateUrl: string): void {
    if (typeof window === 'undefined') return
    
    if (window.gtag) {
      window.gtag('event', 'affiliate_click', {
        tool_name: toolName,
        affiliate_url: affiliateUrl,
      })
    }

    console.log('💰 Analytics: Affiliate click', toolName)
  }

  static trackPathComplete(pathId: string, pathTitle: string): void {
    if (typeof window === 'undefined') return
    
    if (window.gtag) {
      window.gtag('event', 'complete_path', {
        path_id: pathId,
        path_title: pathTitle,
        value: 1, // Conversion value
      })
    }

    console.log('🎉 Analytics: Completed path', pathId)
  }

  static trackResourceComplete(pathId: string, moduleId: string, resourceId: string): void {
    if (typeof window === 'undefined') return
    
    if (window.gtag) {
      window.gtag('event', 'complete_resource', {
        path_id: pathId,
        module_id: moduleId,
        resource_id: resourceId,
      })
    }

    console.log('✅ Analytics: Completed resource', resourceId)
  }
}

// Tipos para TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

