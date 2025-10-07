# 🚀 Guía de Despliegue - LearningPaths

Esta guía cubre el proceso completo para desplegar LearningPaths en producción.

---

## 📋 Requisitos Previos

- [ ] Cuenta en [Vercel](https://vercel.com) (recomendado) o [Netlify](https://netlify.com)
- [ ] Dominio personalizado (ej: learningpaths.io) - Opcional pero recomendado
- [ ] Cuenta de Google AdSense aprobada
- [ ] Cuentas de afiliados configuradas

---

## 🌐 Opción 1: Despliegue en Vercel (Recomendado)

Vercel es creado por el equipo de Next.js y ofrece la mejor experiencia.

### Paso 1: Conectar Repositorio

```bash
# Si no tienes cuenta de Vercel, créala en https://vercel.com

# Instalar Vercel CLI (opcional)
npm i -g vercel

# Hacer login
vercel login

# Desplegar desde el directorio del proyecto
vercel
```

### Paso 2: Configurar Variables de Entorno

En el dashboard de Vercel:
1. Ve a **Settings** → **Environment Variables**
2. Agrega las siguientes variables:

```
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

### Paso 3: Configurar Dominio Personalizado

1. En Vercel: **Settings** → **Domains**
2. Agrega tu dominio
3. Configura los DNS records según las instrucciones

### Paso 4: Optimizaciones de Producción

Vercel automáticamente:
- ✅ Optimiza imágenes
- ✅ Comprime assets
- ✅ Configura CDN global
- ✅ Genera sitemap.xml
- ✅ Habilita HTTPS

---

## 🔧 Opción 2: Despliegue en Netlify

### Paso 1: Conectar Repositorio

1. Ve a [Netlify](https://netlify.com)
2. **Add new site** → **Import an existing project**
3. Conecta tu repositorio de GitHub/GitLab

### Paso 2: Configuración de Build

```
Build command: npm run build
Publish directory: .next
```

### Paso 3: Variables de Entorno

En **Site settings** → **Environment variables**, agrega:

```
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://tu-dominio.netlify.app
```

---

## 📊 Post-Despliegue: Configuración de Herramientas

### Google Search Console

1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Agrega tu propiedad (dominio)
3. Verifica la propiedad (método: DNS o HTML tag)
4. Envía tu sitemap: `https://tu-dominio.com/sitemap.xml`

### Google Analytics 4

1. Crea una propiedad en [analytics.google.com](https://analytics.google.com)
2. Obtén tu **Measurement ID** (G-XXXXXXXXXX)
3. Agrégalo a las variables de entorno

### Google AdSense

1. Aprueba tu cuenta en [adsense.google.com](https://adsense.google.com)
2. Agrega tu sitio
3. Obtén tu **Client ID** (ca-pub-XXXXXXXXXXXXXXXX)
4. Copia el código y agrégalo a las variables de entorno
5. Espera la aprobación (puede tomar 1-2 semanas)

**Requisitos para Aprobación de AdSense:**
- Mínimo 20-30 páginas de contenido original
- Tráfico orgánico (aunque sea poco)
- Política de privacidad y términos de uso
- Navegación clara y profesional
- No contenido copiado

---

## 🛡️ Configuraciones de Seguridad

### Headers de Seguridad

Ya están configurados en `next.config.js`:

```javascript
{
  key: 'Strict-Transport-Security',
  value: 'max-age=63072000; includeSubDomains; preload'
},
{
  key: 'X-Content-Type-Options',
  value: 'nosniff'
},
{
  key: 'X-Frame-Options',
  value: 'SAMEORIGIN'
}
```

### HTTPS

- Vercel y Netlify proveen HTTPS automático con Let's Encrypt
- Fuerza HTTPS en el dominio principal

---

## 📈 Monitoreo y Analytics

### Core Web Vitals

Monitorea en:
- [PageSpeed Insights](https://pagespeed.web.dev/)
- Google Search Console → Core Web Vitals
- Vercel Analytics (incluido en plan gratuito)

**Objetivos:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

### Uptime Monitoring

Herramientas gratuitas:
- [UptimeRobot](https://uptimerobot.com) - 50 monitores gratis
- [Freshping](https://freshping.io) - Ilimitado gratis
- [StatusCake](https://www.statuscake.com) - Plan gratuito

---

## 🔄 CI/CD (Integración Continua)

### Con Vercel

Automático. Cada push a `main` despliega a producción.

**Configuración recomendada:**
- `main` branch → Producción
- `develop` branch → Preview/Staging
- Feature branches → Preview automático

### GitHub Actions (opcional)

Crear `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run type-check
      - run: npm run lint
```

---

## 🌍 Sitemap y robots.txt

### Generar Sitemap Automáticamente

Crear `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'
import { learningPaths } from '@/data/learningPaths'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/rutas',
    '/categorias',
    '/sobre-nosotros',
    '/blog',
  ].map((route) => ({
    url: `${process.env.NEXT_PUBLIC_SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const paths = learningPaths.map((path) => ({
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/rutas/${path.slug}`,
    lastModified: new Date(path.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  return [...routes, ...paths]
}
```

### robots.txt

Crear `app/robots.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  }
}
```

---

## 🐛 Troubleshooting

### Error: "Module not found"

```bash
# Limpiar cache y reinstalar
rm -rf node_modules .next
npm install
npm run build
```

### Error: "Environment variable not defined"

Asegúrate de que todas las variables de entorno estén en Vercel/Netlify dashboard.

### Ads no aparecen

1. Verifica que AdSense esté aprobado
2. Espera 24-48 horas después de aprobar
3. Revisa la consola del navegador para errores
4. Asegúrate de que `NODE_ENV=production`

### SEO no funciona

1. Verifica que el sitemap esté accesible: `/sitemap.xml`
2. Envía el sitemap a Google Search Console
3. Verifica meta tags con [Meta Tags Checker](https://metatags.io/)
4. Espera 2-4 semanas para resultados orgánicos

---

## 📱 Performance Optimization

### Caché Strategy

Next.js maneja el caché automáticamente, pero puedes optimizar:

```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Caché de 1 año para assets estáticos
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

### Lazy Loading

Las imágenes ya usan lazy loading por defecto con `next/image`.

Para componentes pesados:

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false,
})
```

---

## 📧 Email Marketing (Futuro)

Cuando agregues newsletter:

**Opciones:**
- [ConvertKit](https://convertkit.com) - Gratis hasta 1,000 subs
- [Mailchimp](https://mailchimp.com) - Gratis hasta 500 subs
- [EmailOctopus](https://emailoctopus.com) - Gratis hasta 2,500 subs

---

## ✅ Checklist Pre-Launch

- [ ] Build de producción sin errores
- [ ] Variables de entorno configuradas
- [ ] Dominio personalizado configurado y funcionando
- [ ] HTTPS habilitado
- [ ] Google Analytics funcionando
- [ ] Google Search Console verificado
- [ ] Sitemap enviado
- [ ] AdSense code instalado (aunque no esté aprobado aún)
- [ ] Meta tags verificados en todas las páginas
- [ ] Core Web Vitals > 90 en PageSpeed
- [ ] Responsive design verificado (mobile, tablet, desktop)
- [ ] Links de afiliados funcionando correctamente
- [ ] 404 page personalizada
- [ ] Política de privacidad y términos de uso publicados

---

## 🎉 Post-Launch

1. **Día 1:** Monitorear errores en tiempo real (Vercel Analytics)
2. **Semana 1:** Revisar Google Analytics diariamente
3. **Semana 2:** Solicitar aprobación de AdSense (si no está aprobado)
4. **Mes 1:** Aplicar a Ezoic si tienes >10k visitas/mes

---

**¿Preguntas?** Abre un issue en GitHub o contacta a hola@learningpaths.io

