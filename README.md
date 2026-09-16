# 🪟 Vidrios y Aluminios "El Proletario" - Página Web

Página web profesional para vidriería en Huaraz, Áncash, Perú.
Construida con Next.js 16, TypeScript, Tailwind CSS 4 y Framer Motion.

---

## 📋 Tabla de Contenidos

1. [Requisitos](#requisitos)
2. [Instalación en tu PC](#instalación-en-tu-pc)
3. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Cómo personalizar](#cómo-personalizar)
6. [Cómo añadir imágenes](#cómo-añadir-imágenes)
7. [Publicar en internet (Vercel - Gratis)](#publicar-en-internet-vercel---gratis)
8. [Comprar dominio propio](#comprar-dominio-propio)
9. [Compartir con amigos](#compartir-con-amigos)
10. [Solución de problemas](#solución-de-problemas)

---

## ✅ Requisitos

Antes de empezar necesitas instalar estos programas GRATIS en tu PC:

### 1. Node.js (versión 18 o superior)
- Ve a https://nodejs.org
- Descarga la versión "LTS" (recomendada)
- Instálalo con las opciones por defecto
- Para verificar: abre terminal y escribe `node --version`

### 2. Git (para descargar y subir cambios)
- Ve a https://git-scm.com
- Descarga e instala con opciones por defecto
- Verifica: `git --version`

### 3. Editor de código (recomendado: VS Code)
- Ve a https://code.visualstudio.com
- Instala con opciones por defecto
- Extensiones recomendadas:
  - "ES7+ React/Redux/React-Native snippets"
  - "Tailwind CSS IntelliSense"
  - "Prettier - Code formatter"

### 4. Cuenta de GitHub (gratis)
- Ve a https://github.com y crea una cuenta
- Sirve para guardar tu código y publicarlo en Vercel

---

## 📦 Instalación en tu PC

### Opción A: Descargar como ZIP (más fácil)
1. Descomprime el ZIP en una carpeta, por ejemplo: `C:\Usuarios\TuUsuario\el-proletario`
2. Abre VS Code
3. Menú **Archivo → Abrir carpeta** → selecciona la carpeta `el-proletario`
4. Menú **Terminal → Nueva terminal**
5. Ejecuta: `npm install` (tarda 5-10 minutos la primera vez)
6. Listo para ejecutar (ver siguiente sección)

### Opción B: Clonar con Git
```bash
git clone https://github.com/TU_USUARIO/el-proletario.git
cd el-proletario
npm install
```

---

## 🚀 Cómo ejecutar el proyecto

En la terminal de VS Code (dentro de la carpeta del proyecto):

```bash
npm run dev
```

Verás algo así:
```
▲ Next.js 16.1.3 (Turbopack)
- Local:        http://localhost:3000
✓ Ready in 625ms
```

Abre tu navegador en: **http://localhost:3000**

¡Tu web está corriendo localmente! Cada vez que guardes un cambio en un archivo, la página se actualiza automáticamente.

### Detener el servidor
En la terminal presiona `Ctrl + C`

---

## 📁 Estructura del proyecto

```
el-proletario/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── layout.tsx          ← Configuración general (SEO, idioma)
│   │   ├── page.tsx            ← Página principal (orden de secciones)
│   │   └── globals.css         ← Estilos globales y colores
│   ├── 📁 components/
│   │   ├── 📁 site/            ← Componentes de la web
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── ConfiguradorMampara.tsx  ← Configurador interactivo
│   │   │   ├── QuizRecomendador.tsx     ← Quiz recomendador
│   │   │   └── ... (más secciones)
│   │   └── 📁 ui/              ← Componentes shadcn/ui (no tocar)
│   └── 📁 lib/
│       ├── business.ts         ← ⭐ CONFIGURACIÓN DEL NEGOCIO ⭐
│       └── utils.ts
├── 📁 public/                  ← Imágenes y archivos estáticos
├── package.json                ← Dependencias y scripts
└── README.md                   ← Este archivo
```

---

## ⚙️ Cómo personalizar

### Cambiar información del negocio (TELÉFONO, DIRECCIÓN, etc.)

Edita el archivo: `src/lib/business.ts`

```typescript
export const BUSINESS = {
  name: 'Vidrios y Aluminios "El Proletario"',
  address: "Jr. José de la Mar 727, Huaraz",
  phoneDisplay: "944 900 250",        // ← Tu teléfono
  phoneRaw: "+51944900250",
  whatsappNumber: "51944900250",      // ← Tu WhatsApp
  email: "ventas@elproletario.com.pe",
  hours: "Lun - Sáb: 8:00 am - 8:00 pm",
  // ... más configuración
};
```

### Cambiar colores de marca

Edita: `src/app/globals.css` → sección `:root`

El color principal actual es **verde esmeralda**:
```css
--primary: oklch(0.32 0.09 165);  /* Verde esmeralda */
```

Puedes cambiarlo por cualquier color. Por ejemplo:
- Azul: `oklch(0.45 0.15 250)`
- Rojo: `oklch(0.5 0.2 25)`
- Morado: `oklch(0.45 0.18 300)`

### Cambiar servicios, productos, etc.

Cada sección es un archivo independiente en `src/components/site/`. Edita el archivo correspondiente:
- Servicios: `Services.tsx`
- Series de aluminio: `AluminumSeries.tsx`
- Galería: `Gallery.tsx`
- Testimonios: `Testimonials.tsx`
- Blog: `BlogSection.tsx`

### Cambiar precios

**Importante:** Por decisión del negocio, **los precios NO se muestran en la web**. Las cotizaciones son personalizadas según el cliente y el proyecto. El archivo `src/lib/business.ts` contiene la lógica de cálculo (precios internos) pero NO se muestran al usuario. Los clientes solicitan cotización por WhatsApp o formulario.

Si en el futuro decides mostrar precios, puedes usar el componente `QuoteCalculator.tsx` (actualmente sin usar) modificando `src/app/page.tsx` para añadirlo.

---

## 🖼️ Cómo añadir imágenes

### Paso 1: Crear carpeta de imágenes
En la carpeta `public/` crea subcarpetas:
```
public/
├── images/
│   ├── hero/         ← Imágenes del banner principal
│   ├── galeria/      ← Fotos de proyectos
│   ├── productos/    ← Fotos de productos
│   └── logo/         ← Logo del negocio
```

### Paso 2: Copiar imágenes
Copia tus imágenes JPG/PNG a las carpetas correspondientes.
- Tamaño recomendado: 1200x800 px para galería
- Formato: JPG (fotos) o PNG (logos con transparencia)
- Peso: máximo 500KB por imagen (usa https://tinypng.com para comprimir)

### Paso 3: Usar las imágenes en el código

**Opción simple (HTML normal):**
```tsx
<img src="/images/galeria/proyecto-1.jpg" alt="Mampara en Huaraz" />
```

**Opción optimizada (Next.js - recomendada):**
```tsx
import Image from "next/image";

<Image
  src="/images/galeria/proyecto-1.jpg"
  alt="Mampara en Huaraz"
  width={400}
  height={500}
/>
```

### Reemplazar los SVG decorativos por fotos reales

En `src/components/site/Gallery.tsx` busca las funciones como `ShowerAfter()`,
`WindowBayAfter()`, etc. y reemplaza el SVG por una etiqueta `<Image>`:

```tsx
// Antes (SVG decorativo):
function ShowerAfter() {
  return <svg>...</svg>;
}

// Después (foto real):
function ShowerAfter() {
  return (
    <img
      src="/images/galeria/mampara-1.jpg"
      alt="Mampara instalada en Huaraz"
      className="w-full h-full object-cover"
    />
  );
}
```

---

## 🌐 Publicar en internet (Vercel - Gratis)

Vercel es el creador de Next.js. Su plan gratis es perfecto para empezar.

### Paso 1: Subir tu código a GitHub

1. Entra a https://github.com y crea una cuenta
2. Crea un nuevo repositorio:
   - Click en **"+" → New repository**
   - Nombre: `el-proletario`
   - Tipo: **Private** o **Public** (recomendado Private)
   - Click **Create repository**
3. En VS Code, abre la terminal y ejecuta:
   ```bash
   git init
   git add .
   git commit -m "Mi web de El Proletario"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/el-proletario.git
   git push -u origin main
   ```
   (Reemplaza `TU_USUARIO` por tu usuario de GitHub)

### Paso 2: Conectar Vercel con GitHub

1. Ve a https://vercel.com y crea una cuenta (puedes usar tu cuenta de GitHub)
2. Click en **"Add New... → Project"**
3. Verás tu repositorio `el-proletario` → Click **"Import"**
4. Configuración (Vercel la detecta automáticamente):
   - Framework Preset: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`
5. Click **"Deploy"**
6. ¡Espera 2-3 minutos y listo! 🎉

Tu web estará en: `https://el-proletario.vercel.app` (o similar)

### Paso 3: Actualizar tu web

Cada vez que hagas un cambio en tu PC:
```bash
git add .
git commit -m "Cambios que hiciste"
git push
```

Vercel detecta el cambio automáticamente y publica la nueva versión en 1-2 minutos.

---

## 🏷️ Comprar dominio propio

Para tener `www.elproletario.com.pe` en vez de `el-proletario.vercel.app`:

### Paso 1: Comprar el dominio (S/ 30-60/año)
Opciones recomendadas:
- https://punto.pe (dominios .pe)
- https://www.godaddy.com/es
- https://www.namecheap.com

### Paso 2: Conectarlo a Vercel

1. Entra a tu proyecto en Vercel
2. Ve a **Settings → Domains**
3. Click **"Add"** y escribe tu dominio: `elproletario.com.pe`
4. Vercel te mostrará instrucciones para configurar los DNS
5. Entra al panel de tu proveedor de dominio (punto.pe, GoDaddy, etc.)
6. Modifica los DNS:
   - Tipo: `A`
   - Nombre: `@`
   - Valor: `76.76.21.21` (IP de Vercel, verifica en tu panel)
   
   - Tipo: `CNAME`
   - Nombre: `www`
   - Valor: `cname.vercel-dns.com`

7. Espera 30 minutos a 24 horas para que se propague
8. ¡Listo! Vercel automáticamente genera certificado SSL (HTTPS)

---

## 📤 Compartir con amigos

### Para que vean tu web en internet:
Una vez publicada en Vercel, comparte el enlace:
- `https://el-proletario.vercel.app`
- O tu dominio propio: `https://elproletario.com.pe`

### Para compartir el código:
- Comparte el link de GitHub: `https://github.com/TU_USUARIO/el-proletario`
- O crea un ZIP y mándalo por WhatsApp/Google Drive

### Para recibir feedback:
Pídeles que prueben:
1. El configurador de mampara (sección "Arma tu mampara")
2. El quiz recomendador
3. La calculadora de presupuesto
4. El formulario de contacto
5. Que abran la web en su celular (debe verse bien)

---

## 🔧 Solución de problemas

### Error: "npm install" tarda mucho o falla
- Verifica tu conexión a internet
- Prueba: `npm install --legacy-peer-deps`
- Borra carpeta `node_modules` y archivo `package-lock.json`, luego reintenta

### Error: "Port 3000 already in use"
- Otro programa está usando el puerto. Cambia el puerto:
  ```bash
  npm run dev -- -p 3001
  ```
- Abre: http://localhost:3001

### La página se ve en blanco
- Revisa la terminal, busca errores en rojo
- Asegúrate de que ejecutaste `npm install` antes de `npm run dev`
- Borra carpeta `.next` y reintenta

### Cambios no se reflejan
- Refresca el navegador con `Ctrl + Shift + R` (o `Cmd + Shift + R` en Mac)
- Si no funciona, detén el servidor (`Ctrl + C`) y reinicia con `npm run dev`

### WhatsApp no abre
- Verifica que el número en `business.ts` sea correcto
- Formato: solo números, sin + ni espacios. Ej: `51944900250`

---

## 📞 Soporte

Si tienes preguntas:
- WhatsApp del negocio: 944 900 250
- Documentación de Next.js: https://nextjs.org/docs
- Comunidad en español: https://discord.gg/react-hispano

---

## 🎯 Próximas mejoras recomendadas

### Funciones avanzadas ya incluidas (ver configuración abajo)

- ✅ **Panel Admin** - Gestiona cotizaciones y citas (botón "Panel Admin" abajo al centro)
  - Contraseña por defecto: `elproletario2026`
  - Cambiala en `src/components/site/PanelAdmin.tsx`
- ✅ **CRM básico** - Cambia estado de leads (nuevo → contactado → cerrado)
- ✅ **Tienda online** - Carrito de accesorios, envío por WhatsApp
- ✅ **Agendamiento** - Calendario para mediciones técnicas
- ✅ **Realidad aumentada** - Vista previa de vidrios con cámara
- ✅ **Exportar leads a Excel** - Botón en panel admin y en formulario de contacto
- ✅ **Últimos proyectos** - Sección destacada en la galería
- ✅ **Sticky CTA móvil** - Barra fija con Llamar/WhatsApp

### Para activar (requieren cuenta externa gratis)

#### Google Analytics 4 (estadísticas reales)
1. Crea cuenta en https://analytics.google.com
2. Crea propiedad "El Proletario"
3. Crea flujo web con tu URL
4. Copia tu "Measurement ID" (formato G-XXXXXXXXXX)
5. Edita `src/components/site/GoogleAnalytics.tsx`
6. Reemplaza `G-XXXXXXXXXX` por tu ID real
7. `git push` y Vercel publicará con Analytics activo

#### EmailJS (notificaciones por email)
1. Crea cuenta en https://www.emailjs.com (gratis 200 emails/mes)
2. Conecta tu Gmail/Outlook → copia Service ID
3. Crea template → copia Template ID
4. Copia tu Public Key
5. Edita `src/lib/email.ts` → reemplaza los 3 valores en `EMAILJS_CONFIG`
6. `git push`
7. Cuando alguien cotice, te llegará email automático

#### Google Maps (aparecer en búsquedas locales)
Lee el archivo `GOOGLE_MAPS_GUIA.md` (incluido) - guía paso a paso para registrar tu negocio gratis en Google Maps.

#### Supabase (CRM en la nube, multi-dispositivo)
El panel admin actual guarda datos en localStorage (solo en tu navegador). Para sincronizar entre dispositivos:
1. Crea cuenta en https://supabase.com (gratis hasta 50k usuarios)
2. Crea proyecto nuevo
3. Copia URL y API Key
4. En el futuro: conecta PanelAdmin.tsx a Supabase (nos pides ayuda cuando quieras)

### Mejoras futuras (avanzado)
- [ ] Conectar el formulario a Supabase para guardar en la nube
- [ ] Sistema de agendamiento con verificación de disponibilidad real
- [ ] Tienda online con pagos reales (Mercado Pago, Niubiz)
- [ ] Blog con CMS (Sanity, Contentful)
- [ ] A/B testing de botones y textos

---

**¡Felicidades por tu nueva web!** 🎉
Construida con tecnología de última generación lista para competir con las mejores vidrierías del Perú.

— Hecho con ❤️ para Vidrios y Aluminios "El Proletario" de Huaraz
