# CIBankWeb

Sistema Web Hospitalario para Banco de Sangre

---

# Tabla de Contenido

- [Características](#características)
- [Tecnologías (Stack)](#tecnologías-stack)
- [Arquitectura](#arquitectura)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Variables de Entorno](#variables-de-entorno)
- [Scripts Disponibles](#scripts-disponibles)
- [Convenciones del Proyecto](#convenciones-del-proyecto)
- [Manejo de Estado](#manejo-de-estado)
- [Routing](#routing)
- [Consumo de API](#consumo-de-api)
- [Manejo de Estilos](#manejo-de-estilos)
- [Build y Deploy](#build-y-deploy)
- [Buenas Prácticas](#buenas-prácticas)
- [Escalabilidad](#escalabilidad)
- [Autor](#autor)

---

# Características

- Autenticación de usuarios
- Manejo de sesiones
- Dashboard de Ingresos
- Consumo de APIs REST
- Formularios validados
- Diseño responsive
- Modularización por funcionalidades
- Componentes personalizados
- Rutas de navegación

---

# Tecnologías (Stack)

| Tecnología        | Uso                           |
| ----------------- | ----------------------------- |
| React             | Construcción de interfaces    |
| TypeScript        | Tipado estático               |
| Vite              | Entorno de desarrollo y build |
| React Router DOM  | Navegación                    |
| Fetch             | Peticiones HTTP               |
| Redux             | Manejo de estado              |
| TailwindCSS / CSS | Estilos                       |
| React Hook Form   | Manejo de formularios         |
| Zod               | Validaciones                  |
| ESLint + Prettier | Formato y Calidad de código   |

---

# Arquitectura

## Enfoque Arquitectónico

El proyecto utiliza una arquitectura modular basada en funcionalidades (`feature-based architecture`).

Cada módulo encapsula:

```bash

- Assets, #Administración de imágenes, videos, fuentes, etc.

- Components, #Componentes personalizables y reutilizables

- Environment, #Variables de entorno

- Mocks, #Gestión de información ficticia para demostración

- Models, #Centralizado de tipado e interfaces

- Pages, #Vistas de las páginas

- Router, #Rutas de navegación

- Shared, #Layaouts, componentes personalizados compartidos

- Store, #Administración de estado, reducer, saga, persistencia de datos

- Util, #Petición FETCH, Validaciones, Hooks, Mappers, Formateo, etc.

```

## Objetivos de la Arquitectura

- Escalabilidad

- Bajo acoplamiento

- Reutilización

- Separación de responsabilidades

- Facilidad de mantenimiento

---

# Estructura del Proyecto

```bash

src/
├── assets/              # Recursos estáticos
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── components/          # Componentes reutilizables globales
│
├── environment/         # Varibales de entorno
│
├── mocks/               # Data ficticia
│
├── models/              # Tipos e interfaces Typescript
│
├── pages/               # Vistas de la página
│
├── router/              # Configuración de rutas
│
├── shared/              # Layaouts y componentes personalizados compartidos
│
├── store/               # Estado global
│
├── utils/               # Funciones utilitarias (fetch, validators, mappers, formats)
│
├── App.tsx
└── main.tsx

```

---

# Instalación

Para clonar y levantar el sistema, es necesario contar con los siguientes instalaciones:

## Instalaciones Previas

- Node.js >= 20

- Al instalar Node.js, automaticamente se tiene npm >= 10

## Clonar repositorio

```bash

git clone https://adolforeyes1@bitbucket.org/TDIworkspace/cbk-web-frontend.git


cd cbk-web-frontend

```

## Instalar dependencias

```bash

npm install

```

---

# Variables de Entorno

La configuración pública se encuentra en `public/appsettings.json`. Vite copia este archivo sin transformarlo a `dist/appsettings.json`.

```json
{
    "Settings": {
        "url": "https://servidor-api:5002",
        "urlLocal": "https://localhost:44320/api",
        "printApiUrl": "https://localhost:44320",
        "port": 5173
    }
}
```

Al desplegar, edita `dist/appsettings.json` para cambiar las URL sin volver a compilar. La aplicación carga el archivo antes de iniciar React. Si falta alguna URL, muestra un error de configuración. No incluyas secretos: el navegador puede leer este archivo.

## Variables disponibles

| Variable | Descripción |
| -------- | ----------- |
| url | URL base del backend y SignalR |
| urlLocal | URL base de la API local |
| printApiUrl | URL base del servicio de etiquetas |
| port | Puerto de Vite durante desarrollo; en producción lo define el servidor web |

---

# Scripts Disponibles

| Script          | Descripción                |
| --------------- | -------------------------- |
| npm run dev     | Ejecuta entorno desarrollo |
| npm run build   | Genera build producción    |
| npm run preview | Visualiza build local      |
| npm run lint    | Ejecuta ESLint             |
| npm run buildqa | Ejecuta build sin warnings |

---

# Convenciones del Proyecto

## Naming Convention

| Elemento         | Convención   |
| ---------------- | ------------ |
| Componentes      | PascalCase   |
| Hooks            | useCamelCase |
| Utilidades       | camelCase    |
| Constantes       | UPPER_CASE   |
| Tipos/Interfaces | PascalCase   |

---

## Convenciones de Componentes

- Un componente por carpeta
- Componentes reutilizables en `components/`
- Componentes específicos dentro de cada `feature`

Ejemplo:

```bash

src/
├── components/
│   ├── Button/
│       ├── variantCustom.ts
│       ├── index.ts
├── models/
│   ├── components/
│       ├── button.ts

```

---

# Manejo de Estado

## Estrategia

| Tipo de Estado  | Herramienta |
| --------------- | ----------- |
| Estado global   | Redux       |
| Estado local    | useState    |
| Estado complejo | useReducer  |

## Flujo de Datos

```text

UI → Hook → Reducer → Saga → API

```

---

# Routing

## Organización

Las rutas se encuentran centralizadas en:

```bash

src/router/tabRoutes.ts

```

## Tipos de rutas

### Públicas

- `/login`

### Privadas

- `/`

---

# Consumo de API

## Configuración

La configuración HTTP se encuentra en:

```bash

src/utils/requestAPI.ts #Utilizar el método requestApi para peticiones normarles
src/utils/requestFormData.ts #Utilizar el método para peticiones de files, source

```

## Responsabilidades

- Manejo de interceptores
- Tokens de autenticación
- Manejo global de errores
- Loading global
- Configuración base URL
- Centralizado de peticiones

---

# Manejo de Estilos

## Estrategia CSS

El proyecto utiliza:

- TailwindCSS
- CSS

## Reglas

- Evitar estilos inline
- Reutilizar estilos
- Mantener consistencia visual
- Evitar escribir css

---

# Build y Deploy

## Build Producción

```bash

npm run buildqa #Genera un build para desplegar, evitando warnings

```

## Salida

```bash

dist/

```

## Deploy

Describe aquí:

- servidor 8

---

# Buenas Prácticas

- Mantener componentes pequeños
- Evitar lógica de negocio en componentes UI
- Centralizar llamadas API
- Reutilizar hooks
- Tipar correctamente
- Evitar duplicación de código
- Mantener separación de responsabilidades
- Confirmar cada sugerencia, implementación o solución con el lider del frontend.

---

# Escalabilidad

## Nuevas funcionalidades

Toda nueva funcionalidad debe agregarse dentro las carpetas antes mencionadas.

## Objetivos

- Evitar crecimiento desorganizado
- Facilitar mantenimiento
- Mejorar modularidad
- Organización y estructura

---

# Decisiones Técnicas

## Redux

Se eligió Redux por:

- Gestor de estado global
- Complejo al principio, útil después
- Curva de aprendizaje baja
- Integración práctica

---

# Seguridad

- Variables sensibles mediante `.env`
- Validaciones frontend
- Peticiones con Token
- Protección de rutas privadas
- Sesiones temporizadas

---

# Contribución

## Flujo de trabajo

1. Crear rama feature:

```bash

git checkout -b feature/nueva-funcionalidad

```

2. Commit:

```bash

git commit -m "✨Feature(Pages): Nueva vista" #Utilizar los emojis de https://gitmoji.dev/ dependiendo el tipo de commit

```

3. Push:

```bash
git push
```

---

# Autor

Desarrollado por:

- 🧑‍💻 Adolfo Reyes

En colaboración con:

- 🧑‍💻 Daniel Barajas
- 🧑‍💻 Marco Castillo
- 🧑‍💻 José Quetz
- 🧑‍💻 Mario Zapata

---

# Licencia

MIT
