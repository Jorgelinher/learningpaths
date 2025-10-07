// Módulos de IA para Búsqueda de Trabajo
// Contenido curado para ayudar a los usuarios a usar IA en su búsqueda laboral

import { AIJobSearchModule, AIJobTool, AIPrompt, AIExample } from '@/types';

// Herramientas de IA disponibles
const aiTools: AIJobTool[] = [
  {
    name: 'ChatGPT',
    description: 'Asistente de IA conversacional de OpenAI, ideal para generar contenido y responder preguntas',
    url: 'https://chat.openai.com',
    isFree: true,
    category: 'chatgpt',
    useCase: 'Generación de CV, cartas de presentación, preparación de entrevistas'
  },
  {
    name: 'Claude (Anthropic)',
    description: 'Asistente de IA con excelente capacidad de análisis y redacción',
    url: 'https://claude.ai',
    isFree: true,
    category: 'claude',
    useCase: 'Análisis de ofertas de trabajo, optimización de perfiles'
  },
  {
    name: 'Gemini (Google)',
    description: 'Asistente de IA de Google con acceso a información actualizada',
    url: 'https://gemini.google.com',
    isFree: true,
    category: 'gemini',
    useCase: 'Investigación de empresas, tendencias del mercado laboral'
  },
  {
    name: 'Resume.io',
    description: 'Constructor de CV con IA integrada',
    url: 'https://resume.io',
    isFree: false,
    category: 'specialized',
    useCase: 'Creación de CV profesionales con plantillas optimizadas'
  },
  {
    name: 'Jobscan',
    description: 'Optimizador de CV para sistemas ATS',
    url: 'https://www.jobscan.co',
    isFree: false,
    category: 'specialized',
    useCase: 'Análisis de compatibilidad CV vs oferta de trabajo'
  }
];

// Prompts específicos para diferentes tareas
const aiPrompts: AIPrompt[] = [
  {
    id: 'cv-optimization-1',
    title: 'Adaptar CV a una oferta específica',
    prompt: `Analiza esta oferta de trabajo y adapta mi CV para que sea más relevante:

OFERTA DE TRABAJO:
[Pega aquí la descripción completa de la oferta]

MI CV ACTUAL:
[Pega aquí tu CV actual]

INSTRUCCIONES:
1. Identifica las palabras clave más importantes de la oferta
2. Sugiere cambios específicos en mi CV para incluir esas palabras clave
3. Reorganiza las secciones si es necesario
4. Mantén la veracidad de la información
5. Sugiere habilidades adicionales que podría desarrollar

Formato de respuesta:
- Palabras clave identificadas: [lista]
- Cambios sugeridos: [lista específica]
- CV optimizado: [versión mejorada]`,
    category: 'cv_optimization',
    difficulty: 'beginner',
    expectedOutput: 'CV adaptado con palabras clave relevantes',
    tips: [
      'Sé específico con la oferta de trabajo',
      'Incluye métricas y números en tu experiencia',
      'Usa verbos de acción (desarrollé, implementé, lideré)'
    ]
  },
  {
    id: 'cover-letter-1',
    title: 'Carta de presentación personalizada',
    prompt: `Crea una carta de presentación convincente para esta posición:

POSICIÓN: [Título del puesto]
EMPRESA: [Nombre de la empresa]
MI PERFIL: [Breve descripción de tu experiencia y habilidades]

INSTRUCCIONES:
1. Investiga la empresa y menciona algo específico sobre su misión/productos
2. Conecta mi experiencia con los requisitos del puesto
3. Usa un tono profesional pero auténtico
4. Incluye una llamada a la acción clara
5. Máximo 3 párrafos

Estructura:
- Párrafo 1: Por qué me interesa la empresa y el puesto
- Párrafo 2: Cómo mi experiencia se alinea con sus necesidades
- Párrafo 3: Propuesta de valor y próximos pasos`,
    category: 'cover_letters',
    difficulty: 'intermediate',
    expectedOutput: 'Carta de presentación personalizada y persuasiva',
    tips: [
      'Investiga la cultura de la empresa',
      'Menciona logros específicos con números',
      'Personaliza cada carta (no uses plantillas genéricas)'
    ]
  },
  {
    id: 'interview-prep-1',
    title: 'Simulación de entrevista técnica',
    prompt: `Actúa como un entrevistador técnico senior para el puesto de [TÍTULO DEL PUESTO]. 

CONTEXTO:
- Empresa: [Nombre de la empresa]
- Nivel: [Junior/Mid/Senior]
- Tecnologías: [Lista de tecnologías relevantes]

INSTRUCCIONES:
1. Haz 5 preguntas técnicas progresivas (de fácil a difícil)
2. Para cada pregunta, proporciona:
   - La pregunta
   - Qué está evaluando
   - Respuesta esperada
   - Puntos clave a mencionar
3. Incluye 2 preguntas de comportamiento (STAR method)
4. Termina con preguntas que el candidato puede hacer

Formato:
PREGUNTA 1: [Pregunta técnica]
EVALÚA: [Habilidad/conocimiento]
RESPUESTA ESPERADA: [Respuesta ideal]
PUNTOS CLAVE: [Lista de puntos importantes]`,
    category: 'interview_prep',
    difficulty: 'advanced',
    expectedOutput: 'Simulación completa de entrevista con preguntas y respuestas',
    tips: [
      'Practica explicar conceptos técnicos en términos simples',
      'Prepara ejemplos específicos de proyectos anteriores',
      'Investiga las tecnologías que usa la empresa'
    ]
  },
  {
    id: 'portfolio-1',
    title: 'Descripción de proyecto para portfolio',
    prompt: `Crea una descripción profesional para mi proyecto de portfolio:

PROYECTO: [Nombre del proyecto]
TECNOLOGÍAS: [Lista de tecnologías usadas]
DESCRIPCIÓN ACTUAL: [Lo que tienes actualmente]

INSTRUCCIONES:
1. Escribe una descripción de 2-3 párrafos
2. Incluye el problema que resolvió
3. Explica la solución técnica
4. Menciona los resultados/impacto
5. Incluye tecnologías y metodologías usadas
6. Usa un tono profesional pero accesible

Estructura:
- Contexto: ¿Qué problema resolvió?
- Solución: ¿Cómo lo construiste?
- Tecnologías: ¿Qué herramientas usaste?
- Resultado: ¿Qué impacto tuvo?
- Aprendizajes: ¿Qué aprendiste?`,
    category: 'portfolio',
    difficulty: 'intermediate',
    expectedOutput: 'Descripción profesional y atractiva del proyecto',
    tips: [
      'Incluye métricas y números cuando sea posible',
      'Menciona desafíos técnicos específicos que superaste',
      'Explica el impacto del proyecto en usuarios o negocio'
    ]
  }
];

// Ejemplos prácticos de uso
const aiExamples: AIExample[] = [
  {
    id: 'example-1',
    title: 'Optimización de CV para Frontend Developer',
    input: `Oferta: "Buscamos Frontend Developer con React, TypeScript y experiencia en e-commerce"

CV Original:
"Desarrollé aplicaciones web usando JavaScript y librerías modernas"

CV Optimizado:
"Desarrollé 3 aplicaciones e-commerce con React y TypeScript, mejorando la conversión en 25% y reduciendo el tiempo de carga en 40%"`,
    output: `El CV optimizado incluye:
- Tecnologías específicas mencionadas en la oferta
- Métricas cuantificables (25% mejora, 40% reducción)
- Contexto relevante (e-commerce)
- Resultados medibles`,
    explanation: 'La IA identificó las palabras clave (React, TypeScript, e-commerce) y sugirió métricas específicas para hacer el CV más relevante.',
    category: 'cv_optimization'
  },
  {
    id: 'example-2',
    title: 'Carta de presentación para startup tech',
    input: `Empresa: Startup fintech
Posición: Full Stack Developer
Mi perfil: 2 años de experiencia, proyectos con React y Node.js`,
    output: `Estimado equipo de [Startup],

Me emociona la oportunidad de unirme a [Startup] como Full Stack Developer. Su misión de democratizar los servicios financieros mediante tecnología innovadora resuena profundamente con mi experiencia desarrollando soluciones que impactan directamente a los usuarios.

En mis 2 años como desarrollador, he construido aplicaciones full-stack que han servido a más de 10,000 usuarios, utilizando React para interfaces intuitivas y Node.js para APIs escalables. Mi proyecto más reciente, una plataforma de gestión financiera personal, redujo el tiempo de onboarding de usuarios en 60% mediante una UX optimizada.

Estoy entusiasmado por la posibilidad de contribuir a [Startup] con mi experiencia técnica y mi pasión por crear productos que realmente marquen la diferencia en la vida de las personas.

Saludos cordiales,
[Tu nombre]`,
    explanation: 'La carta conecta la experiencia del candidato con la misión de la empresa, incluye métricas específicas y demuestra conocimiento de la empresa.',
    category: 'cover_letters'
  }
];

// Módulos principales de IA para búsqueda de trabajo
export const aiJobSearchModules: AIJobSearchModule[] = [
  {
    id: 'ai-cv-optimization',
    title: 'Optimización de CV con IA',
    description: 'Aprende a usar ChatGPT y otras herramientas de IA para crear CVs que pasen los filtros ATS y llamen la atención de reclutadores',
    category: 'cv_optimization',
    tools: aiTools.filter(tool => tool.category === 'chatgpt' || tool.category === 'specialized'),
    prompts: aiPrompts.filter(prompt => prompt.category === 'cv_optimization'),
    examples: aiExamples.filter(example => example.category === 'cv_optimization')
  },
  {
    id: 'ai-cover-letters',
    title: 'Cartas de Presentación con IA',
    description: 'Domina el arte de escribir cartas de presentación personalizadas y persuasivas usando prompts efectivos',
    category: 'cover_letters',
    tools: aiTools.filter(tool => tool.category === 'chatgpt' || tool.category === 'claude'),
    prompts: aiPrompts.filter(prompt => prompt.category === 'cover_letters'),
    examples: aiExamples.filter(example => example.category === 'cover_letters')
  },
  {
    id: 'ai-interview-prep',
    title: 'Preparación de Entrevistas con IA',
    description: 'Simula entrevistas técnicas y de comportamiento, investiga empresas y prepara respuestas ganadoras',
    category: 'interview_prep',
    tools: aiTools.filter(tool => tool.category === 'chatgpt' || tool.category === 'gemini'),
    prompts: aiPrompts.filter(prompt => prompt.category === 'interview_prep'),
    examples: aiExamples.filter(example => example.category === 'interview_prep')
  },
  {
    id: 'ai-portfolio',
    title: 'Portfolio y Marca Personal con IA',
    description: 'Crea descripciones de proyectos impactantes, genera contenido para redes sociales y construye tu marca personal',
    category: 'portfolio',
    tools: aiTools.filter(tool => tool.category === 'chatgpt' || tool.category === 'claude'),
    prompts: aiPrompts.filter(prompt => prompt.category === 'portfolio'),
    examples: aiExamples.filter(example => example.category === 'portfolio')
  },
  {
    id: 'ai-networking',
    title: 'Networking y LinkedIn con IA',
    description: 'Optimiza tu perfil de LinkedIn, genera mensajes de networking efectivos y automatiza tu presencia profesional',
    category: 'networking',
    tools: aiTools.filter(tool => tool.category === 'chatgpt' || tool.category === 'gemini'),
    prompts: [
      {
        id: 'linkedin-optimization',
        title: 'Optimizar perfil de LinkedIn',
        prompt: `Analiza mi perfil de LinkedIn y sugiere mejoras:

PERFIL ACTUAL:
[Pega aquí tu perfil actual]

OBJETIVO: [Posición que buscas]

INSTRUCCIONES:
1. Analiza mi headline actual
2. Sugiere mejoras en el resumen
3. Identifica keywords relevantes para mi industria
4. Sugiere contenido para publicar
5. Recomienda conexiones estratégicas

Formato:
- HEADLINE OPTIMIZADO: [nueva versión]
- RESUMEN MEJORADO: [versión optimizada]
- KEYWORDS CLAVE: [lista de palabras clave]
- CONTENIDO SUGERIDO: [ideas de posts]
- CONEXIONES ESTRATÉGICAS: [tipos de personas a conectar]`,
        category: 'networking',
        difficulty: 'intermediate',
        expectedOutput: 'Perfil de LinkedIn optimizado con estrategia de contenido',
        tips: [
          'Usa keywords relevantes en tu industria',
          'Incluye métricas y logros específicos',
          'Mantén un tono profesional pero auténtico'
        ]
      }
    ],
    examples: []
  }
];

// Función helper para obtener módulos por categoría
export function getModulesByCategory(category: string): AIJobSearchModule[] {
  return aiJobSearchModules.filter(module => module.category === category);
}

// Función helper para obtener un módulo específico
export function getModuleById(id: string): AIJobSearchModule | undefined {
  return aiJobSearchModules.find(module => module.id === id);
}

// Función helper para buscar prompts por categoría
export function getPromptsByCategory(category: string): AIPrompt[] {
  return aiPrompts.filter(prompt => prompt.category === category);
}

// Función helper para obtener herramientas gratuitas
export function getFreeTools(): AIJobTool[] {
  return aiTools.filter(tool => tool.isFree);
}
