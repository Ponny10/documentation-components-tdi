# Utils Agent

## Objetivo

La carpeta `utils` contiene funcionalidades tecnicas reutilizables usadas transversalmente por la aplicacion.

Incluye:

- hooks reutilizables
- validaciones
- helpers
- mappers
- conversores
- utilidades de fecha
- infraestructura HTTP
- constantes compartidas
- helpers de Saga

No debe contener logica de negocio nueva especifica de un modulo.

---

# Responsabilidades

Utils debe proporcionar herramientas reutilizables para:

- Components
- Shared
- Pages
- Store
- Router
- Sagas

---

# Organizacion actual

```text
utils/
├── converters/
├── formatDates/
├── hooks/
├── mappers/
├── stateless/
├── validations/
├── constants.ts
├── handlerError.ts
├── lowerFirst.ts
├── matchPath.ts
├── normalizeColumnHeader.ts
├── refreshAccesToken.ts
├── requestAPI.ts
├── requestFormData.ts
├── requestLocalAPI.ts
└── sagaUtils.ts
```

---

# Infraestructura HTTP

## requestAPI.ts

Contiene:

- `requestApi<T>`
- `requestApiFile`

Responsabilidades:

- construir URL con `environment.url`
- manejar headers
- serializar JSON
- aceptar `FormData`
- agregar token
- mostrar/ocultar loading global
- refrescar access token en 401
- hacer logout si refresh falla
- parsear errores API

## requestFormData.ts

Contiene:

- `uploadRequest<T>`

Usa `XMLHttpRequest` para subida de `FormData`.

## requestLocalAPI.ts

Contiene:

- `requestLocalApi<T>`

Usa `environment.urlLocal`.

## refreshAccesToken.ts

Refresca access token usando `authRequest.refresAccesToken` y actualiza `actions.auth.log.refresAccessToken`.

Nota: el archivo conserva typo heredado `Acces`.

---

# Regla de Requests

Para codigo nuevo, la llamada debe seguir:

```text
Page
↓
Action
↓
Saga
↓
Request
↓
API
```

Estado actual verificado:

- Muchos request helpers se consumen desde sagas.
- Algunas paginas legacy consumen `requestApi` directo.
- `components/fingerprint` consume `requestApi` directo por integracion biometrica.

No extender requests directos salvo mantenimiento minimo de una pantalla legacy.

---

# Hooks

Hooks actuales:

```text
hooks/redux.ts
hooks/useColumnManager.ts
hooks/useDebounce.ts
hooks/useDebounce_.ts
hooks/useFocusNavigation.ts
hooks/useInactivity.ts
hooks/useLoader.ts
hooks/useShorcut.ts
hooks/useTabParams.ts
hooks/catalogos/useCatalogo.ts
hooks/catalogos/useGetCatalogosDependientes.ts
hooks/pagination/index.ts
```

Nota: el archivo `useShorcut.ts` tiene typo heredado. El hook exportado es `useShortcut`.

---

## Hooks principales

### useCatalog

Usado por catalogos y control de calidad.

Encapsula:

- dispatch de busqueda
- debounce
- paginacion
- seleccion de registro
- modales
- delete flag
- columnas calculadas

### useGetCatalogosDependiente

Valida dependencias de catalogos por contexto y solicita catalogos faltantes.

### useColumnManager

Coordina ordenamiento visual y drag/drop de columnas.

### useTabParams

Lee parametros guardados en `state.dashboard.tabs.tabs` por path.

Default actual:

```text
inicio/agregarIngreso
```

### useInactivity

Usado en `App.tsx` para control de inactividad.

### useLoader

Mantiene loader visible por tiempo minimo.

### useFocusNavigation

Usado en `laboratorio/ordenesMultiples` para navegacion por teclado.

---

# Validaciones

Validaciones actuales:

```text
utils/validations/formTypes.ts
utils/constants.ts
```

`formTypes.ts` contiene:

- `numberOptional`
- `numberRequired`

`constants.ts` contiene:

- `requiredSelect`
- `pageSizeOptions`
- `months`

Si una regla Zod se repite en multiples schemas, moverla aqui.

---

# Formateadores y Conversores

Carpetas actuales:

```text
formatDates/
converters/
```

`formatDates` contiene helpers para fechas y horas.

`converters` contiene conversiones:

- base64 a blob
- base64 a file
- blob a base64

---

# Mappers

`utils/mappers/baseCatalogs.ts` contiene `baseCatalogMapper`.

Actualmente transforma nombres de columnas API a nombres usados por UI/state.

Los mappers deben:

- transformar estructuras
- no ejecutar efectos secundarios
- no disparar actions
- no llamar APIs

---

# Helpers de Saga

`sagaUtils.ts` contiene:

- `apiCall<T>`

Responsabilidad:

- ejecutar request con `call`
- mostrar toast en error API
- capturar errores inesperados

Estado actual: usa `any` por genericidad de saga. No copiar `any` si puede tiparse mejor.

---

# handlerError

`handlerError.ts` existe pero no tiene usos actuales.

Tambien parece desalineado con `generalActions`, porque referencia `actions.general.toasts.setToast` mientras el slice real expone `actions.general.setToast`.

Verificar y corregir antes de reutilizarlo.

---

# Constantes

Constantes compartidas deben centralizarse en:

```text
constants.ts
```

Ejemplos actuales:

- tamanos de pagina
- meses
- validacion `requiredSelect`

---

# Dependencias Permitidas

Utils puede depender de:

```text
models
bibliotecas externas
store
```

`store` aparece actualmente en infraestructura HTTP, refresh token y algunos hooks.

---

# Dependencias Restringidas

Utils no debe depender de:

```text
pages
components
shared
router
```

para evitar dependencias circulares.

Si una utilidad necesita UI, probablemente pertenece a `components` o `shared`.

---

# Buenas practicas

✔ Funciones puras cuando sea posible.

✔ Hooks reutilizables.

✔ Validaciones centralizadas.

✔ Mappers independientes.

✔ Requests centralizados.

✔ Helpers pequenos y especializados.

✔ Tipado estricto.

✔ Documentar typos heredados sin renombrar fuera de alcance.

---

# Evitar

✖ Logica de negocio nueva.

✖ Dependencia de pantallas especificas.

✖ Duplicacion de validaciones.

✖ Duplicacion de requests.

✖ Side effects innecesarios.

✖ Nuevos usos de `any`.

✖ Reutilizar `handlerError` sin revisar su estado actual.

---

# Regla Arquitectonica

Utils es la capa de infraestructura reutilizable del proyecto.

Toda funcionalidad tecnica compartida debe vivir aqui.

Toda comunicacion HTTP debe utilizar `requestApi`, `requestLocalApi`, `requestApiFile` o `uploadRequest`.
