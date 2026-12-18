# Shared Agent

## Objetivo

La carpeta `shared` contiene componentes, layouts y composiciones reutilizables asociadas a un contexto funcional especifico.

Su proposito es evitar duplicacion dentro de un dominio o conjunto de modulos.

---

# Estructura actual

```text
shared/
├── bancoDeSangre/
│   └── Header.tsx
├── catalogos/
│   ├── BuscadorConFiltros.tsx
│   └── LayoutCatalogo.tsx
└── general/
    └── ModalWarnings.tsx
```

---

# Diferencia con Components

## Components

Contiene bloques UI genericos para toda la aplicacion.

Ejemplos:

```text
Button
Text
Input
Select
Modal
Table
Pagination
```

No deberian contener reglas de negocio nuevas.

---

## Shared

Contiene composiciones reutilizables construidas a partir de componentes base.

Ejemplos actuales:

```text
Header
BuscadorConFiltros
LayaoutCatalogo
ModalWarnings
```

Pueden pertenecer a un dominio funcional.

---

# Responsabilidades

Shared puede contener:

- layouts parciales
- encabezados reutilizables
- filtros reutilizables
- wrappers visuales
- composiciones de componentes
- estructuras repetidas de modulos
- modales globales o semiglobales

---

# shared/catalogos

Es el bloque compartido mas importante.

Contiene:

```text
BuscadorConFiltros.tsx
LayoutCatalogo.tsx
```

Nota: el componente exportado se llama `LayaoutCatalogo`, con typo heredado. No renombrarlo en documentacion o imports sin refactor dedicado.

## BuscadorConFiltros

Renderiza filtros dinamicos para catalogos:

- input
- select
- date
- boton opcional de alta

Usa:

- `Input`
- `SelectConBusqueda`
- `DatePicker`
- `Button`

Estado actual: define props locales (`Filtro`, `BuscadorConFiltrosProps`) dentro del archivo.

## LayaoutCatalogo

Compone:

- `Table`
- `Pagination`
- `ColumnManager`
- modal de catalogo recibido por props
- `useColumnManager`
- `pageSizeOptions`

Maneja:

- resultados
- paginacion
- preferencias de columnas
- bandera de delete
- bandera opcional de envio
- seleccion de catalogo

Sus props reutilizables viven en:

```text
models/administracion/catalogos/shared/layaoutCatalogo.ts
```

---

# shared/bancoDeSangre

Contiene `Header.tsx`.

Responsabilidad:

- Encabezado visual reutilizable del dominio banco de sangre.
- Reutiliza `Text` y `Divider`.

---

# shared/general

Contiene `ModalWarnings.tsx`.

Responsabilidad:

- Mostrar advertencias globales desde `state.general.warningsModalSections`.
- Usar el modal global y acciones de `general`.

Estado actual: `ModalWarnings` define un prop local vacio.

---

# Cuando usar Shared

Crear o mover a shared cuando:

✔ Se utiliza en multiples pantallas.

✔ Pertenece a un mismo dominio funcional.

✔ Combina varios componentes base.

✔ Encapsula estructura visual repetida.

✔ Evita duplicacion en modulos hermanos.

---

# Cuando usar Components

Crear en components cuando:

✔ Puede utilizarse en cualquier modulo.

✔ No tiene dependencia funcional.

✔ Representa un elemento UI generico.

✔ No conoce reglas de negocio.

---

# Dependencias Permitidas

Shared puede consumir:

```text
components
models
utils
assets
```

Tambien puede consumir:

- hooks compartidos
- constantes compartidas
- store solo para composiciones globales existentes como `ModalWarnings`

---

# Dependencias Restringidas

Evitar dependencias directas con:

```text
pages
router
sagas
requests de dominio
```

Evitar consumir `store` salvo que la composicion sea global o el patron ya exista.

---

# Buenas practicas

✔ Reutilizar componentes base.

✔ Agrupar por dominio.

✔ Mantener responsabilidad unica.

✔ Evitar duplicacion de layouts.

✔ Mantener contratos reutilizables en models.

✔ Mantener composiciones pequenas.

✔ Documentar typos heredados si afectan imports (`LayaoutCatalogo`).

---

# Evitar

✖ Duplicar componentes de `components`.

✖ Crear logica de negocio compleja.

✖ Consumir APIs.

✖ Acceder directamente a sagas.

✖ Convertir shared en una segunda carpeta pages.

✖ Agregar estado global innecesario.

---

# Regla Arquitectonica

Components proporciona bloques de construccion.

Shared construye estructuras reutilizables usando esos bloques.

Pages orquesta flujos de negocio utilizando ambos.
