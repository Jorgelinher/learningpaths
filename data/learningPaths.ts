import { LearningPath, Category, OriginalContent } from '@/types';

// CATEGORÍAS
export const categories: Category[] = [
  {
    id: 'web-dev',
    name: 'Desarrollo Web',
    slug: 'desarrollo-web',
    description: 'Aprende a crear sitios y aplicaciones web desde cero',
    icon: '💻',
    pathCount: 4,
  },
  {
    id: 'design',
    name: 'Diseño',
    slug: 'diseno',
    description: 'UX/UI, diseño gráfico y herramientas creativas',
    icon: '🎨',
    pathCount: 2,
  },
  {
    id: 'data',
    name: 'Data Science',
    slug: 'data-science',
    description: 'Análisis de datos, ML y visualización',
    icon: '📊',
    pathCount: 2,
  },
  {
    id: 'marketing',
    name: 'Marketing Digital',
    slug: 'marketing-digital',
    description: 'SEO, redes sociales, content marketing y más',
    icon: '📈',
    pathCount: 2,
  },
];

// CONTENIDO ORIGINAL GENERADO POR IA
const originalContent: { [key: string]: OriginalContent } = {
  'promises-javascript': {
    type: 'article',
    markdownContent: `# Promises en JavaScript: La Analogía del Restaurante

## 1. La Analogía del Restaurante: ¿Qué es una Promesa?

Imagina que vas a un restaurante de comida rápida. Pides una hamburguesa. El cajero no te hace esperar ahí hasta que esté lista; en su lugar, te da un ticket con un número. Ese ticket es una **promesa**: una promesa de que recibirás tu hamburguesa en el futuro.

Con ese ticket (la promesa), puedes ir a sentarte, revisar tu teléfono, etc. No estás bloqueado. Cuando la hamburguesa está lista, gritan tu número. En ese momento, la promesa se "resuelve": canjeas tu ticket por la comida. Si se acabaron las hamburguesas, la promesa se "rechaza": te avisan que no pueden cumplirla.

En JavaScript, una \`Promise\` es exactamente eso: un objeto que representa la eventual finalización (o fallo) de una operación asíncrona.

## 2. Creando Nuestra Primera Promesa (El Cocinero)

Así se ve una promesa en código. Imagina que somos el cocinero que promete preparar la comida.

\`\`\`javascript
const prepararComida = new Promise((resolve, reject) => {
  // Simulamos que la comida tarda 2 segundos en prepararse
  setTimeout(() => {
    const comidaLista = true;
    if (comidaLista) {
      resolve("¡Tu hamburguesa está lista!"); // La promesa se cumplió
    } else {
      reject("Lo sentimos, nos quedamos sin hamburguesas."); // La promesa falló
    }
  }, 2000);
});
\`\`\`

## 3. Consumiendo la Promesa (El Cliente)

Ahora, como cliente, usamos \`.then()\` para cuando la promesa se cumple y \`.catch()\` para cuando falla.

\`\`\`javascript
console.log("Haciendo el pedido...");

prepararComida
  .then((mensaje) => {
    // Esto se ejecuta si la promesa llama a resolve()
    console.log("Éxito:", mensaje); 
  })
  .catch((error) => {
    // Esto se ejecuta si la promesa llama a reject()
    console.error("Error:", error);
  });
  
console.log("Mientras espero, puedo hacer otras cosas...");
\`\`\`

## 4. Encadenamiento: Pedir Papas Fritas Después

La magia de las promesas es encadenarlas.

\`\`\`javascript
prepararComida
  .then(mensaje => {
    console.log(mensaje);
    return new Promise(resolve => {
      setTimeout(() => resolve("Aquí tienes tus papas fritas."), 1000);
    });
  })
  .then(mensajePapas => {
    console.log(mensajePapas);
  })
  .catch(error => {
    console.error(error);
  });
\`\`\`

## Resumen Clave
- Una **Promise** es un marcador de posición para un valor futuro
- Tiene 3 estados: \`pending\` (esperando), \`fulfilled\` (resuelta), \`rejected\` (rechazada)
- Se consume con \`.then()\` para el éxito y \`.catch()\` para el error`,
    videoScript: {
      title: "Promises en JavaScript en 2 Minutos",
      duration: "2 min",
      scenes: [
        {
          scene: 1,
          visual: "Animación simple de un restaurante. Un cliente pide, un cajero le da un ticket numerado.",
          voiceover: "Imagina que pides comida. No te quedas parado esperando, ¿verdad? Te dan un ticket, una 'promesa' de que tu comida llegará. En JavaScript, una Promise es igual: un objeto que representa un valor que estará disponible en el futuro.",
          duration: 30
        },
        {
          scene: 2,
          visual: "Aparece un bloque de código simple: new Promise((resolve, reject) => { ... }). La palabra 'resolve' se ilumina en verde y 'reject' en rojo.",
          voiceover: "Una promesa se crea con dos funciones: 'resolve', si todo sale bien, y 'reject', si algo falla. Es como si el cocinero te dijera '¡Listo!' o '¡Se acabó!'.",
          duration: 30
        },
        {
          scene: 3,
          visual: "Aparece otro bloque de código: miPromesa.then(...).catch(...). El bloque .then() se ilumina en verde y el .catch() en rojo.",
          voiceover: "Para recibir el resultado, usamos '.then()' para el caso de éxito, y '.catch()' para manejar cualquier error. Así, tu código no se detiene y puede seguir haciendo otras tareas mientras espera.",
          duration: 30
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q-promises-1',
        type: 'multiple-choice',
        question: 'Una Promise en JavaScript representa...',
        options: [
          'Un valor que ya está disponible.',
          'La eventual finalización o fallo de una operación asíncrona.',
          'Una función que se ejecuta inmediatamente.',
          'Un error en el código.'
        ],
        correctAnswer: 1,
        explanation: 'Una Promise es un objeto que actúa como un marcador de posición para un resultado futuro, que puede ser exitoso (finalización) o no (fallo).',
        difficulty: 'easy'
      },
      {
        id: 'q-promises-2',
        type: 'code-output',
        question: '¿Qué se imprimirá en la consola?',
        code: 'const miPromesa = new Promise(resolve => resolve("Éxito")); miPromesa.then(res => console.log(res)); console.log("Final");',
        options: [
          'Éxito, Final',
          'Final, Éxito',
          'Solo Éxito',
          'Solo Final'
        ],
        correctAnswer: 1,
        explanation: 'El código síncrono ("Final") se ejecuta primero. El callback de .then() es asíncrono y se ejecuta después, una vez que la pila de llamadas principal está vacía.',
        difficulty: 'medium'
      }
    ],
    learningObjectives: [
      'Entender qué es una Promise y para qué sirve',
      'Crear y consumir Promises para manejar operaciones asíncronas',
      'Encadenar múltiples Promises usando .then() y manejar errores con .catch()'
    ],
    difficulty: 'medium',
    estimatedReadingTime: 8,
    tags: ['javascript', 'promises', 'async', 'programming'],
    createdAt: '2025-01-15T10:00:00Z',
    lastUpdated: '2025-01-15T10:00:00Z'
  },
  'ai-job-search': {
    type: 'article',
    markdownContent: `# Usar IA para Optimizar tu CV y Encontrar Trabajo

## 1. La Revolución de la IA en la Búsqueda de Trabajo

La IA ha cambiado completamente cómo buscamos trabajo. Ahora puedes usar ChatGPT, Claude y otras herramientas para optimizar tu CV, escribir cartas de presentación y prepararte para entrevistas.

## 2. Optimización de CV con ChatGPT

### Prompt Efectivo:
\`\`\`
Analiza esta oferta de trabajo y adapta mi CV:

OFERTA: [Pega la descripción completa]
MI CV: [Pega tu CV actual]

INSTRUCCIONES:
1. Identifica las palabras clave más importantes
2. Sugiere cambios específicos en mi CV
3. Reorganiza las secciones si es necesario
4. Mantén la veracidad de la información
\`\`\`

## 3. Cartas de Presentación Personalizadas

### Prompt para Carta de Presentación:
\`\`\`
Crea una carta de presentación para:

POSICIÓN: [Título del puesto]
EMPRESA: [Nombre de la empresa]
MI PERFIL: [Breve descripción de tu experiencia]

INSTRUCCIONES:
1. Investiga la empresa y menciona algo específico
2. Conecta mi experiencia con los requisitos
3. Usa un tono profesional pero auténtico
4. Máximo 3 párrafos
\`\`\`

## 4. Preparación de Entrevistas con IA

### Simulación de Entrevista:
\`\`\`
Actúa como un entrevistador técnico para el puesto de [TÍTULO].

CONTEXTO:
- Empresa: [Nombre]
- Nivel: [Junior/Mid/Senior]
- Tecnologías: [Lista de tecnologías]

Haz 5 preguntas técnicas progresivas y 2 de comportamiento.
\`\`\`

## 5. Herramientas de IA Recomendadas

- **ChatGPT**: Para CV, cartas, preparación de entrevistas
- **Claude**: Para análisis profundo de ofertas
- **Gemini**: Para investigación de empresas
- **Resume.io**: Constructor de CV con IA
- **Jobscan**: Optimización para ATS

## 6. Estrategia de Aplicación Masiva

1. **Identifica 50 empresas** donde quieres trabajar
2. **Crea 3 versiones** de tu CV (startup, corporativo, remoto)
3. **Usa IA** para personalizar cada aplicación
4. **Automatiza** el seguimiento con templates
5. **Mide** qué funciona mejor

## 7. Networking Digital con IA

### Optimización de LinkedIn:
\`\`\`
Analiza mi perfil de LinkedIn y sugiere mejoras:

PERFIL: [Pega tu perfil]
OBJETIVO: [Posición que buscas]

Sugiere:
1. Headline optimizado
2. Resumen mejorado
3. Keywords relevantes
4. Contenido para publicar
\`\`\`

## 8. Métricas de Éxito

- **Tasa de respuesta**: >15% (vs 3% sin IA)
- **Entrevistas por mes**: 5-10 (vs 1-2 sin IA)
- **Ofertas recibidas**: 2-3x más
- **Tiempo de búsqueda**: 50% menos

## 9. Errores Comunes a Evitar

❌ **No uses prompts genéricos**
✅ **Personaliza cada prompt**

❌ **No copies y pegues directamente**
✅ **Revisa y adapta el contenido**

❌ **No mientas sobre tu experiencia**
✅ **Mejora la presentación de la verdad**

## 10. Próximos Pasos

1. **Crea tu prompt library** personalizada
2. **Practica** con 10 ofertas reales
3. **Mide resultados** y ajusta
4. **Comparte** con otros desarrolladores
5. **Mantente actualizado** con nuevas herramientas

La IA no reemplaza tu experiencia, la amplifica. Úsala como tu asistente personal en la búsqueda de trabajo.`,
    videoScript: {
      title: "IA para Búsqueda de Trabajo en 5 Minutos",
      duration: "5 min",
      scenes: [
        {
          scene: 1,
          visual: "Pantalla mostrando ChatGPT con un prompt de optimización de CV",
          voiceover: "La IA puede ser tu mejor aliada en la búsqueda de trabajo. Te mostramos cómo usar ChatGPT para optimizar tu CV.",
          duration: 60
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q-ai-job-1',
        type: 'multiple-choice',
        question: '¿Cuál es la tasa de respuesta típica con IA vs sin IA?',
        options: [
          '5% vs 3%',
          '15% vs 3%',
          '25% vs 10%',
          '50% vs 20%'
        ],
        correctAnswer: 1,
        explanation: 'Con IA puedes lograr una tasa de respuesta del 15% vs el 3% tradicional.',
        difficulty: 'easy'
      }
    ],
    learningObjectives: [
      'Usar ChatGPT para optimizar CVs y cartas de presentación',
      'Simular entrevistas técnicas con IA',
      'Implementar estrategia de aplicación masiva',
      'Optimizar perfil de LinkedIn con IA'
    ],
    difficulty: 'medium',
    estimatedReadingTime: 12,
    tags: ['ai', 'job-search', 'chatgpt', 'career', 'networking'],
    createdAt: '2025-01-15T10:00:00Z',
    lastUpdated: '2025-01-15T10:00:00Z'
  }
};

// LEARNING PATHS - OPTIMIZADOS PARA HISPANOHABLANTES
export const learningPaths: LearningPath[] = [
  {
    id: 'frontend-developer-2025',
    slug: 'frontend-developer-completo-2025',
    title: 'Desarrollador Frontend Completo 2025',
    shortDescription: 'Conviértete en desarrollador frontend profesional desde cero con HTML, CSS, JavaScript, React y más. 100% en español.',
    fullDescription: 'Ruta completa optimizada para hispanohablantes. Aprenderás HTML5, CSS3, JavaScript ES6+, Git, React y TypeScript con los mejores recursos en español y algunos en inglés con subtítulos. De cero a profesional.',
    difficulty: 'beginner',
    category: 'web-dev',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Git', 'Frontend'],
    totalDuration: '120 horas',
    studentsEnrolled: 1247,
    rating: 4.8,
    outcomes: [
      'Crear sitios web responsive desde cero',
      'Dominar JavaScript moderno (ES6+)',
      'Construir aplicaciones con React',
      'Usar Git y GitHub profesionalmente',
      'Prepararte para tu primer trabajo como frontend',
    ],
    prerequisites: ['Ninguno - empezamos desde cero', 'Una computadora con internet', 'Ganas de aprender'],
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    icon: '💻',
    featured: true,
    createdAt: '2025-01-15',
    updatedAt: '2025-10-06',
    metaTitle: 'Aprende Desarrollo Frontend Gratis en Español - Ruta Completa 2025',
    metaDescription: 'Ruta de aprendizaje 100% en español para convertirte en desarrollador frontend. HTML, CSS, JavaScript, React con los mejores recursos gratuitos.',
    keywords: ['aprender frontend gratis español', 'curso html css javascript español', 'tutorial react español', 'desarrollador web 2025'],
    modules: [
      {
        id: 'mod-1',
        title: 'Fundamentos: HTML y CSS',
        description: 'Aprende a estructurar y diseñar páginas web con HTML5 y CSS3',
        order: 1,
        estimatedTime: '30 horas',
        skillsCovered: ['HTML5 Semántico', 'CSS Flexbox y Grid', 'Responsive Design'],
        resources: [
          {
            id: 'res-1',
            title: 'HTML desde CERO - Curso Completo en Español',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=MJkdaVFHrto',
            description: 'Curso de 2 horas de HTML5 desde cero por Soy Dalto',
            duration: '2 horas',
            author: 'Soy Dalto',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            hasSubtitles: true,
            isFree: true,
            requiresAccount: false,
            embedEnabled: true,
            youtubeId: 'MJkdaVFHrto',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-2',
            title: 'CSS Completo desde Cero para Principiantes',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=wZniZEbPAzk',
            description: 'Curso completo de CSS3 en español - 3 horas',
            duration: '3 horas',
            author: 'Soy Dalto',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            hasSubtitles: true,
            isFree: true,
            embedEnabled: true,
            youtubeId: 'wZniZEbPAzk',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-3',
            title: 'Flexbox en 15 Minutos - Guía Visual',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=QPWaBAE0KHY',
            description: 'Aprende Flexbox de forma visual y práctica',
            duration: '15 min',
            author: 'Dorian Desings',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'QPWaBAE0KHY',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-4',
            title: 'CSS Grid en 15 Minutos',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=WQVKm0CDOso',
            description: 'Domina CSS Grid con ejemplos prácticos',
            duration: '15 min',
            author: 'Dorian Desings',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'WQVKm0CDOso',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-5',
            title: 'Proyecto: Landing Page Responsive desde Cero',
            type: 'project',
            url: 'https://www.youtube.com/watch?v=bVe68vkFS1M',
            description: 'Crea tu primera landing page profesional paso a paso',
            duration: '1 hora',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'bVe68vkFS1M',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'mod-2',
        title: 'JavaScript: De Cero a Héroe',
        description: 'Domina JavaScript moderno (ES6+) y sus conceptos fundamentales',
        order: 2,
        estimatedTime: '40 horas',
        skillsCovered: ['ES6+ Syntax', 'DOM Manipulation', 'Async/Await', 'APIs', 'Fetch'],
        resources: [
          {
            id: 'res-original-promises',
            title: 'Promises y Async/Await en JavaScript',
            type: 'original_content',
            source: 'original',
            description: 'Guía completa sobre programación asíncrona en JavaScript con analogías del mundo real',
            duration: '45 min',
            author: 'LearningPaths AI',
            platform: 'LearningPaths',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            originalContent: originalContent['promises-javascript']
          },
          {
            id: 'res-6',
            title: 'JavaScript Desde Cero - Curso Completo',
            type: 'video',
            source: 'external',
            url: 'https://www.youtube.com/watch?v=Z4TuS0HEJP8',
            description: 'Curso completo de JavaScript en español - 3 horas',
            duration: '3 horas',
            author: 'Soy Dalto',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'Z4TuS0HEJP8',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-7',
            title: 'JavaScript Moderno: ES6, ES7, ES8 y más',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=DqxGRhpRQsY',
            description: 'Aprende todas las características modernas de JavaScript',
            duration: '2.5 horas',
            author: 'MoureDev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'DqxGRhpRQsY',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-8',
            title: 'Manipulación del DOM con JavaScript',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=koiPxFFiqJ4',
            description: 'Aprende a manipular el DOM y crear interactividad',
            duration: '1.5 horas',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'koiPxFFiqJ4',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-9',
            title: 'Async/Await y Promesas en JavaScript',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=Q3HtXuDEy5s',
            description: 'Domina la programación asíncrona en JavaScript',
            duration: '45 min',
            author: 'MoureDev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'Q3HtXuDEy5s',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-10',
            title: 'Proyecto: To-Do List con JavaScript Vanilla',
            type: 'project',
            url: 'https://www.youtube.com/watch?v=W7Z6OMD9b5Q',
            description: 'Crea una aplicación de tareas completa con LocalStorage',
            duration: '1.5 horas',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'W7Z6OMD9b5Q',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'mod-3',
        title: 'Git y GitHub',
        description: 'Control de versiones esencial para todo desarrollador',
        order: 3,
        estimatedTime: '10 horas',
        skillsCovered: ['Git básico', 'Branches', 'GitHub', 'Colaboración', 'Pull Requests'],
        resources: [
          {
            id: 'res-11',
            title: 'Git y GitHub desde Cero en Español',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=3GymExBkKjE',
            description: 'Curso completo de Git y GitHub - 2 horas',
            duration: '2 horas',
            author: 'MoureDev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '3GymExBkKjE',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-12',
            title: 'Git para Principiantes - Guía Práctica',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=VdGzPZ31ts8',
            description: 'Aprende Git con ejemplos reales paso a paso',
            duration: '1 hora',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'VdGzPZ31ts8',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'mod-4',
        title: 'React - Biblioteca Frontend Más Popular',
        description: 'Construye interfaces de usuario modernas con React',
        order: 4,
        estimatedTime: '30 horas',
        skillsCovered: ['Components', 'Hooks', 'State', 'Props', 'React Router'],
        resources: [
          {
            id: 'res-13',
            title: 'React desde Cero - Curso Completo en Español',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=ladwC6Lrs-M',
            description: 'Curso completo de React 18 en español - 4 horas',
            duration: '4 horas',
            author: 'MoureDev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'ladwC6Lrs-M',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-14',
            title: 'React Hooks Explicado - Tutorial Completo',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=B_QVTPl_XDA',
            description: 'Entiende todos los hooks de React con ejemplos',
            duration: '2 horas',
            author: 'Midudev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'B_QVTPl_XDA',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-15',
            title: 'React Router v6 - Tutorial Completo',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=iPEIJf9XHiU',
            description: 'Aprende a crear rutas en tus aplicaciones React',
            duration: '1 hora',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'iPEIJf9XHiU',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-16',
            title: 'Proyecto Final: App Full Stack con React',
            type: 'project',
            url: 'https://www.youtube.com/watch?v=tBE_jyvNj4k',
            description: 'Crea una aplicación completa desde cero',
            duration: '3 horas',
            author: 'Fazt',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'tBE_jyvNj4k',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'mod-5',
        title: 'TypeScript - JavaScript con Superpoderes',
        description: 'Lleva tu JavaScript al siguiente nivel con TypeScript',
        order: 5,
        estimatedTime: '10 horas',
        skillsCovered: ['TypeScript Basics', 'Types', 'Interfaces', 'Generics'],
        resources: [
          {
            id: 'res-17',
            title: 'TypeScript desde Cero - Curso en Español',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=IHp3L02YHHk',
            description: 'Curso completo de TypeScript en español',
            duration: '2 horas',
            author: 'MoureDev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'IHp3L02YHHk',
            lastChecked: '2025-10-06',
          },
          {
            id: 'res-18',
            title: 'React con TypeScript - Tutorial Completo',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=2LkZnpjdB40',
            description: 'Integra TypeScript en tus proyectos React',
            duration: '1.5 horas',
            author: 'Midudev',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '2LkZnpjdB40',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'mod-professional',
        title: 'Preparación Profesional y Búsqueda de Trabajo con IA',
        description: 'Aprende a usar IA para optimizar tu CV, preparar entrevistas y encontrar trabajo',
        order: 6,
        estimatedTime: '15 horas',
        skillsCovered: ['CV Optimization', 'Interview Prep', 'AI Tools', 'Networking', 'Job Search Strategy'],
        resources: [
          {
            id: 'res-original-ai-job',
            title: 'Usar IA para Optimizar tu CV y Encontrar Trabajo',
            type: 'original_content',
            source: 'original',
            description: 'Guía completa para usar ChatGPT y otras IAs en tu búsqueda laboral',
            duration: '35 min',
            author: 'LearningPaths AI',
            platform: 'LearningPaths',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            originalContent: originalContent['ai-job-search']
          }
        ],
      },
    ],
    recommendedTools: [
      {
        name: 'Hostinger Web Hosting',
        description: 'Hosting rápido y económico para tus proyectos web. Ideal para portfolios.',
        affiliateUrl: 'https://hostinger.com?ref=learningpaths',
        price: 'Desde $2.99/mes',
        category: 'hosting',
        icon: '🌐',
      },
      {
        name: 'Visual Studio Code',
        description: 'El mejor editor de código gratuito. Esencial para desarrollo web.',
        affiliateUrl: 'https://code.visualstudio.com/',
        price: 'Gratis',
        category: 'productivity',
        icon: '💻',
      },
    ],
  },
  {
    id: 'ui-ux-designer-2025',
    slug: 'diseno-ui-ux-desde-cero',
    title: 'Diseñador UI/UX desde Cero en Español',
    shortDescription: 'Aprende diseño de experiencia de usuario y diseño de interfaces con Figma. 100% en español.',
    fullDescription: 'Conviértete en diseñador UI/UX profesional. Aprenderás principios de diseño, psicología del color, tipografía, diseño de interfaces, prototipado con Figma, investigación de usuarios y cómo construir un portfolio impresionante. Todo en español.',
    difficulty: 'beginner',
    category: 'design',
    tags: ['UI', 'UX', 'Figma', 'Diseño', 'Prototipado', 'User Research'],
    totalDuration: '60 horas',
    studentsEnrolled: 892,
    rating: 4.7,
    outcomes: [
      'Dominar Figma desde cero',
      'Crear wireframes y prototipos interactivos',
      'Aplicar principios de UX en proyectos reales',
      'Diseñar interfaces modernas y funcionales',
      'Construir un portfolio profesional',
    ],
    prerequisites: ['Ninguno - no necesitas saber diseño previo', 'Creatividad y atención al detalle'],
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    icon: '🎨',
    featured: true,
    createdAt: '2025-01-20',
    updatedAt: '2025-10-06',
    metaTitle: 'Aprende Diseño UI/UX Gratis en Español - Curso Completo con Figma',
    metaDescription: 'Ruta de aprendizaje 100% en español para convertirte en diseñador UI/UX. Figma, principios de diseño, prototipado y portfolio.',
    keywords: ['aprender diseño ux gratis español', 'curso figma español', 'ui ux designer español 2025', 'diseño interfaces'],
    modules: [
      {
        id: 'ux-mod-1',
        title: 'Fundamentos de UX Design',
        description: 'Entiende qué es UX y por qué es crucial en cualquier producto digital',
        order: 1,
        estimatedTime: '15 horas',
        skillsCovered: ['UX Principles', 'User Research', 'Design Thinking', 'Wireframing'],
        resources: [
          {
            id: 'ux-res-1',
            title: 'Curso Completo de UX Design desde Cero',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=6UAEX9gH3qU',
            description: 'Fundamentos de UX explicados de forma clara',
            duration: '3 horas',
            author: 'Diseño UX',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '6UAEX9gH3qU',
            lastChecked: '2025-10-06',
          },
          {
            id: 'ux-res-2',
            title: 'Design Thinking en 10 Minutos',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=_WI3B54m6SU',
            description: 'Aprende la metodología de Design Thinking',
            duration: '10 min',
            author: 'Platzi',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '_WI3B54m6SU',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'ux-mod-2',
        title: 'Figma - De Cero a Profesional',
        description: 'Aprende Figma desde cero hasta nivel profesional',
        order: 2,
        estimatedTime: '20 horas',
        skillsCovered: ['Figma Basics', 'Components', 'Auto Layout', 'Prototyping', 'Plugins'],
        resources: [
          {
            id: 'ux-res-3',
            title: 'Figma desde Cero - Curso Completo en Español',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=JKC1qYE_Aq8',
            description: 'Tutorial completo de Figma en español - 4 horas',
            duration: '4 horas',
            author: 'Edutin Academy',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'JKC1qYE_Aq8',
            lastChecked: '2025-10-06',
          },
          {
            id: 'ux-res-4',
            title: 'Auto Layout en Figma - Tutorial Completo',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=5JiSMd0d7Vg',
            description: 'Domina Auto Layout para diseños responsive',
            duration: '30 min',
            author: 'Lalo Suarez',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '5JiSMd0d7Vg',
            lastChecked: '2025-10-06',
          },
          {
            id: 'ux-res-5',
            title: 'Proyecto: Diseña una App Móvil Completa en Figma',
            type: 'project',
            url: 'https://www.youtube.com/watch?v=zkqSu88iONs',
            description: 'Proyecto paso a paso: app de delivery',
            duration: '2 horas',
            author: 'DevTalles',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'zkqSu88iONs',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'ux-mod-3',
        title: 'UI Design: Color, Tipografía y Composición',
        description: 'Aprende los fundamentos visuales del diseño de interfaces',
        order: 3,
        estimatedTime: '15 horas',
        skillsCovered: ['Color Theory', 'Typography', 'Visual Hierarchy', 'Design Systems'],
        resources: [
          {
            id: 'ux-res-6',
            title: 'Teoría del Color para Diseñadores',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=Zo5Ztjjp9ZY',
            description: 'Entiende cómo usar el color en tus diseños',
            duration: '30 min',
            author: 'Platzi',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'Zo5Ztjjp9ZY',
            lastChecked: '2025-10-06',
          },
          {
            id: 'ux-res-7',
            title: 'Tipografía para Diseñadores UI',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=0kV1vsPBRw0',
            description: 'Todo sobre tipografía en diseño digital',
            duration: '25 min',
            author: 'The Branding School',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: '0kV1vsPBRw0',
            lastChecked: '2025-10-06',
          },
        ],
      },
      {
        id: 'ux-mod-4',
        title: 'Portfolio y Primeros Pasos Profesionales',
        description: 'Crea un portfolio que te consiga trabajo',
        order: 4,
        estimatedTime: '10 horas',
        skillsCovered: ['Portfolio Building', 'Case Studies', 'Networking', 'Personal Brand'],
        resources: [
          {
            id: 'ux-res-8',
            title: 'Cómo Crear tu Portfolio de Diseño UI/UX',
            type: 'video',
            url: 'https://www.youtube.com/watch?v=iNbw4qFa4Sc',
            description: 'Estrategias para crear un portfolio ganador',
            duration: '20 min',
            author: 'Diseño UX',
            platform: 'YouTube',
            language: 'es',
            languageLabel: '🇪🇸 Español',
            isFree: true,
            embedEnabled: true,
            youtubeId: 'iNbw4qFa4Sc',
            lastChecked: '2025-10-06',
          },
        ],
      },
    ],
    recommendedTools: [
      {
        name: 'Figma',
        description: 'Herramienta de diseño UI/UX gratuita y colaborativa. Esencial para diseñadores.',
        affiliateUrl: 'https://www.figma.com',
        price: 'Gratis',
        category: 'design',
        icon: '🎨',
      },
      {
        name: 'Canva Pro',
        description: 'Crea diseños profesionales fácilmente. Ideal para redes sociales y presentaciones.',
        affiliateUrl: 'https://www.canva.com',
        price: '$12.99/mes',
        category: 'design',
        icon: '✨',
      },
    ],
  },
];

// Función helper para obtener paths por categoría
export function getPathsByCategory(categorySlug: string): LearningPath[] {
  return learningPaths.filter(path => {
    const category = categories.find(cat => cat.slug === categorySlug);
    return category && path.category === category.id;
  });
}

// Función helper para obtener paths destacados
export function getFeaturedPaths(): LearningPath[] {
  return learningPaths.filter(path => path.featured);
}

// Función helper para obtener un path por slug
export function getPathBySlug(slug: string): LearningPath | undefined {
  return learningPaths.find(path => path.slug === slug);
}

// Función helper para búsqueda
export function searchPaths(query: string): LearningPath[] {
  const lowerQuery = query.toLowerCase();
  return learningPaths.filter(path =>
    path.title.toLowerCase().includes(lowerQuery) ||
    path.shortDescription.toLowerCase().includes(lowerQuery) ||
    path.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// Función helper para filtrar por idioma
export function filterPathsByLanguage(language: 'es' | 'en' | 'all'): LearningPath[] {
  if (language === 'all') return learningPaths;
  
  return learningPaths.filter(path =>
    path.modules.every(module =>
      module.resources.every(resource => 
        language === 'es' 
          ? resource.language === 'es' 
          : (resource.language === 'en' && resource.hasSubtitles)
      )
    )
  );
}
