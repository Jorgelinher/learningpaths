// Componente para renderizar contenido original generado por IA
'use client';

import React, { useState } from 'react';
import { OriginalContent } from '@/types';
import { QuizModule } from './QuizModule';
import { VideoPlayer } from './VideoPlayer';

// Componente simple para renderizar Markdown
function MarkdownRenderer({ content }: { content: string }) {
  const formatMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeBlockIndex = 0;

    lines.forEach((line, index) => {
      // Handle code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End of code block
          elements.push(
            <pre key={`code-${codeBlockIndex}`} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4">
              <code className="text-sm">{codeBlockContent.join('\n')}</code>
            </pre>
          );
          codeBlockContent = [];
          codeBlockIndex++;
        } else {
          // Start of code block
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      // Headers
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={index} className="text-3xl font-bold text-gray-900 mb-4 mt-6 border-b border-gray-200 pb-2">
            {line.slice(2)}
          </h1>
        );
        return;
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="text-2xl font-semibold text-gray-800 mb-3 mt-5">
            {line.slice(3)}
          </h2>
        );
        return;
      }
      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-xl font-semibold text-gray-700 mb-2 mt-4">
            {line.slice(4)}
          </h3>
        );
        return;
      }
      
      // Lists
      if (line.startsWith('- ')) {
        const listItem = line.slice(2);
        const processedItem = listItem
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">$1</code>');
        
        elements.push(
          <li key={index} className="ml-4 mb-2 text-gray-700 flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <span dangerouslySetInnerHTML={{ __html: processedItem }} />
          </li>
        );
        return;
      }
      
      // Empty lines
      if (line.trim() === '') {
        elements.push(<br key={index} />);
        return;
      }
      
      // Regular paragraphs
      const processedLine = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">$1</code>');
      
      elements.push(
        <p key={index} className="mb-4 text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: processedLine }} />
      );
    });

    return elements;
  };

  return <div className="space-y-2">{formatMarkdown(content)}</div>;
}

interface OriginalContentRendererProps {
  content: OriginalContent;
  resourceId: string;
  onComplete?: () => void;
}

export function OriginalContentRenderer({ 
  content, 
  resourceId, 
  onComplete 
}: OriginalContentRendererProps) {
  const [activeTab, setActiveTab] = useState<'article' | 'video' | 'quiz'>('article');
  const [showQuiz, setShowQuiz] = useState(false);

  const handleQuizComplete = () => {
    setShowQuiz(false);
    onComplete?.();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header con información del contenido */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Contenido Original
          </span>
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {content.difficulty === 'easy' ? 'Fácil' : 
             content.difficulty === 'medium' ? 'Medio' : 'Avanzado'}
          </span>
          <span className="text-sm text-gray-500">
            {content.estimatedReadingTime} min de lectura
          </span>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {content.type === 'video_script' ? content.videoScript?.title : 'Artículo Educativo'}
        </h1>

        {/* Objetivos de aprendizaje */}
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">🎯 Objetivos de Aprendizaje</h3>
          <ul className="list-disc list-inside text-blue-800 space-y-1">
            {content.learningObjectives.map((objective, index) => (
              <li key={index} className="text-sm">{objective}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('article')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'article'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📖 Artículo
          </button>
          
          {content.videoScript && (
            <button
              onClick={() => setActiveTab('video')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'video'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              🎥 Video Script
            </button>
          )}
          
          <button
            onClick={() => setActiveTab('quiz')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'quiz'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            🧠 Quiz
          </button>
        </nav>
      </div>

      {/* Contenido según tab activo */}
      <div className="min-h-[400px]">
        {activeTab === 'article' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <MarkdownRenderer content={content.markdownContent} />
            </div>
          </div>
        )}

        {activeTab === 'video' && content.videoScript && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎬</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {content.videoScript.title}
                  </h3>
                  <p className="text-gray-600">
                    Duración estimada: {content.videoScript.duration}
                  </p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-semibold text-gray-900 mb-3">📋 Guión del Video</h4>
                <div className="space-y-6">
                  {content.videoScript.scenes.map((scene, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                            Escena {scene.scene}
                          </span>
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {scene.duration}s
                          </span>
                        </div>
                        <div className="text-xs text-gray-400">
                          {Math.floor(scene.duration / 60)}:{(scene.duration % 60).toString().padStart(2, '0')}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-yellow-50 p-3 rounded-lg">
                          <h5 className="font-medium text-yellow-800 mb-2 flex items-center">
                            <span className="mr-2">👁️</span>
                            Lo que se ve:
                          </h5>
                          <p className="text-yellow-700 text-sm leading-relaxed">
                            {scene.visual}
                          </p>
                        </div>
                        
                        <div className="bg-green-50 p-3 rounded-lg">
                          <h5 className="font-medium text-green-800 mb-2 flex items-center">
                            <span className="mr-2">🎤</span>
                            Narración:
                          </h5>
                          <p className="text-green-700 text-sm leading-relaxed italic">
                            "{scene.voiceover}"
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    💡 <strong>Tip:</strong> Este guión te sirve como referencia para crear tu propio video. 
                    Puedes usar herramientas como OBS Studio, Loom o Screencastify para grabarlo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div>
            {showQuiz ? (
              <QuizModule
                quiz={{
                  id: `quiz-${resourceId}`,
                  title: 'Quiz de Evaluación',
                  description: 'Demuestra tu comprensión del tema',
                  questions: content.quizQuestions,
                  passingScore: 70
                }}
                onComplete={handleQuizComplete}
              />
            ) : (
              <div className="text-center py-12">
                <div className="mb-6">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    ¿Listo para el Quiz?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Demuestra tu comprensión del tema con {content.quizQuestions.length} preguntas
                  </p>
                </div>
                
                <button
                  onClick={() => setShowQuiz(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Comenzar Quiz
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tags del contenido */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
          {content.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="mt-4 text-sm text-gray-500">
          <p>Contenido generado el {new Date(content.createdAt).toLocaleDateString('es-ES')}</p>
          {content.lastUpdated !== content.createdAt && (
            <p>Última actualización: {new Date(content.lastUpdated).toLocaleDateString('es-ES')}</p>
          )}
        </div>
      </div>
    </div>
  );
}
