'use client'

import { useState, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { ProgressManager, AnalyticsTracker } from '@/lib/progressManager'
import { FiPlay, FiPause, FiVolume2, FiVolumeX, FiMaximize } from 'react-icons/fi'

// Importación dinámica de react-player (solo se carga en el cliente)
const ReactPlayer = dynamic(() => import('react-player/lazy'), { ssr: false })

interface VideoPlayerProps {
  resourceId: string
  pathId: string
  moduleId: string
  url: string
  title: string
  youtubeId?: string
  onComplete?: () => void
}

export default function VideoPlayer({ 
  resourceId,
  pathId,
  moduleId,
  url, 
  title,
  youtubeId,
  onComplete 
}: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [played, setPlayed] = useState(0)
  const [muted, setMuted] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const playerRef = useRef<any>(null)

  // Cargar progreso previo
  useEffect(() => {
    const savedProgress = ProgressManager.getVideoProgress(resourceId)
    if (savedProgress && savedProgress > 0 && savedProgress < 0.9) {
      setPlayed(savedProgress)
    }
  }, [resourceId])

  const handleProgress = (state: { played: number; playedSeconds: number }) => {
    setPlayed(state.played)
    
    // Guardar progreso cada 10 segundos
    if (Math.floor(state.playedSeconds) % 10 === 0) {
      ProgressManager.saveVideoProgress(resourceId, state.played)
    }

    // Marcar como completado al 90%
    if (state.played > 0.9 && !isCompleted) {
      setIsCompleted(true)
      ProgressManager.completeResource(pathId, resourceId)
      AnalyticsTracker.trackResourceComplete(pathId, moduleId, resourceId)
      if (onComplete) {
        onComplete()
      }
    }
  }

  const handleSeek = (amount: number) => {
    if (playerRef.current) {
      const currentTime = playerRef.current.getCurrentTime()
      playerRef.current.seekTo(currentTime + amount, 'seconds')
    }
  }

  return (
    <div className="relative group">
      <div 
        className="relative pt-[56.25%] bg-gray-900 rounded-lg overflow-hidden shadow-2xl"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <ReactPlayer
          ref={playerRef}
          url={url}
          width="100%"
          height="100%"
          playing={playing}
          muted={muted}
          controls={false}
          onProgress={handleProgress}
          config={{
            youtube: {
              playerVars: { 
                showinfo: 1,
                modestbranding: 1,
                rel: 0,
                cc_load_policy: 1, // Activar subtítulos por defecto
                hl: 'es', // Idioma de la interfaz
              }
            }
          }}
          className="absolute top-0 left-0"
        />

        {/* Overlay de completado */}
        {isCompleted && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-white mb-2">
                ¡Video Completado!
              </h3>
              <p className="text-gray-300">
                Progreso guardado automáticamente
              </p>
            </div>
          </div>
        )}

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 z-10">
          <div 
            className="h-full bg-primary-500 transition-all"
            style={{ width: `${played * 100}%` }}
          />
        </div>

        {/* Custom controls overlay */}
        {showControls && (
          <div className="absolute bottom-8 left-4 right-4 z-20 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Play/Pause */}
              <button
                onClick={() => setPlaying(!playing)}
                className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center hover:bg-primary-700 transition"
              >
                {playing ? (
                  <FiPause className="w-6 h-6 text-white" />
                ) : (
                  <FiPlay className="w-6 h-6 text-white ml-1" />
                )}
              </button>

              {/* Mute */}
              <button
                onClick={() => setMuted(!muted)}
                className="w-10 h-10 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-700 transition"
              >
                {muted ? (
                  <FiVolumeX className="w-5 h-5 text-white" />
                ) : (
                  <FiVolume2 className="w-5 h-5 text-white" />
                )}
              </button>

              {/* Progress indicator */}
              <div className="text-white text-sm font-medium bg-gray-800/80 backdrop-blur-sm px-3 py-2 rounded-lg">
                {Math.round(played * 100)}% completado
              </div>
            </div>

            {/* Quick seek buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleSeek(-10)}
                className="px-3 py-2 bg-gray-800/80 backdrop-blur-sm text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium"
              >
                -10s
              </button>
              <button
                onClick={() => handleSeek(10)}
                className="px-3 py-2 bg-gray-800/80 backdrop-blur-sm text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium"
              >
                +10s
              </button>
            </div>
          </div>
        )}

        {/* Play button overlay cuando está pausado */}
        {!playing && (
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/20"
            onClick={() => setPlaying(true)}
          >
            <div className="w-20 h-20 bg-primary-600/90 rounded-full flex items-center justify-center transform hover:scale-110 transition">
              <FiPlay className="w-10 h-10 text-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Video title */}
      <div className="mt-4 flex items-start justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
          {played > 0 && played < 0.9 && (
            <p className="text-sm text-gray-600 mt-1">
              Continúa donde lo dejaste ({Math.round(played * 100)}% completado)
            </p>
          )}
        </div>
        {youtubeId && (
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Ver en YouTube →
          </a>
        )}
      </div>

      {/* Subtitles reminder */}
      <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> Activa los subtítulos en español haciendo click en el ícono "CC" dentro del reproductor de YouTube.
        </p>
      </div>
    </div>
  )
}

