# Store Agent

## Objetivo

La carpeta `store` centraliza estado global y efectos asincronos mediante:

- Redux Toolkit
- Redux Saga
- Redux Persist

Es fuente de verdad para estados compartidos entre modulos.

---

# Arquitectura General

```text
store/
├── index.ts
├── sagas/
└── slices/
```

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

`controlDeCalidad` reutiliza slices/sagas de `administracion.catalogos`.

`bancoDeSangre/ordenes` usa acciones/sagas de `laboratorio.orden`.

---

# Entry Point

`store/index.ts` configura:

- `configureStore`
- `persistReducer`
- `persistStore`
- `createSagaMiddleware`
- `rootSaga`
- `RootState`
- `AppDispatch`
- helpers `getToken`, `getAccesToken`, `loading`, `logout`

Configuracion actual:

- `thunk: false`
- `immutableCheck: false`
- `serializableCheck` ignora acciones de Redux Persist
- persistencia principal con key `cibank`
- whitelist principal: `auth`

---

# Slices

Los slices contienen:

- estado inicial
- reducers puros
- acciones de estado
- eventos consumidos por sagas

Ejemplo:

```ts
const initialState = {
   ...
};
```

---

## Acciones de Saga

Cuando una accion no modifica estado directamente:

```ts
getIngresos: (_state, _action) => undefined;
```

significa que la accion funciona como evento para Saga.

Estas acciones no deben contener logica.

---

## Acciones de Estado

Las acciones que modifican store suelen comenzar con:

```text
set
update
reset
close
add
remove
```

Ejemplos actuales:

```ts
setIngresos;
setOrderColumns;
updateOrderColumnsVisibility;
resetIngreso;
closeTab;
addTab;
removeToast;
```

---

# Estado Global

El store debe contener informacion compartida.

Evitar almacenar:

- estados temporales exclusivos de un componente
- flags locales de modal sin uso transversal
- variables derivables con `useMemo`
- valores de formulario que no cruzan pantallas

Para esos casos usar:

```ts
useState;
useReducer;
useMemo;
useRef;
```

Estado actual:

- Varios modulos nuevos/legacy (`bancoDeSangre`, `inventarios`) usan estado local y no tienen slice.
- `general` centraliza loading, toasts, warnings, modal de logout y estado de catalogos.
- `dashboard.tabs` centraliza tabs abiertas, tab activa, child activo y params.

---

# Sagas

Las sagas son responsables de:

- llamadas API
- procesos asincronos
- transformaciones complejas
- coordinacion entre modulos
- manejo de errores
- persistencia remota de preferencias

Las paginas nuevas no deben consumir APIs directamente.

---

## Flujo esperado

```text
Page
↓
Dispatch Action
↓
Saga
↓
Request
↓
Reducer
↓
Store
↓
UI
```

---

## Watchers actuales

`store/sagas/index.ts` registra:

```text
watchAdministracionSagas
watchAuthSagas
watchDashboardSagas
watchHistoriaClinicaSagas
watchLaboratorio
watchSeguridadSagas
```

Cada dominio debe exponer su watcher desde un `index.ts` o archivo equivalente.

---

# Requests

Las llamadas HTTP deben definirse en archivos independientes dentro de sagas:

```text
modulo/
├── moduloRequest.ts
├── moduloSaga.ts
└── moduloMapper.ts
```

Responsabilidades:

### request.ts

- construir endpoints
- preparar query params
- ejecutar `requestApi`, `requestLocalApi`, `requestApiFile` o `uploadRequest`

### saga.ts

- ejecutar `call`
- manejar errores
- disparar reducers
- disparar toasts
- coordinar flujos

### mapper.ts

- transformar response API a state o forma UI
- no ejecutar efectos secundarios

---

# Organizacion de Reducers

`store/slices/index.ts` agrupa:

```ts
export const actions = {
    administracion,
    auth,
    dashboard,
    general,
    historiaClinica,
    laboratorio,
    seguridad,
};
```

y combina reducers con:

```ts
combineReducers(...)
```

Cada dominio debe exponer:

- `*Actions`
- `*Reducers` o slice reducer

---

# Modulos actuales

## administracion

Contiene `catalogos`.

`catalogos` agrupa decenas de slices CRUD.

Patrones especiales:

- muchos combos se persisten con `persistReducer`
- `catalogosActions` agrupa acciones por catalogo
- `catalogosReducers` combina reducers con nombres `*Reducer`
- `watchCatalogosSagas` registra todos los watchers
- `controlAnalisis` vive aqui aunque lo usa `controlDeCalidad/analisis`

## auth

`logSlice` maneja:

- autenticacion
- menus
- tokens
- empresa de login
- unidad medica
- usuario
- eventos de inactividad

`signOut` en Saga llama request, resetea sesion y cierra tabs.

## dashboard

Agrupa:

- configuracionImpresiones
- ingreso
- perfil
- perfilUsuario
- tabs
- usuarioConfiguracion
- reports

`dashboard/ingreso` combina:

- ingreso
- formIngreso
- donadorFotoIngreso
- donadorBlobIngreso

## general

Slice global para:

- loading
- toasts
- modal logout
- warnings
- warnings modal
- catalogStatus

## historiaClinica

Slice unico con:

- encuesta
- mediciones
- exploraciones
- motivo de rechazo
- respuestas originales/editadas
- medicos
- tipos de rechazo

## laboratorio

Agrupa:

- calendario
- orden
- ordenesMultiples

## seguridad

Agrupa:

- bitacora
- permisos

---

# Persistencia

Redux Persist se utiliza en:

```text
store/index.ts
store/slices/administracion/catalogos/index.ts
```

Persistencias actuales:

- `auth` a nivel raiz.
- combos de catalogos como pais, equipo, analito, estado, municipio, unidadMedida, unidadMedica, usuarioInterno, componente, seccion, indicacion, especialidad, puesto, sexo, estudio, tipos y otros.

Evitar persistencias locales dentro de modulos.

---

# Catalogos

`administracion/catalogos` tiene patron propio:

- slice por catalogo
- saga por catalogo
- request por catalogo
- mapper opcional
- `baseCatalog` para factories y handlers
- `useCatalog` en paginas
- `LayaoutCatalogo` en shared

`handlersCatalogs` mapea dependencias de catalogos a acciones `set*Combo`.

---

# Barrel Pattern

Mantener agrupadores:

```text
store/slices/index.ts
store/sagas/index.ts
store/slices/<dominio>/index.ts
store/sagas/<dominio>/index.ts
```

Evitar imports profundos desde paginas cuando ya exista accion agrupada.

Preferir:

```ts
actions.dashboard.ingreso.formIngreso.getCatalogItem();
```

---

# Buenas practicas

✔ Mantener estructura espejo con pages cuando exista store del dominio.

✔ Utilizar Redux Toolkit.

✔ Utilizar Redux Saga para efectos nuevos.

✔ Mantener requests separados.

✔ Utilizar barrel files.

✔ Centralizar acciones globales.

✔ Mantener tipado estricto.

✔ Mantener reducers puros.

✔ Persistir solo estados necesarios.

---

# Evitar

✖ Llamadas API nuevas desde paginas.

✖ Llamadas API nuevas desde componentes.

✖ Logica asincrona en reducers.

✖ Imports profundos cuando existe `actions`.

✖ Estado duplicado.

✖ Side effects fuera de Saga.

✖ Modificar estado fuera de Redux Toolkit.

✖ Crear ramas de store para estado puramente local.

---

# Regla Arquitectonica

Todo acceso nuevo a servicios externos debe pasar por Saga.

Todo estado compartido debe pasar por Redux.

Las paginas orquestan.

Las sagas ejecutan.

Los reducers almacenan.

Las excepciones existentes deben tratarse como deuda o compatibilidad, no como plantilla para codigo nuevo.
