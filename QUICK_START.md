# ⚡ Guía Rápida de Inicio - LearningPaths

Esta guía te llevará de cero a tener la aplicación corriendo en **menos de 5 minutos**.

---

## ⚠️ Prerequisito: Node.js

**Si ves el error "npm no se reconoce como un comando..."**, significa que necesitas instalar Node.js primero.

👉 **[Lee la Guía de Instalación para Windows](INSTALL_WINDOWS.md)** 👈

Una vez instalado Node.js, vuelve aquí y continúa.

---

## 🚀 Instalación Express

```bash
# 1. Clonar o navegar al directorio del proyecto
cd learningpaths

# 2. Instalar dependencias
npm install

# 3. Ejecutar en desarrollo
npm run dev
```

**¡Listo!** Abre http://localhost:3000 en tu navegador.

---

## 📂 Estructura del Proyecto (Lo Esencial)

```
learningpaths/
├── app/                    # Páginas de la aplicación
│   ├── page.tsx           # Homepage
│   └── rutas/             # Rutas de aprendizaje
├── components/            # Componentes React
├── data/
│   └── learningPaths.ts  # ⭐ AQUÍ AGREGAS NUEVAS RUTAS
├── types/                # TypeScript types
└── README.md             # Documentación completa
```

---

## ✏️ Agregar una Nueva Ruta de Aprendizaje

### Opción 1: Duplicar Ruta Existente

1. Abre `data/learningPaths.ts`
2. Copia un objeto de ruta existente
3. Cambia estos campos:
   - `id`: ID único (ej: `'nueva-ruta-123'`)
   - `slug`: URL amigable (ej: `'aprende-python-basico'`)
   - `title`: Título de la ruta
   - `description`: Descripción breve
   - `modules`: Los módulos con recursos curados

### Opción 2: Usar la Plantilla

```typescript
{
  id: 'mi-nueva-ruta',
  slug: 'mi-nueva-ruta-aprendizaje',
  title: 'Mi Nueva Ruta de Aprendizaje',
  shortDescription: 'Descripción corta de 1-2 líneas',
  fullDescription: 'Descripción completa de la ruta...',
  difficulty: 'beginner', // o 'intermediate' | 'advanced'
  category: 'web-dev', // Categoría existente
  tags: ['Tag1', 'Tag2', 'Tag3'],
  totalDuration: '50 horas',
  studentsEnrolled: 0,
  rating: 4.5,
  outcomes: [
    'Lo que el estudiante logrará 1',
    'Lo que el estudiante logrará 2',
  ],
  prerequisites: ['Requisito 1', 'Requisito 2'],
  thumbnail: 'https://images.unsplash.com/photo-XXXXXX?w=800',
  icon: '🚀',
  featured: false,
  createdAt: '2025-10-06',
  updatedAt: '2025-10-06',
  modules: [
    {
      id: 'mod-1',
      title: 'Módulo 1: Título',
      description: 'Descripción del módulo',
      order: 1,
      estimatedTime: '10 horas',
      skillsCovered: ['Skill 1', 'Skill 2'],
      resources: [
        {
          id: 'res-1',
          title: 'Tutorial en YouTube',
          type: 'video',
          url: 'https://youtube.com/watch?v=...',
          description: 'Descripción del recurso',
          duration: '2 horas',
          author: 'Nombre del Creador',
          platform: 'YouTube',
        },
      ],
    },
  ],
  recommendedTools: [
    {
      name: 'Herramienta Recomendada',
      description: 'Por qué es útil',
      affiliateUrl: 'https://tool.com?ref=affiliate',
      price: '$9/mes',
      category: 'learning',
      icon: '🛠️',
    },
  ],
}
```

4. Guarda el archivo
5. Recarga la página - ¡Tu ruta aparecerá automáticamente!

---

## 🎨 Personalizar Estilos

### Cambiar Colores Principales

Edita `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#TU_COLOR', // Color principal
    600: '#TU_COLOR_OSCURO',
    // ...
  },
}
```

### Cambiar Fuentes

Edita `app/layout.tsx`:

```typescript
import { Inter, Montserrat } from 'next/font/google'

const montserrat = Montserrat({ subsets: ['latin'] })
```

---

## 🔧 Configuración Básica

### Variables de Entorno (Opcional para desarrollo)

Crea `.env.local`:

```
# Solo necesario para producción
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📝 Comandos Útiles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo

# Producción
npm run build            # Build optimizado
npm start                # Servidor de producción

# Calidad de Código
npm run lint             # Linter
npm run type-check       # Verificar tipos TypeScript
```

---

## 🐛 Solución de Problemas Comunes

### Error: "Module not found"
```bash
rm -rf node_modules
npm install
```

### El sitio no carga en el navegador
- Verifica que el puerto 3000 esté libre
- Intenta: `npm run dev -- -p 3001` (puerto alternativo)

### Los estilos no se aplican
```bash
# Limpia el caché de Next.js
rm -rf .next
npm run dev
```

---

## 📚 ¿Qué Sigue?

1. **Lee el [README.md](README.md)** - Documentación completa
2. **Revisa [BUSINESS_STRATEGY.md](BUSINESS_STRATEGY.md)** - Estrategia de negocio
3. **Consulta [DEPLOYMENT.md](DEPLOYMENT.md)** - Cuando estés listo para lanzar

---

## 🎯 Metas Iniciales

### Semana 1
- [ ] Familiarizarte con el código
- [ ] Agregar 1 ruta de aprendizaje nueva
- [ ] Personalizar colores y branding

### Semana 2
- [ ] Crear 3-5 rutas más
- [ ] Optimizar SEO de las páginas
- [ ] Preparar contenido del blog

### Semana 3
- [ ] Configurar Google Analytics
- [ ] Aplicar a Google AdSense
- [ ] Preparar estrategia de lanzamiento

### Semana 4
- [ ] 🚀 **¡LANZAR!**

---

## 💡 Tips Rápidos

1. **Prioridad:** Calidad sobre cantidad. Mejor 5 rutas excelentes que 20 mediocres.
2. **Curación:** Solo incluye recursos que TÚ recomendarías a un amigo.
3. **SEO:** Cada ruta debe tener keywords específicas en título y descripción.
4. **Testing:** Prueba cada link antes de publicar.
5. **Feedback:** Comparte con amigos y ajusta según su feedback.

---

## 🤝 ¿Necesitas Ayuda?

- **GitHub Issues:** Abre un issue si encuentras bugs
- **Email:** hola@learningpaths.io
- **Documentación:** README.md tiene todo el detalle

---

**¡Buena suerte con tu proyecto! 🚀**

Recuerda: Cada gran plataforma empezó con un MVP simple. Lo importante es lanzar y aprender.

