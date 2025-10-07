# 🪟 Guía de Instalación para Windows

## ❌ Error: "npm no se reconoce como un comando..."

Este error significa que **Node.js no está instalado** en tu sistema. Node.js incluye npm (Node Package Manager) que necesitamos para el proyecto.

---

## ✅ Solución: Instalar Node.js

### Opción 1: Instalador Oficial (Recomendado)

**Paso 1: Descargar Node.js**

1. Ve a: **https://nodejs.org/**
2. Descarga la versión **LTS** (Long Term Support)
   - Aparecerá un botón verde grande: "Download Node.js (LTS)"
   - Para Windows, descargará un archivo `.msi`

**Versión Recomendada:** Node.js 18.x o 20.x LTS

**Paso 2: Instalar Node.js**

1. Ejecuta el archivo `.msi` descargado
2. Sigue el instalador:
   - ✅ Acepta la licencia
   - ✅ Deja la ruta de instalación por defecto: `C:\Program Files\nodejs\`
   - ✅ **IMPORTANTE:** Marca la opción "Automatically install the necessary tools"
   - ✅ Click "Next" → "Install"
3. Espera a que termine la instalación (2-3 minutos)
4. Click "Finish"

**Paso 3: Verificar la Instalación**

1. **Cierra** todas las ventanas de PowerShell/CMD que tengas abiertas
2. Abre una **nueva** ventana de PowerShell o CMD
3. Ejecuta estos comandos para verificar:

```bash
node --version
```
Debería mostrar algo como: `v20.10.0`

```bash
npm --version
```
Debería mostrar algo como: `10.2.3`

**✅ Si ves los números de versión, ¡Node.js está instalado correctamente!**

---

### Opción 2: Usando Chocolatey (Alternativa)

Si eres usuario avanzado y usas Chocolatey:

```bash
choco install nodejs-lts
```

---

## 🚀 Ahora Sí: Instalar el Proyecto LearningPaths

Una vez que Node.js esté instalado:

### 1. Navega al directorio del proyecto

```bash
cd "C:\Users\jorge\Music\Nueva carpeta"
```

### 2. Instala las dependencias

```bash
npm install
```

Este comando instalará todas las librerías necesarias (React, Next.js, Tailwind, etc.). Puede tardar 2-5 minutos.

Verás algo como:
```
added 324 packages, and audited 325 packages in 2m
```

### 3. Ejecuta el proyecto en desarrollo

```bash
npm run dev
```

Verás:
```
> learningpaths@1.0.0 dev
> next dev

   ▲ Next.js 14.2.0
   - Local:        http://localhost:3000
   - Network:      http://192.168.x.x:3000

 ✓ Ready in 3.2s
```

### 4. Abre tu navegador

Ve a: **http://localhost:3000**

**¡Verás la aplicación corriendo! 🎉**

---

## 🐛 Solución de Problemas

### Error: "npm install" sigue sin funcionar

**Solución:**
1. Cierra **todas** las ventanas de PowerShell/CMD
2. Abre una **nueva** ventana (es importante para que cargue las nuevas variables de entorno)
3. Verifica con `node --version` que funcione
4. Intenta `npm install` de nuevo

### Error: "esbuild" o "sharp" fallan en Windows

**Solución:**
```bash
npm install --force
```

O instala las herramientas de compilación de Windows:
```bash
npm install --global windows-build-tools
```

### Error: Permisos denegados

**Solución:** Ejecuta PowerShell como **Administrador**:
1. Click derecho en el ícono de PowerShell
2. "Ejecutar como administrador"
3. Navega al proyecto e intenta de nuevo

### Error: Puerto 3000 en uso

**Solución:** Usa otro puerto:
```bash
npm run dev -- -p 3001
```

Luego abre: http://localhost:3001

---

## 📝 Comandos Útiles para Windows

### PowerShell Básico

```bash
# Ver directorio actual
pwd

# Listar archivos
ls

# Cambiar de directorio
cd "C:\ruta\a\tu\carpeta"

# Limpiar consola
cls

# Salir de un proceso (si npm run dev está corriendo)
Ctrl + C
```

### npm Básico

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Crear build de producción
npm run build

# Ejecutar build de producción
npm start

# Ver versión de Node.js
node --version

# Ver versión de npm
npm --version
```

---

## ⚡ Alternativa: Usar VS Code Terminal

Si tienes Visual Studio Code instalado:

1. Abre VS Code
2. Abre la carpeta del proyecto: `File` → `Open Folder` → Selecciona "Nueva carpeta"
3. Abre la terminal integrada: `Terminal` → `New Terminal` (o Ctrl + `)
4. Ejecuta los comandos desde ahí

**Ventaja:** VS Code detecta automáticamente Node.js y npm.

---

## 🎯 Resumen: Pasos Completos

```bash
# 1. Instalar Node.js desde https://nodejs.org/ (LTS)

# 2. Cerrar y abrir nueva terminal

# 3. Verificar instalación
node --version
npm --version

# 4. Navegar al proyecto
cd "C:\Users\jorge\Music\Nueva carpeta"

# 5. Instalar dependencias
npm install

# 6. Ejecutar proyecto
npm run dev

# 7. Abrir navegador en http://localhost:3000
```

---

## 🔗 Links Importantes

- **Descargar Node.js:** https://nodejs.org/
- **Documentación npm:** https://docs.npmjs.com/
- **Troubleshooting Node.js Windows:** https://nodejs.org/en/docs/guides/troubleshooting/

---

## 📞 ¿Sigues con Problemas?

Si después de instalar Node.js sigues teniendo errores, comparte:
1. El mensaje de error completo
2. La versión de Node.js (`node --version`)
3. El sistema operativo (Windows 10, 11, etc.)

---

**¡Una vez instalado Node.js, todo lo demás es automático! 🚀**

