# 🎓 LearningPaths - Plataforma de Rutas de Aprendizaje Curadas

> **Organizamos el mejor contenido educativo gratuito de internet en rutas de aprendizaje claras y efectivas.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 Tabla de Contenidos

1. [Visión del Proyecto](#-visión-del-proyecto)
2. [Stack Tecnológico](#-stack-tecnológico)
3. [Instalación y Setup](#-instalación-y-setup)
4. [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
5. [Modelo de Negocio y Monetización](#-modelo-de-negocio-y-monetización)
6. [Estrategia SEO](#-estrategia-seo)
7. [Plan de Lanzamiento](#-plan-de-lanzamiento)
8. [Roadmap y Futuras Features](#-roadmap-y-futuras-features)
9. [Contribuir](#-contribuir)

---

## 🚀 Visión del Proyecto

### El Problema

Internet está saturado de recursos educativos gratuitos de alta calidad (YouTube, blogs, documentación), pero están **desorganizados y es abrumador** saber por dónde empezar y en qué orden aprender.

### La Solución

**LearningPaths** no crea contenido. **Curamos, organizamos y validamos** el mejor contenido gratuito existente en rutas de aprendizaje estructuradas, permitiendo a cualquier persona aprender habilidades digitales sin gastar un centavo.

### Propuesta Única de Valor

> "Aprende cualquier habilidad digital de forma gratuita, sin perderte. Rutas de aprendizaje curadas por expertos que organizan el mejor contenido de internet en tu camino personalizado hacia el éxito."

---

## 🛠️ Stack Tecnológico

### Frontend & Framework
- **Next.js 14+** con App Router (React Server Components)
- **TypeScript** para type safety
- **Tailwind CSS** para estilos responsive y modernos

### Gestión de Estado y Datos
- **Static Data** (JSON/TypeScript) para learning paths (por ahora)
- **LocalStorage** para tracking de progreso del usuario
- Futuro: Supabase/Firebase para backend completo

### SEO y Performance
- Server-Side Rendering (SSR) y Static Site Generation (SSG)
- Metadata dinámica optimizada para cada ruta
- Image optimization con Next.js Image
- Core Web Vitals optimizados

### Monetización
- **Google AdSense** (publicidad programática)
- **Affiliate Links** (enlaces de afiliados transparentes)
- Futuro: **Stripe** para suscripción Premium

### Analytics
- Google Analytics 4 (GA4)
- Custom event tracking para conversión de afiliados

---

## 📦 Instalación y Setup

### Prerrequisitos

- Node.js 18+ y npm 9+
- Git

> **⚠️ ¿No tienes Node.js instalado en Windows?** Lee la [Guía de Instalación para Windows](INSTALL_WINDOWS.md) primero.

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/learningpaths.git
cd learningpaths

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env.local (copiar de .env.example)
cp .env.example .env.local

# 4. Ejecutar en desarrollo
npm run dev

# 5. Abrir en el navegador
# http://localhost:3000
```

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Google AdSense
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX

# Google Analytics
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX

# Site URL (para producción)
NEXT_PUBLIC_SITE_URL=https://learningpaths.io

# Affiliate IDs (opcional)
HOSTINGER_AFFILIATE_ID=your_affiliate_id
DIGITALOCEAN_REFERRAL_CODE=your_referral_code
```

### Build para Producción

```bash
# Build optimizado
npm run build

# Previsualizar build de producción
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

---

## 🏗️ Arquitectura del Proyecto

```
learningpaths/
├── app/                          # App Router de Next.js
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Layout principal con Header/Footer
│   ├── globals.css               # Estilos globales
│   ├── rutas/                    # Rutas de aprendizaje
│   │   ├── page.tsx              # Listado de todas las rutas
│   │   └── [slug]/               # Ruta dinámica de detalle
│   │       └── page.tsx          # Página de detalle de una ruta
│   ├── categorias/               # Páginas de categorías
│   └── sobre-nosotros/           # Página About Us
│
├── components/                   # Componentes React reutilizables
│   ├── layout/
│   │   ├── Header.tsx            # Navigation bar
│   │   └── Footer.tsx            # Footer con links
│   ├── monetization/
│   │   ├── AdSenseScript.tsx     # Script de AdSense
│   │   ├── AdBanner.tsx          # Componente de banners de ads
│   │   └── AffiliateCard.tsx     # Card para herramientas recomendadas
│   ├── PathCard.tsx              # Card de ruta de aprendizaje
│   ├── ProgressTracker.tsx       # Tracker de progreso del usuario
│   └── ModuleAccordion.tsx       # Accordion de módulos con recursos
│
├── data/                         # Datos estáticos
│   └── learningPaths.ts          # Learning paths con contenido curado
│
├── lib/                          # Utilidades y helpers
│   └── progressManager.ts        # Sistema de gestión de progreso
│
├── types/                        # TypeScript types
│   └── index.ts                  # Tipos principales (LearningPath, Module, etc.)
│
├── public/                       # Assets estáticos
│   └── (imágenes, iconos, etc.)
│
├── BUSINESS_STRATEGY.md          # Documentación estratégica del negocio
├── package.json                  # Dependencias y scripts
├── tsconfig.json                 # Configuración de TypeScript
├── tailwind.config.ts            # Configuración de Tailwind
├── next.config.js                # Configuración de Next.js
└── README.md                     # Este archivo
```

### Componentes Clave

#### `PathCard`
Muestra una ruta de aprendizaje en formato card con:
- Thumbnail
- Nivel de dificultad
- Tags
- Estadísticas (duración, estudiantes, rating)

#### `ProgressTracker`
Barra de progreso que persiste en localStorage:
- % de completitud
- Módulos completados
- CTA para continuar o finalizar

#### `ModuleAccordion`
Lista expandible de módulos, cada uno con:
- Recursos (videos, artículos, proyectos)
- Habilidades que se desarrollan
- Links externos a contenido curado

#### `AdBanner` & `AffiliateCard`
Componentes de monetización no intrusivos que se integran naturalmente en el contenido.

---

## 💰 Modelo de Negocio y Monetización

### Flujo de Ingresos

| Fuente de Ingreso | % Proyectado | Implementación |
|-------------------|--------------|----------------|
| **Publicidad Programática** | 70% | Google AdSense → Ezoic → Mediavine |
| **Marketing de Afiliados** | 20% | Enlaces nativos a herramientas recomendadas |
| **Suscripción Premium** | 10% | Futuro: $9.99/mes (sin ads + features extras) |

### Estrategia de Anuncios

**Posiciones Estratégicas:**
1. Banner superior en homepage (después del hero)
2. Sidebar en páginas de detalle (sticky)
3. Entre secciones de módulos
4. Banner inferior antes del footer

**Principio:** Los anuncios deben ser **relevantes** (herramientas educativas) y **no intrusivos**.

### Enlaces de Afiliados

**Integración Nativa:**
- Sección "🛠️ Herramientas Recomendadas" al final de cada ruta
- Solo recomendamos herramientas que **realmente** mejoran el aprendizaje
- Transparencia total: "Link de afiliado - Apoyamos el proyecto sin costo extra para ti"

**Ejemplos de Afiliados:**
- Hostinger/Vercel (hosting)
- Figma Pro, Canva (diseño)
- SEMrush, Ahrefs (marketing)
- DataCamp, Coursera Plus (aprendizaje premium)

### Proyección de Ingresos (Año 1)

| Mes | Usuarios | Pageviews | Ingresos Ads | Afiliados | Premium | **Total** |
|-----|----------|-----------|--------------|-----------|---------|-----------|
| 3   | 2,000    | 10,000    | $50          | $200      | $0      | **$250**  |
| 6   | 15,000   | 90,000    | $600         | $1,500    | $200    | **$2,300**|
| 12  | 75,000   | 500,000   | $4,000       | $8,000    | $2,000  | **$14,000**|

**Objetivo Realista:** $1,000/mes en el mes 6, $5,000/mes en el mes 12.

---

## 🔍 Estrategia SEO

### Palabras Clave Objetivo

**Tier 1 - High Volume (50k-200k/mes):**
- "aprende programación gratis"
- "curso diseño gráfico gratis"
- "cómo aprender marketing digital"
- "ruta de aprendizaje frontend developer"

**Tier 2 - Medium Volume (10k-50k/mes):**
- "mejor orden para aprender react"
- "ruta desarrollador full stack 2025"
- "aprender data science desde cero gratis"

**Tier 3 - Long Tail (1k-10k/mes):**
- "tutorials youtube learn python 2025"
- "free alternative to udemy bootcamp"
- "mejores canales youtube para aprender [skill]"

### Optimización On-Page

✅ **Cada página tiene:**
- Meta título único y optimizado (< 60 caracteres)
- Meta descripción con CTA (< 160 caracteres)
- Encabezados semánticos (H1, H2, H3)
- URLs limpias y descriptivas (`/rutas/frontend-developer-completo-2025`)
- Alt text en todas las imágenes
- Schema.org markup para rich snippets

### Estrategia de Contenido

**Contenido Semilla (antes del lanzamiento):**
1. 10 rutas de aprendizaje completas
2. 5 artículos de blog SEO:
   - "Cómo Aprender [Skill] Gratis en 2025"
   - "Roadmap Completo: De Principiante a [Job Title]"
   - "Los Mejores Recursos Gratuitos para Aprender [Skill]"

**Post-Lanzamiento:**
- 2 artículos de blog por semana
- 1 nueva ruta de aprendizaje cada 2 semanas
- Guest posts en blogs de educación/carrera (backlinks)

### Link Building

**Estrategias:**
1. Outreach a YouTubers/bloggers: "Hemos incluido tu contenido en nuestra ruta"
2. Aparecer en listas tipo "Best Free Learning Resources 2025"
3. Lanzamiento en Product Hunt, Hacker News, Reddit
4. Colaboraciones con bootcamps y comunidades

---

## 🚀 Plan de Lanzamiento

### Pre-Lanzamiento (2 semanas antes)

- [ ] Finalizar MVP con 10 rutas completas
- [ ] Crear landing page con email capture
- [ ] Preparar 3 artículos de blog SEO
- [ ] Configurar Google Analytics y Search Console
- [ ] Crear cuentas en redes sociales
- [ ] Lista de 50 comunidades donde lanzaremos

### Día del Lanzamiento

**Comunidades (en orden de prioridad):**
1. **Product Hunt** (objetivo: Top 10 del día)
2. **Reddit:**
   - r/learnprogramming
   - r/webdev
   - r/selfimprovement
   - r/digitalnomad
   - Subreddits específicos por ruta (r/reactjs, r/frontend, etc.)
3. **Hacker News** (Show HN)
4. **LinkedIn** (post orgánico + compartir en grupos)
5. **Twitter/X** (thread con valor)
6. **Facebook Groups** (grupos de educación, carreras tech)
7. **Discord/Slack** de comunidades de desarrollo

**Outreach a Influencers:**
- Contactar 50 YouTubers/bloggers cuyos videos/artículos están en nuestras rutas
- Email personalizado: "Hemos curado tu contenido en nuestra plataforma, ¿te gustaría echarle un vistazo?"
- Objetivo: Que 5-10 mencionen el proyecto

### Primeros 30 Días Post-Lanzamiento

**Objetivos:**
- 1,000 usuarios únicos
- 100 rutas iniciadas
- Tasa de rebote < 60%
- Tiempo en sitio > 3 minutos

**Tácticas:**
- Publicar 1 artículo SEO cada 3 días
- Responder todas las preguntas en Reddit/Hacker News
- Monitorear feedback y ajustar rápidamente
- A/B testing de CTAs y posiciones de ads

---

## 🗺️ Roadmap y Futuras Features

### ✅ Fase 1 - MVP (Mes 1-3)

- [x] 10 rutas de aprendizaje curadas
- [x] Sistema de tracking de progreso (localStorage)
- [x] Diseño responsive
- [x] Integración con Google AdSense
- [x] SEO on-page optimizado

### 🚧 Fase 2 - Crecimiento (Mes 4-6)

- [ ] +20 rutas nuevas (expandir a más nichos)
- [ ] Sistema de comentarios y ratings de recursos
- [ ] Newsletter semanal
- [ ] Implementar Ezoic para mejor CPM
- [ ] Blog con 30+ artículos SEO
- [ ] Integración con backend (Supabase)
- [ ] Sistema de cuentas de usuario

### 🔮 Fase 3 - Escalamiento (Mes 7-12)

- [ ] **LearningPaths Pro** (suscripción premium)
  - Experiencia sin anuncios
  - Rutas premium curadas por expertos
  - Certificados verificados
  - Sesiones de mentoría en vivo
- [ ] Comunidad/Foro integrado
- [ ] API pública para creadores
- [ ] Mobile app (PWA)
- [ ] Algoritmo de recomendaciones con ML
- [ ] Programa de embajadores

### 🌟 Fase 4 - Producto Maduro (Año 2+)

- [ ] Marketplace de rutas (creadores pueden monetizar)
- [ ] Integración con LinkedIn (badges)
- [ ] Corporate plans (empresas pagan para que sus empleados aprendan)
- [ ] Traducción a 5+ idiomas
- [ ] 100+ rutas de aprendizaje
- [ ] 100k+ usuarios activos

---

## 📊 Métricas Clave (KPIs)

### Métricas de Producto
- **Tasa de Finalización de Rutas:** >15% (Coursera promedia 7%)
- **Tiempo Promedio en Sitio:** >5 minutos
- **Páginas por Sesión:** >4

### Métricas de Crecimiento
- **Usuarios Activos Semanales (WAU):** Crecimiento 10% semana/semana
- **Tráfico Orgánico:** >70% del tráfico total en mes 6

### Métricas de Monetización
- **RPM (Revenue per Mille):** $8-15 por 1000 visitas
- **CTR en Afiliados:** >2%
- **Conversión a Premium:** >1% de usuarios activos

### ⭐ Métrica Norte Star
**"Rutas Completadas por Mes"** - Si los usuarios terminan rutas, todo lo demás funciona.

---

## 🤝 Contribuir

### Agregar una Nueva Ruta de Aprendizaje

1. Duplica una ruta existente en `data/learningPaths.ts`
2. Cambia el `id`, `slug`, `title`, etc.
3. Cura 3-5 módulos con los mejores recursos gratuitos
4. Agrega herramientas recomendadas (con afiliados si aplica)
5. Optimiza SEO (metaTitle, metaDescription, keywords)

### Guidelines de Curación

✅ **Incluir recursos que:**
- Sean 100% gratuitos o tengan versión gratuita robusta
- Estén en inglés o español (por ahora)
- Tengan buenas reviews (si aplica)
- Estén actualizados (últimos 2 años)

❌ **NO incluir:**
- Cursos que requieren pago obligatorio
- Contenido desactualizado (ej: tutoriales de Angular 1)
- Videos/artículos de baja calidad

### Proceso de Contribución

1. Fork el repositorio
2. Crea una rama: `git checkout -b nueva-ruta-python`
3. Haz tus cambios y commit: `git commit -m 'Añade ruta de Python avanzado'`
4. Push a tu fork: `git push origin nueva-ruta-python`
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 📧 Contacto

- **Email:** hola@learningpaths.io
- **Twitter:** [@LearningPaths_](https://twitter.com/learningpaths_)
- **GitHub:** [github.com/learningpaths](https://github.com/learningpaths)

---

## ⭐ ¿Te Gusta el Proyecto?

Si crees en la **educación gratuita y accesible**, dale una ⭐ al proyecto y compártelo con quien pueda beneficiarse.

**Hecho con ❤️ para la comunidad de autodidactas.**

---

## 🙏 Agradecimientos

Gracias a todos los creadores de contenido educativo gratuito en YouTube, blogs y plataformas abiertas. Sin ellos, LearningPaths no existiría.

**Creadores destacados:**
- Traversy Media
- freeCodeCamp
- The Net Ninja
- Kevin Powell
- Fireship
- Y miles más...

---

## 📚 Recursos Adicionales

- [Documentación de Next.js](https://nextjs.org/docs)
- [Guía de SEO Técnico](https://developers.google.com/search/docs)
- [Google AdSense Best Practices](https://support.google.com/adsense)
- [Affiliate Marketing Guide](https://neilpatel.com/what-is-affiliate-marketing/)

---

**Última Actualización:** Octubre 2025  
**Versión:** 1.0.0  
**Estado:** 🚀 MVP Listo para Lanzamiento

