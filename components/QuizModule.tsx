'use client'

import { useState } from 'react'
import { Quiz } from '@/types'
import { FiCheckCircle, FiXCircle, FiArrowRight, FiArrowLeft, FiAward } from 'react-icons/fi'
import { ProgressManager, AnalyticsTracker } from '@/lib/progressManager'

interface QuizModuleProps {
  quiz: Quiz
  pathId: string
  moduleId: string
  onComplete: (score: number, passed: boolean) => void
}

export default function QuizModule({ quiz, pathId, moduleId, onComplete }: QuizModuleProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(quiz.questions.length).fill(null)
  )
  const [showResults, setShowResults] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const question = quiz.questions[currentQuestion]
  const hasAnswered = selectedAnswers[currentQuestion] !== null

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = optionIndex
    setSelectedAnswers(newAnswers)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setShowExplanation(false)
    } else {
      calculateResults()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setShowExplanation(selectedAnswers[currentQuestion - 1] !== null)
    }
  }

  const calculateResults = () => {
    const correct = selectedAnswers.filter((answer, idx) => 
      answer === quiz.questions[idx].correctAnswer
    ).length
    const score = Math.round((correct / quiz.questions.length) * 100)
    const passed = score >= quiz.passingScore

    setShowResults(true)
    
    // Guardar resultado
    if (passed) {
      ProgressManager.completeModule(pathId, moduleId)
    }

    // Analytics
    AnalyticsTracker.trackModuleComplete(pathId, moduleId)

    // Callback
    onComplete(score, passed)
  }

  const isCorrect = (questionIdx: number) => {
    return selectedAnswers[questionIdx] === quiz.questions[questionIdx].correctAnswer
  }

  const getAnswerClass = (optionIndex: number) => {
    if (!hasAnswered) {
      return 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
    }

    const isSelected = selectedAnswers[currentQuestion] === optionIndex
    const isCorrectAnswer = optionIndex === question.correctAnswer

    if (isSelected && isCorrectAnswer) {
      return 'border-green-500 bg-green-50'
    } else if (isSelected && !isCorrectAnswer) {
      return 'border-red-500 bg-red-50'
    } else if (isCorrectAnswer) {
      return 'border-green-500 bg-green-50'
    }

    return 'border-gray-200 opacity-50'
  }

  if (showResults) {
    const correct = selectedAnswers.filter((answer, idx) => isCorrect(idx)).length
    const score = Math.round((correct / quiz.questions.length) * 100)
    const passed = score >= quiz.passingScore

    return (
      <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200">
        <div className="text-center">
          <div className={`text-8xl mb-6 ${passed ? '' : ''}`}>
            {passed ? '🎉' : '📚'}
          </div>
          
          <h3 className={`text-3xl font-bold mb-3 ${passed ? 'text-green-600' : 'text-orange-600'}`}>
            {passed ? '¡Felicidades! Aprobaste' : 'Casi lo logras'}
          </h3>
          
          <div className="my-6">
            <div className="text-5xl font-bold text-gray-900 mb-2">
              {score}%
            </div>
            <p className="text-gray-600 text-lg">
              {correct} de {quiz.questions.length} respuestas correctas
            </p>
          </div>

          {/* Progress ring */}
          <div className="flex justify-center my-8">
            <div className="relative w-32 h-32">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke={passed ? '#10b981' : '#f59e0b'}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / 100)}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {passed ? (
                  <FiAward className="w-12 h-12 text-green-600" />
                ) : (
                  <span className="text-2xl">💪</span>
                )}
              </div>
            </div>
          </div>

          {passed ? (
            <div className="space-y-4">
              <p className="text-gray-600">
                ¡Excelente trabajo! Has demostrado que dominas este módulo.
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Continuar al Siguiente Módulo →
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600">
                Necesitas {quiz.passingScore}% para aprobar. Te recomendamos revisar el material y volver a intentarlo.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button 
                  onClick={() => {
                    setShowResults(false)
                    setCurrentQuestion(0)
                    setSelectedAnswers(new Array(quiz.questions.length).fill(null))
                    setShowExplanation(false)
                  }}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
                >
                  Reintentar Quiz
                </button>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Revisar Material
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg border-2 border-gray-200">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
            {quiz.title}
          </span>
          <span className="text-sm text-gray-500">
            {currentQuestion + 1} / {quiz.questions.length}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {quiz.description}
        </h3>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="flex items-start space-x-3 mb-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
            {currentQuestion + 1}
          </div>
          <div className="flex-grow">
            <h4 className="text-xl font-semibold text-gray-900 mb-2">
              {question.question}
            </h4>
            {question.difficulty && (
              <span className={`text-xs px-2 py-1 rounded ${
                question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {question.difficulty === 'easy' ? 'Fácil' : 
                 question.difficulty === 'medium' ? 'Medio' : 'Difícil'}
              </span>
            )}
          </div>
        </div>

        {/* Code block if applicable */}
        {question.code && (
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 overflow-x-auto text-sm">
            <code>{question.code}</code>
          </pre>
        )}
      </div>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !hasAnswered && handleAnswer(idx)}
            disabled={hasAnswered}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${getAnswerClass(idx)} ${
              !hasAnswered ? 'cursor-pointer' : 'cursor-not-allowed'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                hasAnswered && idx === question.correctAnswer
                  ? 'bg-green-500 text-white'
                  : hasAnswered && selectedAnswers[currentQuestion] === idx
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span className="flex-grow text-gray-900">{option}</span>
              {hasAnswered && idx === question.correctAnswer && (
                <FiCheckCircle className="w-6 h-6 text-green-500" />
              )}
              {hasAnswered && selectedAnswers[currentQuestion] === idx && idx !== question.correctAnswer && (
                <FiXCircle className="w-6 h-6 text-red-500" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <div className="flex items-start space-x-2">
            <span className="text-blue-600 font-semibold text-sm uppercase">Explicación:</span>
          </div>
          <p className="text-gray-700 mt-2">{question.explanation}</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-4 py-2 text-gray-600 font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:text-gray-900 transition flex items-center space-x-2"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>
        
        <button
          onClick={handleNext}
          disabled={!hasAnswered}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-700 transition flex items-center space-x-2"
        >
          <span>{currentQuestion === quiz.questions.length - 1 ? 'Finalizar Quiz' : 'Siguiente'}</span>
          <FiArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

