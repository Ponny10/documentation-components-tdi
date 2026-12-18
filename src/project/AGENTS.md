# CBK-WEB-FRONTEND Agent Guide

## Descripcion General

CBK-WEB-FRONTEND es una aplicacion React con TypeScript estricto y Vite.

Stack actual verificado en `package.json` y configuracion:

- React 19
- TypeScript 5
- Vite 7
- Redux Toolkit
- Redux Saga
- Redux Persist
- React Hook Form
- Zod
- TailwindCSS 4
- React Router DOM 7, usado como proveedor `BrowserRouter`
- `react-big-calendar`, `react-datepicker`, `date-fns` y `moment` en flujos de calendario/fechas

La aplicacion utiliza arquitectura modular por dominio funcional.

Cada modulo debe mantenerse consistente entre:

```text
pages
models
store/slices
store/sagas
shared
```

No todos los dominios tienen hoy implementacion completa en todas las capas. Al documentar o extender un modulo, verificar primero el estado real del codigo.

---

# Principios Arquitectonicos

## Separacion de Responsabilidades

Cada capa tiene una responsabilidad principal.

```text
models
    ↑
utils
    ↑
components
    ↑
shared
    ↑
pages
    ↑
store
    ↑
router
```

### Models

Contratos de datos, estados Redux, DTOs y props reutilizables.

### Utils

Infraestructura reutilizable: requests, hooks, validaciones, mappers, conversores, fechas y constantes.

### Components

UI reutilizable. Existen excepciones actuales con integraciones tecnicas (`fingerprint`, `imageCapture`, `Sidebar`, `Tab`, `Toast`, `ColumnManager`) que consumen Redux o servicios del navegador.

### Shared

Composiciones reutilizables por dominio, especialmente `shared/catalogos`.

### Pages

Orquestacion de negocio, formularios, modales, tablas, navegacion y dispatch de acciones.

### Store

Estado global con Redux Toolkit, efectos con Redux Saga y persistencia con Redux Persist.

### Router

Navegacion interna basada en Tabs y registro centralizado de vistas.

---

# Modulos Actuales

Los dominios principales bajo `src/pages` son:

```text
administracion
auth
bancoDeSangre
controlDeCalidad
dashboard
historiaClinica
inventarios
laboratorio
seguridad
```

Estado actual por dominio:

- `administracion`: principalmente catalogos CRUD y empresa; usa `store/slices/administracion/catalogos` y `store/sagas/administracion/catalogos`.
- `auth`: login, empresa de login, inactividad y cierre de sesion; persiste en Redux Persist.
- `dashboard`: tabs, ingreso, perfil, perfilUsuario, usuarioConfiguracion, configuracionImpresiones y reportes.
- `laboratorio`: calendario, ordenesMultiples y orden; tambien contiene saga usada por `bancoDeSangre/ordenes`.
- `seguridad`: bitacora y permisos por perfil.
- `historiaClinica`: encuesta, mediciones, exploracion fisica y motivo de rechazo en store propio.
- `bancoDeSangre`: varias pantallas usan estado local y `requestApi` directo; no existe rama propia en `store`.
- `inventarios`: `existencias` y `transacciones` usan estado local y `requestApi` directo; no existe rama propia en `store`.
- `controlDeCalidad`: `controles` reutiliza catalogos de administracion; analisis usa `controlAnalisis` en store de administracion y una carga directa de pruebas desde la pagina.

---

# Organizacion por Modulos

La estructura ideal por dominio es:

```text
pages/dashboard/ingreso
models/dashboard/ingreso
store/slices/dashboard/ingreso
store/sagas/dashboard/ingreso
shared/dashboard/ingreso
```

Al agregar o modificar un modulo:

1. Verificar si existe implementacion reutilizable.
2. Revisar primero `pages`, `models`, `store/slices`, `store/sagas`, `shared` y `utils`.
3. Mantener contratos en `models`.
4. Mantener efectos asincronos en Saga cuando el modulo ya siga ese flujo.
5. No copiar excepciones legacy como patron nuevo.

---

# Convenciones de TypeScript

## Types e Interfaces

Convencion principal:

```ts
export type _IngresoState = {};

export type _ResponseApi<T> = {};

export interface _TextProps {}
```

Evitar en contratos nuevos reutilizables:

```ts
export type IngresoState = {};

export interface TextProps {}
```

Estado actual verificado:

- Existen excepciones heredadas sin `_`, por ejemplo `RootState`, `AppDispatch`, `Window`, algunos props locales y algunos modelos (`Data`, `SearchResult`, `ImpresoraConfigItem`).
- Los tipos locales de un solo archivo tambien aparecen dentro de paginas, componentes y utils.
- No ampliar estas excepciones salvo que el tipo sea estrictamente privado del archivo.

---

## Tipado Estricto

El proyecto tiene `strict`, `noUnusedLocals`, `noUnusedParameters` y reglas estrictas en `tsconfig.app.json`.

Evitar en codigo nuevo:

```ts
any;
```

Preferir:

```ts
unknown;
```

o contratos especificos definidos en `models`.

Estado actual: existen usos heredados de `any` en helpers genericos, tablas, formularios, biometricos, sagas y algunas paginas. No documentarlos como patron permitido.

---

# Models

`models` es la fuente de verdad para contratos reutilizables.

Contiene:

- interfaces
- types
- DTOs
- requests
- responses
- estados Redux
- props de componentes
- declaraciones globales en `models/global/root.d.ts`

No existe `src/models/index.ts` global. Los imports apuntan a archivos concretos o subcarpetas.

---

# Components

Componentes reutilizables actuales:

```text
Button
CheckBox
ColumnManager
DatePicker
Divider
DropdownMenu
fingerprint
Footer
Form
Icon
Image
imageCapture
Input
Loading
Modal
Navbar
Pagination
RadioButton
Section
Select
Sidebar
Steps
Svg
Switch
Tab
Table
Text
TextArea
TextWithColumn
Timer
Toast
TreeView
Video
```

Patrones importantes:

- `Form` envuelve `FormProvider`.
- `FormField` usa `Controller` de React Hook Form y acepta `component={Input | SelectConBusqueda | Checkbox | ...}`.
- `Table` soporta columnas tipadas, ordenamiento local, orden custom y render personalizado.
- `ColumnManager` usa Redux para persistir preferencias de columnas.
- `Tab`, `Sidebar`, `Toast` y componentes biometricos consumen Redux.
- `fingerprint` integra SDK externo y puede llamar `requestApi`.
- `imageCapture` usa `navigator.mediaDevices`, canvas y servicios propios.

---

# Shared

`shared` contiene composiciones reutilizables actuales:

```text
shared/bancoDeSangre/Header.tsx
shared/catalogos/BuscadorConFiltros.tsx
shared/catalogos/LayoutCatalogo.tsx
shared/general/ModalWarnings.tsx
```

`shared/catalogos` es base para pantallas CRUD: filtros, tabla, paginacion, preferencias de columnas y modales.

---

# Pages

`pages` orquesta flujos de negocio.

Puede contener:

```text
index.tsx
form/
Columns.tsx
Modal.tsx
schema.ts
helpers.ts
```

Patrones actuales:

- Formularios con React Hook Form y Zod.
- Tablas con columnas fuera de la vista cuando el modulo es grande.
- Modales especificos dentro del modulo.
- Navegacion interna mediante `actions.dashboard.tabs.addTab`.
- Uso de `useTabParams<T>()` para parametros entre tabs.
- Algunos modulos legacy hacen requests directos desde pages; no expandir este patron.

---

# Formularios

Todos los formularios nuevos deben usar:

- React Hook Form
- Zod

Patron esperado:

```ts
const methods = useForm({
    resolver: zodResolver(schema),
});
```

Los controles integrados al formulario deben usar:

```tsx
<FormField name="nombre" component={Input} />
```

---

# Validaciones

Las validaciones reutilizables viven en:

```text
utils/validations
utils/constants.ts
```

Estado actual:

- `utils/validations/formTypes.ts` contiene `numberOptional` y `numberRequired`.
- `utils/constants.ts` contiene `requiredSelect`, `pageSizeOptions` y `months`.
- Muchos schemas siguen viviendo junto al modulo en `pages`.

---

# Tablas y Columnas

Las columnas de tablas grandes se definen fuera de la vista principal:

```text
Columns.tsx
*Columns.tsx
```

Patrones actuales:

- `Table` renderiza `render(row)`, `accessor`, `sortValue`, `visible`, `width`.
- `useColumnManager` coordina drag/drop de columnas.
- Preferencias remotas usan `VistaColumnaByUsuario`.
- `shared/catalogos/LayoutCatalogo.tsx` centraliza tabla, paginacion y `ColumnManager` para catalogos.

---

# Redux Toolkit

Redux es fuente de verdad para estado compartido.

Ramas actuales del store:

```text
administracion
auth
dashboard
general
historiaClinica
laboratorio
seguridad
```

No existen ramas propias para:

```text
bancoDeSangre
inventarios
controlDeCalidad
```

En esos casos revisar el modulo antes de asumir arquitectura Redux.

---

# Redux Persist

Persistencia actual:

- `store/index.ts` persiste `auth`.
- `store/slices/administracion/catalogos/index.ts` persiste multiples combos de catalogos.

No crear persistencias locales fuera del store.

---

# Redux Saga

Flujo ideal:

```text
Page
 ↓
Dispatch
 ↓
Saga
 ↓
Request
 ↓
Reducer
 ↓
Store
```

Estado actual:

- `auth`, `administracion/catalogos`, `dashboard`, `historiaClinica`, `laboratorio` y `seguridad` siguen este patron en gran parte.
- `bancoDeSangre`, `inventarios`, partes de `dashboard/ingreso/home`, `controlDeCalidad/analisis` y `components/fingerprint` hacen llamadas directas a `requestApi`.
- Para funcionalidad nueva, preferir Saga salvo que se este manteniendo una pantalla legacy y el cambio sea documental o minimo.

---

# Requests

Infraestructura actual:

```text
utils/requestAPI.ts
utils/requestFormData.ts
utils/requestLocalAPI.ts
utils/refreshAccesToken.ts
```

Responsabilidades:

- `requestApi`: `fetch`, loading global, headers, access token, refresh token y logout en 401.
- `requestApiFile`: subida con `FormData` usando `fetch`.
- `uploadRequest`: subida con `XMLHttpRequest`.
- `requestLocalApi`: endpoints locales (`environment.urlLocal`).

Toda integracion nueva debe reutilizar esta infraestructura.

---

# Modo de Operacion y Versiones de API

## Configuracion por Unidad Medica

- `src/main.tsx` carga `public/appsettings.json` antes de renderizar la app mediante `loadEnvironment` de `src/environment/index.ts`.
- `Settings` contiene las URL de la API, los servicios locales y la API de impresion (`url`, `urlLocal`, `printApiUrl`). `Settings.unidadMedicaClave` identifica la unidad que opera la instancia. Se recortan espacios y, si la clave falta, se usa una cadena vacia.
- Los scripts de Vite `dev:satelite`, `dev:satelite-2` y `dev:concentrado` seleccionan un modo de desarrollo de Vite. El selector de versiones de API usa `environment.unidadMedicaClave`.

## Seleccion por Recurso y Operacion

- `src/utils/apiEndpoints/privados/` registra el metodo HTTP y la ruta de cada version privada bajo `api/v1/privados/`.
- `src/utils/apiEndpoints/empresas/` mapea cada unidad medica a las versiones habilitadas por recurso y operacion. `resolveEndpointVersion(recurso, operacion)` devuelve la version configurada o `undefined`. Si no hay configuracion para la unidad o la operacion, se usa el flujo habitual.
- Los esquemas Zod viven junto al formulario. Cuando una version excluye campos, derivar su esquema con `.omit()` antes de agregar refinamientos que dependan de esos campos. Usar el esquema activo para decidir que campos mostrar y construir el payload a partir de los datos parseados.
- En el request de la saga, usar la ruta y el metodo del registro correspondiente a la misma version que usa el formulario. Sustituir `{id}` en operaciones por identificador y conservar el flujo habitual para las operaciones sin version privada.

Operaciones privadas habilitadas para San Vicente:

| Recurso | Operaciones | Version |
| --- | --- | --- |
| `donador` | `create`, `update` | `v1` |
| `paciente` | `create`, `update` | `v1` |
| `ingresoCreation` | `create`, `update` | `v1` |
| `ingresoExternoManual` | `batch` | `v1` |

En `IngresoCreation`, el alta usa `POST` y la edicion usa `PUT` con el ID. La variante privada excluye tipo de derechohabiente, agregado medico, convenio, NSS, IDEE, procedencia y observaciones del formulario de guardado, su validacion y el payload. Las busquedas y la consulta de permisos de edicion son operaciones independientes.

---

# Router

La aplicacion usa navegacion basada en Tabs.

Archivo real:

```text
src/router/tabRoutes.ts
```

No usar el nombre `TabRoutes.ts`; el archivo actual esta en minusculas.

La navegacion interna se realiza mediante:

```ts
dispatch(
    actions.dashboard.tabs.addTab(...)
)
```

`Navigation` decide entre Login y Dashboard usando:

```ts
state.auth.log.isAuthenticated
```

`BrowserRouter` se usa como proveedor alrededor del Dashboard autenticado. No existe un arbol de `<Route />` para modulos internos.

---

# Parametros entre Tabs

Enviar:

```ts
tabs.addTab({
    path,
    params,
});
```

Recuperar:

```ts
useTabParams<T>();
```

`useTabParams` busca por path y por defecto usa `inicio/agregarIngreso`.

---

# Utils

`utils` contiene:

- `requestAPI.ts`, `requestFormData.ts`, `requestLocalAPI.ts`
- `sagaUtils.ts`
- `refreshAccesToken.ts`
- `handlerError.ts`
- `constants.ts`
- `formatDates`
- `converters`
- `mappers`
- `stateless`
- `validations`
- hooks reutilizables

Hooks actuales:

```text
useCatalog
useGetCatalogosDependiente
useColumnManager
useDebounce
useFocusNavigation
useInactivity
useLoader
useShortcut
useTabParams
```

Nota: el archivo se llama `useShorcut.ts`, con typo heredado.

`handlerError.ts` no tiene usos actuales y parece desalineado con `generalActions`; verificar antes de reutilizar.

---

# Mocks

`mocks` contiene datos de prototipo y soporte visual.

Estado actual:

- `mocks/historiaClinica/encuestaEstatica.ts` exporta columnas/tipos usados por pantallas de historia clinica.
- `mocks/historiaClinica/predonador.ts`, `mocks/ingresos` y `mocks/ordenesMultiples` son datos de desarrollo/prototipo.

No usar mocks como fuente productiva nueva.

---

# Convenciones de Imports

Preferir imports absolutos configurados en `tsconfig.app.json`:

```ts
import Text from 'components/Text';
import { actions } from 'store/slices';
```

Alias disponibles:

```text
assets/*
components/*
environment/*
mocks/*
models/*
pages/*
store/*
src/*
utils/*
```

Tambien existe alias `reducers/*`, aunque no hay carpeta `src/reducers` actual.

---

# Buenas Practicas

✔ Mantener modulos desacoplados.

✔ Reutilizar componentes, hooks y layouts existentes.

✔ Centralizar contratos reutilizables en `models`.

✔ Centralizar requests en utils y, para codigo nuevo, dispararlos desde Saga.

✔ Usar React Hook Form y Zod.

✔ Registrar vistas en `router/tabRoutes.ts`.

✔ Mantener acciones agrupadas en `store/slices/index.ts`.

✔ Mantener watchers agrupados en `store/sagas/index.ts`.

✔ Documentar excepciones reales como deuda, no como patron recomendado.

---

# Evitar

✖ Crear rutas internas con `<Route />`.

✖ Abrir pantallas internas fuera de `actions.dashboard.tabs.addTab`.

✖ Nuevas llamadas HTTP directas desde pages/components.

✖ Nuevos contratos reutilizables fuera de `models`.

✖ Nuevo `any` sin necesidad comprobada.

✖ Duplicar componentes o validaciones.

✖ Copiar patrones legacy sin revisar si existe Saga/store/shared reutilizable.

---

# Regla Fundamental

Antes de crear cualquier archivo nuevo:

1. Verificar si ya existe una implementacion reutilizable.
2. Mantener la estructura modular existente.
3. Respetar la separacion entre UI, negocio, estado y navegacion.
4. Seguir las convenciones de nombres establecidas.
5. Confirmar con codigo real si el modulo usa Redux/Saga o estado local.
6. Mantener consistencia con la arquitectura actual del proyecto.
