# TecTec | Plataforma de Servicios

Una aplicación web moderna, totalmente responsive y de alto rendimiento diseñada para exhibir los servicios de tecnología y desarrollo de software de **TecTec**.

## 🚀 Características Principales

- **Diseño Premium**: Interfaz en modo oscuro (Dark Mode) utilizando técnicas de *Glassmorphism* (efecto cristal), sombras dinámicas y tipografía moderna (`Outfit`).
- **Animaciones CSS**: Fondos dinámicos con destellos de luz (blobs) que se mueven fluidamente, junto con animaciones sutiles al pasar el cursor sobre las tarjetas.
- **Totalmente Responsive**: La barra de navegación y el contenido principal se adaptan de forma inteligente a cualquier tamaño de pantalla (celulares, tablets y monitores).
- **Integración Directa**:
  - **Servicios**: Desplazamiento suave (smooth scroll) hacia el catálogo de servicios.
  - **Proyectos**: Redirección externa directa al portfolio oficial.
  - **Contacto**: Conexión rápida a través de la API oficial de WhatsApp con un mensaje predefinido.
- **Datos Dinámicos**: Los servicios se consumen desde un archivo JSON (`/api/servicios.json`), permitiendo actualizar el catálogo o cambiar colores de estado de forma sencilla y sin romper la interfaz.

## 🛠️ Tecnologías (Stack Hiper-Moderno)

- **[React 18](https://react.dev/)**: Librería principal para construir la interfaz de usuario.
- **[Vite 4](https://vitejs.dev/)**: Empaquetador y servidor de desarrollo ultra-rápido.
- **[TypeScript 5](https://www.typescriptlang.org/)**: Tipado estricto para garantizar la robustez del código y evitar errores en tiempo de ejecución.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de CSS basado en utilidades para una maquetación espectacular y a medida.

## 📁 Estructura del Proyecto

```text
Proyecto/
├── public/
│   └── api/
│       └── servicios.json    # Base de datos local con la información a mostrar
├── src/
│   ├── App.tsx               # Componente principal (Navbar, Hero, Grid de tarjetas)
│   ├── index.css             # Estilos globales, directivas Tailwind y Keyframes
│   ├── main.tsx              # Punto de entrada de React
│   └── types.ts              # Interfaces estrictas de TypeScript
├── index.html                # Plantilla base e importación de la fuente "Outfit"
├── tailwind.config.js        # Configuración de rutas de Tailwind y diseño extendido
├── postcss.config.js         # Archivo crucial para la compilación de Tailwind en Vite
├── tsconfig.json             # Configuración del compilador TS para el entorno Vite
├── vite.config.ts            # Archivo de configuración central de Vite
└── package.json              # Dependencias y scripts ejecutables
```

## ⚙️ Instrucciones de Uso

1. **Iniciar el Servidor de Desarrollo**:
   Abre una terminal en la carpeta del proyecto y ejecuta:
   ```bash
   npm run dev
   ```
   *Esto levantará el servidor en `http://localhost:5173/` con recarga automática.*

2. **Compilar para Producción**:
   Cuando estés listo para subir tu página a internet (por ejemplo en Vercel o Netlify), ejecuta:
   ```bash
   npm run build
   ```
   *Esto generará los archivos minificados y super rápidos dentro de la carpeta `dist/`.*

## 📝 Notas de Desarrollo

En la última versión se estabilizó la arquitectura del proyecto:
- Se corrigieron archivos vitales de configuración que impedían que los estilos y el tipado compilaran adecuadamente.
- Se reparó la carpeta `public` para un ruteo perfecto del servidor local.
- El diseño se perfeccionó con un enfoque "Mobile First" garantizando que en teléfonos móviles no ocurran solapamientos ("choques") de los contenedores.
