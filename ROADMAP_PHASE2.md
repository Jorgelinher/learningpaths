# 🗺️ ROADMAP PHASE 2 - Features Avanzadas

## 🎯 Objetivo de Phase 2

Transformar LearningPaths de un **curador de links** a una **plataforma de aprendizaje completa** con:
- ✅ Videos embebidos con tracking
- ✅ Quizzes de validación
- ✅ Progreso granular (por recurso, no solo por módulo)
- ✅ Comunidad integrada

---

## 📹 Feature 1: Video Player Embebido

### Por Qué es Importante

**Problema Actual:**
- Usuario hace click → sale a YouTube → pierde contexto
- No sabemos si realmente vio el video
- Perdemos tráfico (y potenciales ingresos de ads)

**Solución:**
- Videos se reproducen DENTRO de nuestra plataforma
- Tracking automático de progreso
- Marcadores de tiempo importantes
- Siguiente video automático

### Implementación Técnica

**Librería:** React Player
```bash
npm install react-player
```

**Componente:** `components/VideoPlayer.tsx`

```typescript
'use client'

import ReactPlayer from 'react-player'
import { useState, useRef } from 'react'
import { ProgressManager } from '@/lib/progressManager'

interface VideoPlayerProps {
  resourceId: string
  url: string
  title: string
  onComplete: () => void
}

export default function VideoPlayer({ 
  resourceId, 
  url, 
  title, 
  onComplete 
}: VideoPlayerProps) {
  const [played, setPlayed] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const handleProgress = (state: { played: number }) => {
    setPlayed(state.played)
    
    // Guardar progreso cada 10%
    if (state.played % 0.1 < 0.01) {
      ProgressManager.saveVideoProgress(resourceId, state.played)
    }

    // Marcar como completado al 90%
    if (state.played > 0.9 && !isCompleted) {
      setIsCompleted(true)
      onComplete()
    }
  }

  return (
    <div className="relative pt-[56.25%] bg-gray-900 rounded-lg overflow-hidden">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        controls
        playing={false}
        onProgress={handleProgress}
        config={{
          youtube: {
            playerVars: { 
              showinfo: 1,
              modestbranding: 1,
              rel: 0 // No mostrar videos relacionados
            }
          }
        }}
        className="absolute top-0 left-0"
      />
      
      {/* Progress indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
        <div 
          className="h-full bg-primary-500 transition-all"
          style={{ width: `${played * 100}%` }}
        />
      </div>
    </div>
  )
}
```

**Actualizar Resource Type:**

```typescript
interface Resource {
  // ... campos existentes
  embedEnabled: boolean // Si el creador permite embed
  youtubeId?: string // ID del video para embed
  timestamps?: Timestamp[] // Marcadores importantes
}

interface Timestamp {
  time: number // en segundos
  label: string // "Instalación de Node.js"
}
```

**Beneficios:**
- ✅ Usuario permanece en nuestra plataforma
- ✅ Tracking preciso de progreso
- ✅ Mejor UX (no abrir pestañas)
- ✅ Más pageviews = más ingresos

**Desventajas:**
- ⚠️ Algunos YouTubers deshabilitan embed (respetarlo)
- ⚠️ Necesitamos verificar cada video

---

## 📝 Feature 2: Sistema de Quizzes

### Por Qué es Importante

**Problema Actual:**
- No sabemos si el usuario realmente aprendió
- Falta validación de conocimiento
- El usuario no tiene feedback sobre su comprensión

**Solución:**
- Quiz al final de cada módulo (3-5 preguntas)
- Explicación de respuestas correctas/incorrectas
- Badge al aprobar
- Opcional pero recomendado

### Implementación Técnica

**Actualizar tipos:**

```typescript
interface Module {
  // ... campos existentes
  quiz?: Quiz
}

interface Quiz {
  id: string
  title: string
  description: string
  questions: Question[]
  passingScore: number // 70
  timeLimit?: number // minutos (opcional)
}

interface Question {
  id: string
  type: 'multiple-choice' | 'true-false' | 'code-output'
  question: string
  code?: string // Si type = 'code-output'
  options: string[]
  correctAnswer: number // índice de la respuesta correcta
  explanation: string // Por qué es correcta
  difficulty: 'easy' | 'medium' | 'hard'
}
```

**Componente:** `components/QuizModule.tsx`

```typescript
'use client'

import { useState } from 'react'
import { Quiz, Question } from '@/types'
import { FiCheckCircle, FiXCircle } from 'react-icons/fi'

interface QuizModuleProps {
  quiz: Quiz
  onComplete: (score: number) => void
}

export default function QuizModule({ quiz, onComplete }: QuizModuleProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)

  const question = quiz.questions[currentQuestion]

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = optionIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calcular score
      const correct = selectedAnswers.filter(
        (answer, idx) => answer === quiz.questions[idx].correctAnswer
      ).length
      const score = Math.round((correct / quiz.questions.length) * 100)
      setShowResults(true)
      onComplete(score)
    }
  }

  const isCorrect = (idx: number) => {
    return selectedAnswers[idx] === quiz.questions[idx].correctAnswer
  }

  if (showResults) {
    const correct = selectedAnswers.filter((answer, idx) => 
      isCorrect(idx)
    ).length
    const score = Math.round((correct / quiz.questions.length) * 100)
    const passed = score >= quiz.passingScore

    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <div className={`text-6xl mb-4 ${passed ? 'text-green-500' : 'text-red-500'}`}>
          {passed ? '🎉' : '📚'}
        </div>
        <h3 className="text-2xl font-bold mb-2">
          {passed ? '¡Aprobado!' : 'Necesitas Repasar'}
        </h3>
        <p className="text-gray-600 mb-6">
          Obtuviste {correct} de {quiz.questions.length} correctas ({score}%)
        </p>
        {passed ? (
          <button className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold">
            Continuar al Siguiente Módulo
          </button>
        ) : (
          <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold">
            Revisar Material y Reintentar
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-8">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Pregunta {currentQuestion + 1} de {quiz.questions.length}</span>
          <span>{Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <h3 className="text-xl font-bold mb-4">{question.question}</h3>

      {/* Code block if applicable */}
      {question.code && (
        <pre className="bg-gray-900 text-white p-4 rounded-lg mb-4 overflow-x-auto">
          <code>{question.code}</code>
        </pre>
      )}

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAnswers[currentQuestion] === idx
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="font-semibold mr-2">
              {String.fromCharCode(65 + idx)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-4 py-2 text-gray-600 disabled:opacity-50"
        >
          ← Anterior
        </button>
        <button
          onClick={handleNext}
          disabled={selectedAnswers[currentQuestion] === undefined}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold disabled:opacity-50"
        >
          {currentQuestion === quiz.questions.length - 1 ? 'Finalizar' : 'Siguiente →'}
        </button>
      </div>
    </div>
  )
}
```

**Ejemplo de Quiz en Data:**

```typescript
{
  id: 'mod-1',
  title: 'Fundamentos: HTML y CSS',
  // ... otros campos
  quiz: {
    id: 'quiz-mod-1',
    title: 'Quiz: HTML y CSS Básico',
    description: 'Demuestra que dominaste los fundamentos',
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        question: '¿Cuál es la etiqueta correcta para crear un enlace en HTML?',
        options: [
          '<link>',
          '<a>',
          '<href>',
          '<url>'
        ],
        correctAnswer: 1,
        explanation: 'La etiqueta <a> (anchor) se usa para crear hipervínculos. Ejemplo: <a href="https://...">Texto</a>',
        difficulty: 'easy'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        question: '¿Qué propiedad CSS usas para centrar un elemento horizontalmente con Flexbox?',
        options: [
          'align-items: center',
          'justify-content: center',
          'text-align: center',
          'margin: auto'
        ],
        correctAnswer: 1,
        explanation: 'justify-content: center centra elementos horizontalmente en un contenedor flex.',
        difficulty: 'medium'
      },
      {
        id: 'q3',
        type: 'code-output',
        question: '¿Qué mostrará este código en el navegador?',
        code: '<div style="color: red;">Hola</div>\n<span style="color: blue;">Mundo</span>',
        options: [
          'Hola Mundo (ambos en rojo)',
          'Hola (rojo) Mundo (azul) en la misma línea',
          'Hola (rojo) en una línea, Mundo (azul) en otra',
          'Error de sintaxis'
        ],
        correctAnswer: 2,
        explanation: '<div> es block-level (nueva línea), <span> es inline. Hola aparece en rojo en su propia línea, Mundo en azul en la siguiente.',
        difficulty: 'medium'
      }
    ]
  }
}
```

---

## 📊 Feature 3: Analytics Avanzado

### Dashboard Personal del Usuario

**Métricas a Mostrar:**
- Rutas en progreso
- Horas totales estudiadas
- Racha de días consecutivos
- Módulos completados esta semana
- Quizzes aprobados/reprobados
- Recursos favoritos
- Progreso vs otros usuarios (opcional, gamificación)

**Componente:** `app/dashboard/page.tsx`

```typescript
export default function DashboardPage() {
  const progress = ProgressManager.getAllProgress()
  
  return (
    <div>
      <h1>Tu Dashboard de Aprendizaje</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">
        <StatCard 
          icon="🔥" 
          label="Racha Actual" 
          value="7 días" 
        />
        <StatCard 
          icon="⏱️" 
          label="Horas Estudiadas" 
          value="42h" 
        />
        <StatCard 
          icon="🎯" 
          label="Módulos Completados" 
          value="12/45" 
        />
      </div>

      {/* Rutas en Progreso */}
      <section>
        <h2>Tus Rutas en Progreso</h2>
        {progress.map(p => (
          <PathProgressCard key={p.pathId} progress={p} />
        ))}
      </section>

      {/* Actividad Reciente */}
      <section>
        <h2>Actividad Reciente</h2>
        <ActivityTimeline />
      </section>
    </div>
  )
}
```

---

## 🚀 Feature 4: Sistema de Notas

### Tomar Notas Durante el Aprendizaje

```typescript
interface Note {
  id: string
  userId: string
  resourceId: string
  moduleId: string
  pathId: string
  content: string
  createdAt: string
  videoTimestamp?: number // Si es una nota en un video
  tags?: string[]
}
```

**Componente:** `components/NoteTaking.tsx`

- Editor Markdown simple
- Botón "Tomar Nota" en cada recurso
- Panel lateral con todas las notas
- Búsqueda de notas
- Exportar a PDF/Markdown

---

## 👥 Feature 5: Comunidad

### Comentarios por Recurso

```typescript
interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  resourceId: string
  content: string
  upvotes: number
  createdAt: string
  replies?: Comment[]
}
```

**Features:**
- Comentar recursos ("Este video me ayudó mucho")
- Preguntas y respuestas
- Reportar contenido desactualizado
- Sugerir recursos alternativos
- Upvotes en comentarios útiles

**Moderación:**
- Sistema de reportes
- Auto-moderación (ML para detectar spam)
- Moderadores de la comunidad

---

## 📅 TIMELINE REALISTA

### Semana 1-2: Correcciones Urgentes
- ✅ Corregir links rotos
- ✅ Eliminar contenido de pago
- ✅ Agregar campos de idioma
- ✅ Actualizar tipos TypeScript

### Semana 3-4: Video Player
- 🔧 Instalar react-player
- 🔧 Crear componente VideoPlayer
- 🔧 Integrar con sistema de progreso
- 🔧 Testing exhaustivo

### Semana 5-6: Sistema de Quizzes
- 🔧 Definir estructura de datos
- 🔧 Crear componente QuizModule
- 🔧 Crear 3-5 preguntas por módulo (10 módulos = 30-50 preguntas)
- 🔧 Sistema de scoring y badges

### Semana 7-8: Dashboard Personal
- 🔧 Página de dashboard
- 🔧 Estadísticas visuales
- 🔧 Sistema de rachas
- 🔧 Exportar progreso

### Semana 9-10: Notas
- 🔧 Editor de notas
- 🔧 Persistencia en localStorage/DB
- 🔧 Búsqueda de notas
- 🔧 Exportar notas

### Mes 3+: Comunidad
- 🔧 Sistema de comentarios (requiere backend)
- 🔧 Supabase/Firebase setup
- 🔧 Autenticación de usuarios
- 🔧 Moderación

---

## 💰 Impacto en Monetización

**Video Player Embebido:**
- ✅ +30% tiempo en sitio
- ✅ +20% pageviews
- ✅ Mayor CPM (usuarios más engaged)

**Quizzes:**
- ✅ +40% engagement
- ✅ +15% conversión a Premium (quieren más quizzes)
- ✅ Datos valiosos (qué temas son más difíciles)

**Dashboard:**
- ✅ +25% retención
- ✅ Usuarios vuelven diariamente (racha)
- ✅ Mayor viralidad (compartir logros)

**Comunidad:**
- ✅ +50% retención
- ✅ UGC (User Generated Content) = SEO gratis
- ✅ Efecto red (más usuarios = más valor)

---

## 🎯 PRIORIDAD FINAL

1. **Video Player** → Mayor impacto inmediato
2. **Quizzes** → Validación de aprendizaje
3. **Dashboard** → Retención
4. **Notas** → Nice to have
5. **Comunidad** → Requiere backend, largo plazo

---

**¿Por dónde empezamos?** 🚀

