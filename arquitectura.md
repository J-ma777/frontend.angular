# Arquitectura del Proyecto Angular

## Información General
- **Nombre del Proyecto**: Prueva
- **Versión de Angular**: 20.3.0
- **Tipo**: Aplicación Angular con SSR (Server-Side Rendering)

## Estructura del Proyecto

```
Prueva/
├── src/                      # Código fuente de la aplicación
│   ├── app/                  # Componentes principales de la aplicación
│   │   ├── app.config.server.ts    # Configuración del servidor
│   │   ├── app.config.ts           # Configuración de la aplicación
│   │   ├── app.css                 # Estilos globales del componente principal
│   │   ├── app.html                # Template del componente principal
│   │   ├── app.routes.server.ts    # Rutas del servidor
│   │   ├── app.routes.ts           # Configuración de rutas de la aplicación
│   │   ├── app.spec.ts             # Tests del componente principal
│   │   └── app.ts                  # Componente principal de la aplicación
│   ├── index.html            # Página principal HTML
│   ├── main.server.ts        # Punto de entrada para SSR
│   ├── main.ts              # Punto de entrada principal de la aplicación
│   ├── server.ts            # Configuración del servidor
│   └── styles.css           # Estilos globales
├── public/                   # Archivos públicos estáticos
├── angular.json             # Configuración principal de Angular
├── tsconfig.json            # Configuración principal de TypeScript
├── tsconfig.app.json        # Configuración de TypeScript para la aplicación
└── tsconfig.spec.json       # Configuración de TypeScript para tests

```

## Tecnologías y Dependencias Principales

### Dependencias Core
- **@angular/core**: ^20.3.0
- **@angular/common**: ^20.3.0
- **@angular/router**: ^20.3.0
- **@angular/forms**: ^20.3.0
- **@angular/platform-browser**: ^20.3.0
- **@angular/platform-server**: ^20.3.0
- **@angular/ssr**: ^20.3.8
- **express**: ^5.1.0
- **rxjs**: ~7.8.0

### Dependencias de Desarrollo
- **@angular/cli**: ^20.3.8
- **@angular/compiler-cli**: ^20.3.0
- **typescript**: ~5.9.2
- **jasmine-core**: ~5.9.0 (para testing)
- **karma**: ~6.4.0 (para testing)

## Características Principales

1. **Server-Side Rendering (SSR)**
   - Implementado con @angular/ssr
   - Configuración en `server.ts` y `main.server.ts`
   - Mejora el SEO y el rendimiento inicial

2. **Routing**
   - Sistema de enrutamiento configurado en `app.routes.ts`
   - Soporte para rutas del lado del servidor

3. **Testing**
   - Configurado con Jasmine y Karma
   - Archivos de prueba con extensión `.spec.ts`

4. **Estilizado**
   - Estilos globales en `styles.css`
   - Estilos específicos de componentes en `app.css`

## Scripts Disponibles

- **npm start**: Inicia el servidor de desarrollo
- **npm run build**: Construye la aplicación
- **npm run watch**: Construye la aplicación en modo watch
- **npm test**: Ejecuta los tests
- **npm run serve:ssr:Prueva**: Inicia el servidor SSR

## Configuración

### TypeScript
- Múltiples configuraciones para diferentes propósitos:
  - `tsconfig.json`: Configuración base
  - `tsconfig.app.json`: Configuración específica de la aplicación
  - `tsconfig.spec.json`: Configuración para testing

### Angular
- Configuración principal en `angular.json`
- Soporte para múltiples entornos
- Configuración de compilación y desarrollo

### Prettier
- Configurado para mantener un estilo de código consistente
- Reglas específicas para archivos HTML de Angular

## Buenas Prácticas Implementadas

1. **Organización de Código**
   - Estructura clara y modular
   - Separación de configuraciones servidor/cliente

2. **Testing**
   - Preparado para pruebas unitarias
   - Integración con Jasmine y Karma

3. **Rendimiento**
   - Server-Side Rendering implementado
   - Optimización de carga inicial

4. **Mantenibilidad**
   - Configuración de código limpio con Prettier
   - Estructura de archivos organizada y clara
