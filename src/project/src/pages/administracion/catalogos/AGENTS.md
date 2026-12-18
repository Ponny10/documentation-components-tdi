# Administracion Catalogos Agent

## Objetivo

`pages/administracion/catalogos` contiene pantallas CRUD para catalogos del sistema.

Es el modulo mas grande del proyecto y reutiliza un patron comun de:

```text
Page
↓
useCatalog
↓
LayaoutCatalogo
↓
Redux Slice
↓
Saga
↓
Request
```

---

# Estructura actual

Cada catalogo suele tener:

```text
index.tsx
Form*.tsx
Modal*.tsx
*Columns.tsx
schema*.ts(x)
```

El barril principal es:

```text
pages/administracion/catalogos/index.ts
```

Ese archivo importa paginas, aplica `memo` y exporta un objeto `CatalogoPages` usado por `router/tabRoutes.ts`.

---

# Catalogos actuales

Existen decenas de subcarpetas, entre ellas:

```text
almacen
analito
anticoagulante
articulosInsumo
componente
conector
conexionUnidadMedica
configuracion
controlMascara
convenio
dedo
delegacion
devoluciones
diagnostico
documentos
encuesta
encuestaSeccion
envioOrdenes
envioResultados
equipo
equipoLISAnalito
estado
estudio
grupoRH
grupoSanguineo
interpretacionesRango
interpretacionesTabla
interpretacionesTexto
medico
medida
municipio
reglasInterpretaciones
sexo
tipoMovimiento
unidadMedica
vacacionesUsuarioInterno
```

No crear un `AGENTS.md` repetido por cada CRUD si el patron comun aplica; actualizar este archivo cuando cambie la arquitectura de catalogos.

---

# Componentes compartidos

Usar:

```text
shared/catalogos/BuscadorConFiltros.tsx
shared/catalogos/LayoutCatalogo.tsx
pages/administracion/catalogos/general/FormCatalogo.tsx
```

Nota: el componente exportado se llama `LayaoutCatalogo` por typo heredado.

---

# Hooks

Usar:

```text
utils/hooks/catalogos/useCatalogo.ts
utils/hooks/catalogos/useGetCatalogosDependientes.ts
utils/hooks/useShorcut.ts
```

`useShortcut` se importa desde `useShorcut.ts`.

---

# Store

Slices:

```text
store/slices/administracion/catalogos
```

Sagas:

```text
store/sagas/administracion/catalogos
```

Requests:

```text
store/sagas/administracion/catalogos/<catalogo>/<catalogo>Request.ts
```

Factories compartidas:

```text
store/sagas/administracion/catalogos/baseCatalog
```

---

# Preferencias y dependencias

Los catalogos usan:

- `VistaColumnaByUsuario` para preferencias de columnas.
- `getCatalogDependencies` para dependencias.
- `handlersCatalogs` para guardar combos dependientes.
- persistencias selectivas de combos en `store/slices/administracion/catalogos/index.ts`.

---

# Convenciones

- Modelos en `models/administracion/catalogos`.
- Props compartidas de layout en `models/administracion/catalogos/shared/layaoutCatalogo.ts`.
- Acciones agrupadas en `actions.administracion.catalogos`.
- Reducers agrupados como `*Reducer`.
- Sagas con `watch*Saga(s)`.
- Requests con `catalogRequestFactory` cuando el CRUD sea estandar.
- Columnas como `Get*Columns`.
- Formularios con `FormCatalogo`, RHF y Zod.

---

# Control de Calidad

`control`, `controlCodigo`, `resultadoCalidad` y `controlAnalisis` viven en catalogos aunque se usan desde `pages/controlDeCalidad`.

No moverlos sin revisar:

- `pages/controlDeCalidad`
- `router/tabRoutes.ts`
- `store/slices/administracion/catalogos/index.ts`
- `store/sagas/administracion/catalogos/index.ts`

---

# Evitar

✖ Duplicar CRUD completo si `useCatalog` y `LayaoutCatalogo` cubren el caso.

✖ Crear requests desde la page.

✖ Saltar `catalogRequestFactory` para CRUD estandar.

✖ Cambiar keys de persistencia sin migracion.

✖ Renombrar carpetas con casing distinto al usado por imports y rutas.

