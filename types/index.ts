// Tipos principales de la aplicación

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type ResourceType = 'video' | 'article' | 'interactive' | 'project' | 'documentation' | 'original_content';
export type ContentSource = 'external' | 'original';

// Nuevo tipo para contenido original generado por IA
export interface OriginalContent {
  type: 'article' | 'video_script' | 'pdf_content';
  markdownContent: string; // Contenido en Markdown, fácil de renderizar
  videoScript?: {
    title: string;
    duration: string; // "5 min", "15 min"
    scenes: VideoScene[];
  };
  quizQuestions: QuizQuestion[];
  learningObjectives: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedReadingTime: number; // en minutos
  tags: string[];
  createdAt: string;
  lastUpdated: string;
}

export interface VideoScene {
  scene: number;
  visual: string; // Descripción de lo que se ve
  voiceover: string; // Texto del narrador
  duration: number; // duración en segundos
}

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  source: ContentSource; // 'external' | 'original'
  url?: string; // Solo si es contenido externo
  description: string;
  duration: string; // ej: "45 min", "2 hours"
  author: string;
  platform: string; // YouTube, Medium, LearningPaths, etc.
  thumbnail?: string;
  affiliateLink?: string; // Si el recurso tiene link de afiliado asociado
  
  // NUEVOS CAMPOS - Idioma y Accesibilidad
  language: 'es' | 'en' | 'pt' | 'fr' | 'other'; // Idioma principal
  languageLabel?: string; // "🇪🇸 Español", "🇬🇧 English"
  hasSubtitles?: boolean; // Si tiene subtítulos disponibles
  subtitleLanguages?: string[]; // ['es', 'en', 'pt']
  isFree: boolean; // Validación: debe ser true siempre
  requiresAccount?: boolean; // Si necesita crear cuenta gratuita
  warning?: string; // Advertencias (ej: "Contenido en inglés")
  lastChecked?: string; // Última vez que verificamos el link (ISO date)
  
  // Video específico
  embedEnabled?: boolean; // Si se puede embeber (YouTube permite)
  youtubeId?: string; // ID del video para embed
  timestamps?: VideoTimestamp[]; // Marcadores de tiempo importantes
  
  // Contenido original (nuevo)
  originalContent?: OriginalContent; // Solo si source = 'original'
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  resources: Resource[];
  estimatedTime: string; // tiempo total del módulo
  skillsCovered: string[];
}

export interface LearningPath {
  id: string;
  slug: string; // para URLs SEO-friendly
  title: string;
  shortDescription: string;
  fullDescription: string;
  difficulty: DifficultyLevel;
  category: string;
  tags: string[];
  modules: Module[];
  totalDuration: string; // ej: "80 hours"
  studentsEnrolled: number;
  rating: number;
  outcomes: string[]; // Lo que lograrás al completar
  prerequisites: string[];
  thumbnail: string;
  icon: string; // emoji o nombre de icono
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  // SEO
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  // Monetización
  recommendedTools?: RecommendedTool[];
}

export interface RecommendedTool {
  name: string;
  description: string;
  affiliateUrl: string;
  price: string; // "Free" o "$9/mo"
  category: 'hosting' | 'design' | 'learning' | 'productivity' | 'other';
  icon?: string;
}

export interface UserProgress {
  userId: string;
  pathId: string;
  completedModules: string[]; // IDs de módulos completados
  completedResources: string[]; // IDs de recursos completados
  startedAt: string;
  lastAccessedAt: string;
  completionPercentage: number;
  certificateIssued?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  pathCount: number;
}

// Tipos para Analytics y Monetización
export interface PageViewEvent {
  page: string;
  timestamp: number;
  userId?: string;
  referrer?: string;
}

export interface AffiliateClickEvent {
  affiliateId: string;
  toolName: string;
  pathId: string;
  timestamp: number;
  userId?: string;
}

// Nuevos tipos para features Phase 2
export interface VideoTimestamp {
  time: number; // en segundos
  label: string; // "Instalación de Node.js"
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore: number; // porcentaje, ej: 70
  timeLimit?: number; // minutos (opcional)
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'code-output';
  question: string;
  code?: string; // Si type = 'code-output'
  options: string[];
  correctAnswer: number; // índice de la respuesta correcta
  explanation: string; // Por qué es correcta
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Note {
  id: string;
  userId: string;
  resourceId: string;
  moduleId: string;
  pathId: string;
  content: string;
  createdAt: string;
  videoTimestamp?: number; // Si es una nota en un video
  tags?: string[];
}

// Sistema de Certificados
export interface Certificate {
  id: string; // Hash único generado
  userId: string;
  pathId: string;
  pathTitle: string;
  studentName: string;
  issuedAt: string;
  completedAt: string;
  score: number; // Puntuación final
  verificationUrl: string; // URL pública para verificar
  downloadUrl: string; // URL para descargar PDF
  linkedinShareUrl: string; // URL para compartir en LinkedIn
}

// Módulo de IA para Búsqueda de Trabajo
export interface AIJobSearchModule {
  id: string;
  title: string;
  description: string;
  category: 'cv_optimization' | 'cover_letters' | 'interview_prep' | 'portfolio' | 'networking';
  tools: AIJobTool[];
  prompts: AIPrompt[];
  examples: AIExample[];
}

export interface AIJobTool {
  name: string;
  description: string;
  url: string;
  isFree: boolean;
  category: 'chatgpt' | 'claude' | 'gemini' | 'specialized' | 'other';
  useCase: string;
}

export interface AIPrompt {
  id: string;
  title: string;
  prompt: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  expectedOutput: string;
  tips: string[];
}

export interface AIExample {
  id: string;
  title: string;
  input: string;
  output: string;
  explanation: string;
  category: string;
}

// Sistema de Generación de Contenido con IA
export interface ContentGenerationRequest {
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  targetAudience: string;
  learningObjectives: string[];
  estimatedDuration: string;
  format: 'article' | 'video_script' | 'interactive';
  language: 'es' | 'en';
}

export interface GeneratedContent {
  id: string;
  request: ContentGenerationRequest;
  content: OriginalContent;
  status: 'generated' | 'reviewed' | 'approved' | 'published';
  generatedAt: string;
  reviewedAt?: string;
  approvedAt?: string;
  publishedAt?: string;
  reviewer?: string;
  notes?: string;
}

