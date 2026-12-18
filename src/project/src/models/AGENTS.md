# Models Agent

## Objetivo

La carpeta `models` centraliza contratos de datos utilizados por la aplicacion.

Incluye:

- types
- interfaces
- DTOs
- contratos de requests
- contratos de responses
- estados de Redux
- props de componentes
- tipos globales

Es la fuente principal de verdad para tipado reutilizable.

---

# Arquitectura

La estructura replica principalmente `pages`, `store` y `components`.

Estructura actual:

```text
models/
├── administracion/
├── auth/
├── bancoDeSangre/
├── components/
├── dashboard/
├── general/
├── global/
├── historiaClinica/
├── inventarios/
├── laboratorio/
└── seguridad/
```

No existe un `src/models/index.ts` global. Importar contratos desde su archivo especifico.

---

# Responsabilidades

Models debe contener:

✔ Interfaces.

✔ Types.

✔ DTOs.

✔ Contratos API.

✔ Estados Redux.

✔ Props de componentes reutilizables.

✔ Tipos genericos.

✔ Contratos compartidos.

✔ Declaraciones globales en `.d.ts`.

---

# Convencion de Nombres

Convencion principal:

Todos los types e interfaces reutilizables deben comenzar con `_`.

Ejemplos validos:

```ts
export type _IngresoState = {};

export type _ResponseApi<T> = {};

export interface _TextProps {}
```

Evitar en contratos nuevos:

```ts
export type IngresoState = {};

export interface TextProps {}
```

---

# Excepciones actuales

El codigo contiene excepciones heredadas sin `_`.

Ejemplos verificados:

```text
RootState
AppDispatch
Window
Data
SearchResult
CaptureActionsProps
DatePickerInputProps
ImpresoraConfigItem
IngresoResponseAPI
ActualizacionPorUnidad
DataItem
ModalPerfilUsuarioProps
```

No extender estas excepciones salvo que:

- el tipo sea de una libreria o declaracion global;
- el tipo sea estrictamente local a un archivo;
- renombrarlo implique refactor de codigo fuera del alcance.

---

# Declaraciones Globales

`models/global/root.d.ts` contiene contratos globales:

- `Window.Fingerprint`
- `_RequestAPiProps`
- `_ResponseApi<T>`
- `_ApiSuccess<T>`
- `_ApiError`
- `_ApiErrorItem`
- `_PaginationInfo`
- `_ResponseApiData<T>`
- contratos de catalogos compartidos

Estos tipos se consumen sin import explicito.

Antes de agregar un tipo global, verificar si puede vivir en un model especifico.

---

# Tipos Genericos

Cuando sea necesario reutilizar estructuras, utilizar genericos.

Ejemplo:

```ts
export type _ResponseApi<T> = {
    success: boolean;
    data: T;
};
```

Patrones actuales:

- `_ResponseApi<T>`
- `_ResponseApiData<T>`
- `_DataCatalog<T>`
- `_AdvancedParamsSearch<T>`
- `_UpdateRequestCatalog<T>`
- `_ModalCatalog<T>`
- `_Column<T>`

Evitar duplicar contratos solo porque cambia el tipo interno.

---

# Estados Redux

Los estados utilizados por slices deben definirse en models cuando sean reutilizables o de dominio.

Ejemplo:

```ts
export type _IngresoState = {
    response: _ResponseApiIngreso;
    orderColumns: _OrderColumn[];
};
```

Estado actual:

- Muchos slices importan estados desde `models`.
- Algunos estados o payloads pequenos siguen locales en slices.

Para codigo nuevo, preferir models cuando el contrato cruza archivos.

---

# Requests

Las peticiones deben poseer contratos especificos.

Ejemplo:

```ts
export type _RequestIngreso = {
    page: number;
    pageSize: number;
};
```

Los contratos de request/response viven junto al dominio:

```text
models/dashboard/ingreso
models/administracion/catalogos
models/laboratorio
models/seguridad
```

---

# Responses

Las respuestas de API deben poseer contratos especificos.

Ejemplo:

```ts
export type _ResponseApiIngreso = {
    data: ...
}
```

Reutilizar cuando sea posible:

```ts
_ResponseApi<T>
_ResponseApiData<T>
```

---

# Props de Componentes

Las props reutilizables deben definirse en:

```text
models/components/
```

Ejemplos actuales:

```text
button.ts
camareCapture.ts
datePicker.ts
fingerprint.ts
form.ts
input.ts
pagination.ts
select.ts
table.ts
toast.ts
video.ts
```

Estado actual:

- Existen props locales heredadas en componentes y paginas.
- Si el contrato cruza archivos o se reutiliza, moverlo a `models/components` o al model del dominio.

---

# Ubicacion Correcta

## Componentes

```text
components/Text
↓
models/components/text.ts
```

## Dashboard Ingreso

```text
pages/dashboard/ingreso
↓
models/dashboard/ingreso
```

## Administracion Catalogos

```text
pages/administracion/catalogos
↓
models/administracion/catalogos
```

## Banco de Sangre

```text
pages/bancoDeSangre
↓
models/bancoDeSangre
```

## Seguridad

```text
pages/seguridad
↓
models/seguridad
```

---

# Organizacion Actual por Dominio

### administracion/catalogos

Contiene la mayor parte de contratos CRUD, modales, catalogos, columnas y respuestas.

Incluye tambien contratos usados por control de calidad:

```text
control.ts
controlCodigo.ts
controlAnalisis.ts
resultadoCalidad.ts
```

### dashboard

Contiene ingreso, tabs, reportes y configuracion de impresiones.

### general

Contiene loading, toasts, warnings, perfil, perfilUsuario y usuarioConfiguracion.

### global

Contiene tipos globales y contratos API compartidos.

---

# Dependencias

Models no debe depender de:

- components
- pages
- sagas
- store
- router

Puede importar:

- tipos de React cuando el contrato sea de props
- tipos de Redux Toolkit si el contrato realmente lo necesita
- otros models

Mantener models como capa pura de contratos.

---

# Buenas practicas

✔ Mantener tipado estricto.

✔ Reutilizar contratos.

✔ Utilizar genericos.

✔ Centralizar estados Redux compartidos.

✔ Centralizar props reutilizables.

✔ Replicar estructura de modulos.

✔ Mantener archivos cohesivos.

✔ Documentar excepciones sin convertirlas en patron nuevo.

---

# Evitar

✖ Tipos duplicados.

✖ Nuevos contratos reutilizables dentro de paginas.

✖ Nuevas interfaces reutilizables dentro de componentes.

✖ Contratos inconsistentes entre request, response y state.

✖ Dependencias con logica de negocio.

✖ Nuevos `any`.

✖ Crear un barrel global si no se necesita.

---

# Regla Arquitectonica

Todo contrato de datos reutilizable debe vivir en `models`.

Si un tipo solo existe para una funcion privada, puede permanecer local.

Si un tipo cruza una frontera entre Components, Pages, Store, Sagas, Router o Utils, debe moverse a `models`.
