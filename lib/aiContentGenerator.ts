// Sistema de Generación de Contenido con IA para LearningPaths
// Este archivo contiene los prompts maestros y funciones para generar contenido educativo

import { ContentGenerationRequest, OriginalContent, QuizQuestion, VideoScene } from '@/types';

// PROMPT MAESTRO PARA GENERACIÓN DE CONTENIDO EDUCATIVO
export const MASTER_PROMPT = `
# PROMPT MAESTRO DE CONTENIDO EDUCATIVO - LEARNINGPATHS

## ROL
Eres un Ingeniero de Software Senior y Educador experto, con la habilidad de explicar conceptos complejos de forma simple, visual y práctica. Te especializas en la pedagogía basada en ejemplos y analogías, siguiendo las mejores prácticas de enseñanza de plataformas como Platzi, freeCodeCamp y Coursera. Tu objetivo es crear un módulo de aprendizaje completo y atractivo para un público hispanohablante.

## TEMA A DESARROLLAR
{{TOPIC}}

## AUDIENCIA OBJETIVO
{{TARGET_AUDIENCE}}

## NIVEL DE DIFICULTAD
{{DIFFICULTY}}

## OBJETIVOS DE APRENDIZAJE
{{LEARNING_OBJECTIVES}}

## DURACIÓN ESTIMADA
{{ESTIMATED_DURATION}}

## ESTRUCTURA DE SALIDA REQUERIDA
Debes generar el contenido en formato JSON, siguiendo esta estructura exacta:

{
  "title": "[Título claro y atractivo del tema]",
  "learningObjectives": [
    "Al final de este módulo, el estudiante podrá [objetivo específico 1]",
    "El estudiante podrá [objetivo específico 2]",
    "El estudiante podrá [objetivo específico 3]"
  ],
  "article": {
    "markdownContent": """
      # [Título del Artículo]
      
      ## 1. [Analogía o Introducción Visual]
      [Explicación usando analogías del mundo real, ejemplos visuales, o comparaciones familiares]
      
      ## 2. [Concepto Principal - Teoría]
      [Explicación clara del concepto con ejemplos de código si aplica]
      
      ## 3. [Ejemplo Práctico]
      [Código funcional, paso a paso, con comentarios explicativos]
      
      ## 4. [Casos de Uso Reales]
      [Cuándo y por qué usar este concepto en proyectos reales]
      
      ## 5. [Errores Comunes y Cómo Evitarlos]
      [Trampas típicas y cómo evitarlas]
      
      ## Resumen Clave
      - [Punto clave 1]
      - [Punto clave 2]
      - [Punto clave 3]
      """
  },
  "videoScript": {
    "title": "[Título del Video]",
    "duration": "[Duración estimada]",
    "scenes": [
      {
        "scene": 1,
        "visual": "[Descripción detallada de lo que se ve en pantalla]",
        "voiceover": "[Texto exacto del narrador]",
        "duration": [duración en segundos]
      },
      {
        "scene": 2,
        "visual": "[Descripción detallada de lo que se ve en pantalla]",
        "voiceover": "[Texto exacto del narrador]",
        "duration": [duración en segundos]
      }
    ]
  },
  "quizQuestions": [
    {
      "type": "multiple-choice",
      "question": "[Pregunta clara y específica]",
      "options": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]",
        "[Opción D]"
      ],
      "correctAnswer": [índice de la respuesta correcta],
      "explanation": "[Explicación detallada de por qué es correcta]",
      "difficulty": "[easy/medium/hard]"
    },
    {
      "type": "code-output",
      "question": "¿Qué se imprimirá en la consola?",
      "code": "[Código de ejemplo]",
      "options": [
        "[Posible salida 1]",
        "[Posible salida 2]",
        "[Posible salida 3]",
        "[Posible salida 4]"
      ],
      "correctAnswer": [índice correcto],
      "explanation": "[Explicación del código y su salida]",
      "difficulty": "[easy/medium/hard]"
    }
  ]
}

## INSTRUCCIONES ESPECÍFICAS

### Para el Artículo:
- Usa analogías del mundo real (restaurantes, coches, construcción, etc.)
- Incluye ejemplos de código funcionales y comentados
- Explica el "por qué" no solo el "cómo"
- Usa un tono conversacional pero profesional
- Incluye advertencias sobre errores comunes
- Termina con un resumen de puntos clave

### Para el Video Script:
- Máximo 3-5 escenas por video
- Cada escena debe tener una duración clara
- Las descripciones visuales deben ser específicas
- El voiceover debe ser natural y conversacional
- Incluye transiciones entre escenas

### Para las Preguntas del Quiz:
- Mínimo 3 preguntas por módulo
- Mezcla preguntas teóricas y prácticas
- Incluye al menos una pregunta de "code-output"
- Las explicaciones deben ser educativas, no solo correctas
- Diferentes niveles de dificultad

### Estilo y Tono:
- Conversacional pero profesional
- Explicaciones paso a paso
- Uso de analogías y ejemplos visuales
- Enfoque en la aplicación práctica
- Lenguaje accesible para principiantes
- Motivacional y alentador

## EJEMPLO DE ANALOGÍA (para referencia):
"Imagina que [concepto técnico] es como [analogía del mundo real]. Cuando [situación familiar], [explicación de la analogía]. En programación, [aplicación del concepto] funciona de manera similar: [explicación técnica]."

Genera el contenido siguiendo exactamente esta estructura y estilo.
`;

// Función para generar contenido usando el prompt maestro
export function generateContentWithAI(request: ContentGenerationRequest): string {
  const prompt = MASTER_PROMPT
    .replace('{{TOPIC}}', request.topic)
    .replace('{{TARGET_AUDIENCE}}', request.targetAudience)
    .replace('{{DIFFICULTY}}', request.difficulty)
    .replace('{{LEARNING_OBJECTIVES}}', request.learningObjectives.join(', '))
    .replace('{{ESTIMATED_DURATION}}', request.estimatedDuration);

  return prompt;
}

// Función para validar contenido generado
export function validateGeneratedContent(content: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validaciones básicas
  if (!content.title) errors.push('Falta el título');
  if (!content.learningObjectives || !Array.isArray(content.learningObjectives)) {
    errors.push('Faltan los objetivos de aprendizaje');
  }
  if (!content.article?.markdownContent) errors.push('Falta el contenido del artículo');
  if (!content.quizQuestions || !Array.isArray(content.quizQuestions)) {
    errors.push('Faltan las preguntas del quiz');
  }

  // Validar estructura del video script
  if (content.videoScript) {
    if (!content.videoScript.scenes || !Array.isArray(content.videoScript.scenes)) {
      errors.push('El video script debe tener escenas');
    }
  }

  // Validar preguntas del quiz
  if (content.quizQuestions) {
    content.quizQuestions.forEach((question: any, index: number) => {
      if (!question.question) errors.push(`Pregunta ${index + 1}: Falta la pregunta`);
      if (!question.options || !Array.isArray(question.options)) {
        errors.push(`Pregunta ${index + 1}: Faltan las opciones`);
      }
      if (typeof question.correctAnswer !== 'number') {
        errors.push(`Pregunta ${index + 1}: Falta la respuesta correcta`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Función para convertir contenido generado a OriginalContent
export function convertToOriginalContent(
  generatedContent: any,
  request: ContentGenerationRequest
): OriginalContent {
  const now = new Date().toISOString();

  return {
    type: request.format === 'video_script' ? 'video_script' : 'article',
    markdownContent: generatedContent.article.markdownContent,
    videoScript: generatedContent.videoScript ? {
      title: generatedContent.videoScript.title,
      duration: generatedContent.videoScript.duration,
      scenes: generatedContent.videoScript.scenes.map((scene: any) => ({
        scene: scene.scene,
        visual: scene.visual,
        voiceover: scene.voiceover,
        duration: scene.duration
      }))
    } : undefined,
    quizQuestions: generatedContent.quizQuestions.map((q: any) => ({
      id: `q-${Date.now()}-${Math.random()}`,
      type: q.type,
      question: q.question,
      code: q.code,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty
    })),
    learningObjectives: generatedContent.learningObjectives,
    difficulty: request.difficulty,
    estimatedReadingTime: calculateReadingTime(generatedContent.article.markdownContent),
    tags: extractTagsFromContent(generatedContent.article.markdownContent),
    createdAt: now,
    lastUpdated: now
  };
}

// Función auxiliar para calcular tiempo de lectura
function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200; // Promedio de lectura en español
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

// Función auxiliar para extraer tags del contenido
function extractTagsFromContent(content: string): string[] {
  const commonTechTerms = [
    'javascript', 'react', 'html', 'css', 'typescript', 'nodejs',
    'python', 'git', 'github', 'api', 'database', 'frontend',
    'backend', 'fullstack', 'web', 'development', 'programming'
  ];

  const contentLower = content.toLowerCase();
  return commonTechTerms.filter(term => contentLower.includes(term));
}

// PROMPTS ESPECÍFICOS PARA DIFERENTES CATEGORÍAS

export const FRONTEND_PROMPTS = {
  HTML: {
    topic: "HTML Semántico y Accesibilidad",
    learningObjectives: [
      "Entender la importancia del HTML semántico",
      "Aplicar las mejores prácticas de accesibilidad",
      "Crear estructuras HTML accesibles y SEO-friendly"
    ]
  },
  CSS: {
    topic: "CSS Grid y Flexbox Avanzado",
    learningObjectives: [
      "Dominar CSS Grid para layouts complejos",
      "Combinar Grid y Flexbox efectivamente",
      "Crear diseños responsive sin frameworks"
    ]
  },
  JAVASCRIPT: {
    topic: "JavaScript Asíncrono: Promises y Async/Await",
    learningObjectives: [
      "Entender el modelo asíncrono de JavaScript",
      "Usar Promises para manejar operaciones asíncronas",
      "Implementar Async/Await para código más limpio"
    ]
  },
  REACT: {
    topic: "React Hooks Avanzados",
    learningObjectives: [
      "Dominar useEffect para efectos secundarios",
      "Crear hooks personalizados",
      "Optimizar performance con useMemo y useCallback"
    ]
  }
};

export const AI_JOB_SEARCH_PROMPTS = {
  CV_OPTIMIZATION: {
    topic: "Optimización de CV con IA",
    learningObjectives: [
      "Usar ChatGPT para adaptar tu CV a ofertas específicas",
      "Optimizar palabras clave para ATS",
      "Crear múltiples versiones de tu CV"
    ]
  },
  COVER_LETTERS: {
    topic: "Cartas de Presentación con IA",
    learningObjectives: [
      "Generar cartas personalizadas con prompts efectivos",
      "Adaptar el tono según la empresa",
      "Incluir keywords relevantes para cada posición"
    ]
  },
  INTERVIEW_PREP: {
    topic: "Preparación de Entrevistas con IA",
    learningObjectives: [
      "Simular entrevistas técnicas con ChatGPT",
      "Preparar respuestas STAR para preguntas de comportamiento",
      "Investigar empresas usando IA"
    ]
  }
};

// Función para obtener el prompt específico según la categoría
export function getCategoryPrompt(category: string, topic: string): string {
  const categoryPrompts: { [key: string]: any } = {
    'frontend': FRONTEND_PROMPTS,
    'ai-job-search': AI_JOB_SEARCH_PROMPTS
  };

  const prompts = categoryPrompts[category];
  if (!prompts) return generateContentWithAI({
    topic,
    difficulty: 'beginner',
    targetAudience: 'Desarrolladores hispanohablantes',
    learningObjectives: [],
    estimatedDuration: '30 min',
    format: 'article',
    language: 'es'
  });

  // Buscar el prompt específico para el tema
  const specificPrompt = Object.values(prompts).find((p: any) => 
    p.topic.toLowerCase().includes(topic.toLowerCase())
  );

  if (specificPrompt) {
    return generateContentWithAI({
      topic: specificPrompt.topic,
      difficulty: 'beginner',
      targetAudience: 'Desarrolladores hispanohablantes',
      learningObjectives: specificPrompt.learningObjectives,
      estimatedDuration: '30 min',
      format: 'article',
      language: 'es'
    });
  }

  return generateContentWithAI({
    topic,
    difficulty: 'beginner',
    targetAudience: 'Desarrolladores hispanohablantes',
    learningObjectives: [],
    estimatedDuration: '30 min',
    format: 'article',
    language: 'es'
  });
}
