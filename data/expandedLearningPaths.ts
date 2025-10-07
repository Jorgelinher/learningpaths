// Rutas de Aprendizaje Expandidas basadas en estándares internacionales
// Incluye contenido original generado por IA

import { LearningPath, Module, Resource, OriginalContent } from '@/types';

// Contenido original generado por IA para Frontend Developer
const frontendOriginalContent: OriginalContent[] = [
  {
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
  }
];

// Módulos expandidos para Frontend Developer
const expandedFrontendModules: Module[] = [
  {
    id: 'mod-fundamentals',
    title: 'Fundamentos de la Web',
    description: 'Aprende cómo funciona internet, HTML semántico, CSS avanzado y accesibilidad',
    order: 1,
    estimatedTime: '40 horas',
    skillsCovered: ['HTML5 Semántico', 'CSS Grid y Flexbox', 'Accesibilidad WCAG', 'Responsive Design'],
    resources: [
      // Contenido original
      {
        id: 'res-original-1',
        title: 'Cómo Funciona Internet: DNS, HTTP y HTTPS',
        type: 'original_content',
        source: 'original',
        description: 'Explicación completa de los fundamentos de internet',
        duration: '30 min',
        author: 'LearningPaths AI',
        platform: 'LearningPaths',
        language: 'es',
        languageLabel: '🇪🇸 Español',
        isFree: true,
        originalContent: {
          type: 'article',
          markdownContent: `# Cómo Funciona Internet: DNS, HTTP y HTTPS

## 1. La Analogía del Sistema Postal

Internet funciona como un sistema postal gigante. Cuando escribes una dirección web (como google.com), es como escribir una dirección en una carta. Pero las computadoras no entienden "google.com", necesitan números (direcciones IP).

## 2. DNS: El Directorio Telefónico de Internet

El DNS (Domain Name System) es como un directorio telefónico gigante que traduce nombres amigables a direcciones IP.

\`\`\`javascript
// Cuando escribes "google.com"
// El DNS busca: google.com → 142.250.191.14
\`\`\`

## 3. HTTP vs HTTPS: La Diferencia de Seguridad

- **HTTP**: Como enviar una postal (cualquiera puede leerla)
- **HTTPS**: Como enviar una carta en un sobre sellado (encriptada)

## 4. El Viaje de una Petición Web

1. Escribes "google.com" en el navegador
2. El DNS traduce a una IP
3. Tu navegador envía una petición HTTP/HTTPS
4. El servidor responde con la página web
5. Tu navegador renderiza la página`,
          videoScript: {
            title: "Internet en 3 Minutos",
            duration: "3 min",
            scenes: [
              {
                scene: 1,
                visual: "Animación de una carta siendo enviada por correo",
                voiceover: "Internet es como un sistema postal gigante. Cuando escribes una dirección web, es como enviar una carta.",
                duration: 30
              }
            ]
          },
          quizQuestions: [
            {
              id: 'q-dns-1',
              type: 'multiple-choice',
              question: '¿Qué hace el DNS?',
              options: [
                'Encripta las páginas web',
                'Traduce nombres de dominio a direcciones IP',
                'Acelera la carga de páginas',
                'Protege contra virus'
              ],
              correctAnswer: 1,
              explanation: 'El DNS (Domain Name System) traduce nombres amigables como "google.com" a direcciones IP numéricas.',
              difficulty: 'easy'
            }
          ],
          learningObjectives: [
            'Entender cómo funciona el DNS',
            'Diferenciar entre HTTP y HTTPS',
            'Comprender el flujo de una petición web'
          ],
          difficulty: 'easy',
          estimatedReadingTime: 5,
          tags: ['internet', 'dns', 'http', 'web'],
          createdAt: '2025-01-15T10:00:00Z',
          lastUpdated: '2025-01-15T10:00:00Z'
        }
      },
      // Contenido externo existente
      {
        id: 'res-1',
        title: 'HTML desde CERO - Curso Completo en Español',
        type: 'video',
        source: 'external',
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
        lastChecked: '2025-10-06'
      }
    ]
  },
  {
    id: 'mod-javascript-advanced',
    title: 'JavaScript a Profundidad',
    description: 'Domina JavaScript moderno, asincronía, paradigmas de programación y conceptos avanzados',
    order: 2,
    estimatedTime: '50 horas',
    skillsCovered: ['ES6+ Features', 'Async/Await', 'Closures', 'Prototypes', 'Functional Programming'],
    resources: [
      // Contenido original sobre Promises
      {
        id: 'res-original-promises',
        title: 'Promises y Async/Await en JavaScript',
        type: 'original_content',
        source: 'original',
        description: 'Guía completa sobre programación asíncrona en JavaScript',
        duration: '45 min',
        author: 'LearningPaths AI',
        platform: 'LearningPaths',
        language: 'es',
        languageLabel: '🇪🇸 Español',
        isFree: true,
        originalContent: frontendOriginalContent[0]
      },
      // Contenido externo existente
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
        lastChecked: '2025-10-06'
      }
    ]
  },
  {
    id: 'mod-tools',
    title: 'Herramientas del Desarrollador',
    description: 'Git, terminal, build tools modernos y manejo de paquetes',
    order: 3,
    estimatedTime: '20 horas',
    skillsCovered: ['Git y GitHub', 'Terminal/Línea de Comandos', 'Vite', 'NPM/Yarn', 'VS Code'],
    resources: [
      {
        id: 'res-11',
        title: 'Git y GitHub desde Cero en Español',
        type: 'video',
        source: 'external',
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
        lastChecked: '2025-10-06'
      }
    ]
  },
  {
    id: 'mod-react-advanced',
    title: 'React Avanzado',
    description: 'Hooks avanzados, manejo de estado, testing y optimización',
    order: 4,
    estimatedTime: '40 horas',
    skillsCovered: ['React Hooks Avanzados', 'Context API', 'Redux Toolkit', 'Testing con Jest', 'Performance'],
    resources: [
      {
        id: 'res-13',
        title: 'React desde Cero - Curso Completo en Español',
        type: 'video',
        source: 'external',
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
        lastChecked: '2025-10-06'
      }
    ]
  },
  {
    id: 'mod-typescript',
    title: 'TypeScript y Ecosistema Moderno',
    description: 'TypeScript, Next.js, testing y herramientas modernas',
    order: 5,
    estimatedTime: '30 horas',
    skillsCovered: ['TypeScript', 'Next.js', 'Testing', 'APIs', 'Deployment'],
    resources: [
      {
        id: 'res-17',
        title: 'TypeScript desde Cero - Curso en Español',
        type: 'video',
        source: 'external',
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
        lastChecked: '2025-10-06'
      }
    ]
  },
  {
    id: 'mod-performance',
    title: 'Performance y Optimización',
    description: 'Core Web Vitals, optimización de imágenes, code splitting y métricas',
    order: 6,
    estimatedTime: '20 horas',
    skillsCovered: ['Core Web Vitals', 'Image Optimization', 'Code Splitting', 'Bundle Analysis', 'Monitoring'],
    resources: [
      // Contenido original sobre performance
      {
        id: 'res-original-performance',
        title: 'Core Web Vitals: LCP, FID y CLS Explicados',
        type: 'original_content',
        source: 'original',
        description: 'Guía completa sobre las métricas de rendimiento web más importantes',
        duration: '25 min',
        author: 'LearningPaths AI',
        platform: 'LearningPaths',
        language: 'es',
        languageLabel: '🇪🇸 Español',
        isFree: true,
        originalContent: {
          type: 'article',
          markdownContent: `# Core Web Vitals: Las Métricas que Importan

## 1. ¿Qué son los Core Web Vitals?

Los Core Web Vitals son las métricas más importantes que Google usa para medir la experiencia del usuario en tu sitio web. Son como el "reporte card" de tu página.

## 2. LCP (Largest Contentful Paint)

**¿Qué mide?** Cuánto tarda en cargar el elemento más grande de tu página.

**Objetivo:** Menos de 2.5 segundos

**Cómo mejorarlo:**
- Optimiza imágenes grandes
- Usa lazy loading
- Minimiza CSS y JavaScript

## 3. FID (First Input Delay)

**¿Qué mide?** Cuánto tarda en responder cuando el usuario hace clic por primera vez.

**Objetivo:** Menos de 100 milisegundos

**Cómo mejorarlo:**
- Reduce JavaScript bloqueante
- Usa code splitting
- Optimiza el bundle

## 4. CLS (Cumulative Layout Shift)

**¿Qué mide?** Cuánto se "mueve" el contenido mientras carga.

**Objetivo:** Menos de 0.1

**Cómo mejorarlo:**
- Define dimensiones para imágenes
- Evita insertar contenido dinámico
- Usa font-display: swap`,
          videoScript: {
            title: "Core Web Vitals en 2 Minutos",
            duration: "2 min",
            scenes: [
              {
                scene: 1,
                visual: "Gráfico mostrando las 3 métricas principales",
                voiceover: "Los Core Web Vitals son 3 métricas clave que Google usa para medir la experiencia del usuario.",
                duration: 20
              }
            ]
          },
          quizQuestions: [
            {
              id: 'q-cwv-1',
              type: 'multiple-choice',
              question: '¿Cuál es el objetivo de LCP?',
              options: [
                'Menos de 1 segundo',
                'Menos de 2.5 segundos',
                'Menos de 5 segundos',
                'No importa el tiempo'
              ],
              correctAnswer: 1,
              explanation: 'LCP debe ser menor a 2.5 segundos para considerarse "bueno" según Google.',
              difficulty: 'easy'
            }
          ],
          learningObjectives: [
            'Entender qué son los Core Web Vitals',
            'Saber cómo medir y mejorar LCP, FID y CLS',
            'Implementar optimizaciones básicas de performance'
          ],
          difficulty: 'medium',
          estimatedReadingTime: 6,
          tags: ['performance', 'core-web-vitals', 'optimization', 'seo'],
          createdAt: '2025-01-15T10:00:00Z',
          lastUpdated: '2025-01-15T10:00:00Z'
        }
      }
    ]
  },
  {
    id: 'mod-professional',
    title: 'Preparación Profesional',
    description: 'Algoritmos, portfolio, entrevistas técnicas y búsqueda de trabajo con IA',
    order: 7,
    estimatedTime: '25 horas',
    skillsCovered: ['Algoritmos Básicos', 'Portfolio Building', 'Technical Interviews', 'AI Job Search', 'Networking'],
    resources: [
      // Contenido original sobre búsqueda de trabajo con IA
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
        originalContent: {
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
      }
    ]
  }
];

// Ruta expandida de Frontend Developer
export const expandedFrontendPath: LearningPath = {
  id: 'frontend-developer-2025-expanded',
  slug: 'frontend-developer-completo-2025-expandido',
  title: 'Desarrollador Frontend Completo 2025 - Edición Expandida',
  shortDescription: 'Ruta completa y actualizada para convertirte en desarrollador frontend profesional. Incluye contenido original, herramientas modernas y preparación para el mercado laboral con IA.',
  fullDescription: 'Esta ruta expandida combina el mejor contenido curado en español con contenido original generado por IA. Aprenderás desde fundamentos web hasta conceptos avanzados, incluyendo preparación profesional y uso de IA para búsqueda de trabajo. Perfecta para principiantes que quieren una formación completa y actualizada.',
  difficulty: 'beginner',
  category: 'web-dev',
  tags: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Git', 'Frontend', 'IA', 'Job Search'],
  totalDuration: '225 horas',
  studentsEnrolled: 0, // Nueva ruta
  rating: 0, // Sin calificaciones aún
  outcomes: [
    'Crear aplicaciones web modernas y responsive',
    'Dominar JavaScript ES6+ y programación asíncrona',
    'Construir aplicaciones con React y TypeScript',
    'Optimizar performance y Core Web Vitals',
    'Usar IA para optimizar CV y encontrar trabajo',
    'Prepararte para entrevistas técnicas',
    'Construir un portfolio profesional'
  ],
  prerequisites: [
    'Ninguno - empezamos desde cero',
    'Una computadora con internet',
    'Ganas de aprender y practicar'
  ],
  thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
  icon: '💻',
  featured: true,
  createdAt: '2025-01-15',
  updatedAt: '2025-01-15',
  metaTitle: 'Desarrollador Frontend Completo 2025 - Ruta Expandida con IA | LearningPaths',
  metaDescription: 'Ruta completa para desarrollador frontend con contenido original, herramientas modernas y preparación laboral con IA. 100% en español.',
  keywords: [
    'desarrollador frontend 2025',
    'curso react typescript español',
    'aprender javascript gratis',
    'preparación entrevistas técnicas',
    'cv optimización ia',
    'portfolio desarrollador'
  ],
  modules: expandedFrontendModules,
  recommendedTools: [
    {
      name: 'Visual Studio Code',
      description: 'El mejor editor de código gratuito con extensiones para desarrollo web',
      affiliateUrl: 'https://code.visualstudio.com/',
      price: 'Gratis',
      category: 'productivity',
      icon: '💻'
    },
    {
      name: 'GitHub',
      description: 'Plataforma esencial para control de versiones y colaboración',
      affiliateUrl: 'https://github.com',
      price: 'Gratis',
      category: 'productivity',
      icon: '🐙'
    },
    {
      name: 'ChatGPT',
      description: 'Asistente de IA para optimizar CV, preparar entrevistas y resolver dudas',
      affiliateUrl: 'https://chat.openai.com',
      price: 'Gratis',
      category: 'productivity',
      icon: '🤖'
    }
  ]
};

// Función para obtener la ruta expandida
export function getExpandedFrontendPath(): LearningPath {
  return expandedFrontendPath;
}

// Función para obtener módulos con contenido original
export function getModulesWithOriginalContent(): Module[] {
  return expandedFrontendModules.filter(module => 
    module.resources.some(resource => resource.source === 'original')
  );
}
