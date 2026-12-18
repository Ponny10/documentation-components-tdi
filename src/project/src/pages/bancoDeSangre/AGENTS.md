# Banco De Sangre Pages Agent

## Objetivo

`pages/bancoDeSangre` contiene flujos operativos de banco de sangre.

Submodulos actuales:

```text
citas
descarteBolsas
egresosExternos
fragmentaciones
ingresosExternos
ordenes
poolDeComponentes
rechazoIngresos
trazabilidadBolsas
```

---

# Responsabilidades

- Gestionar ingresos/egresos externos.
- Gestionar fragmentaciones.
- Gestionar pool de componentes.
- Gestionar descarte de bolsas.
- Gestionar rechazo de ingresos.
- Consultar trazabilidad de bolsas.
- Capturar ordenes.
- Mantener UI de citas legacy.

---

# Estado actual de arquitectura

No existe rama propia:

```text
state.bancoDeSangre
actions.bancoDeSangre
```

Varias paginas usan:

- `useState`
- `useEffect`
- `requestApi` directo
- `Table`
- `Pagination`
- `Modal`
- `ColumnManager`

`ordenes` usa `actions.laboratorio.orden` y saga de laboratorio.

---

# Models

Contratos actuales:

```text
models/bancoDeSangre/descartesBolsas.ts
models/bancoDeSangre/egresosExternos.ts
models/bancoDeSangre/ingresosExternos.ts
models/bancoDeSangre/orden.ts
models/bancoDeSangre/poolDeComponentes.ts
models/bancoDeSangre/rechazoIngresos.ts
```

Agregar contratos nuevos aqui si pertenecen al dominio.

---

# Rutas

Las rutas activas estan registradas en:

```text
router/tabRoutes.ts
```

Con prefijo:

```text
bancodesangre/
```

`citas` esta comentado en rutas actuales.

---

# Formularios y Modales

Usar componentes globales:

- `Form`
- `FormField`
- `Input`
- `SelectConBusqueda`
- `Modal`
- `Table`
- `Pagination`

Mantener modales especificos dentro del submodulo.

---

# Requests

Estado actual: varios submodulos llaman `requestApi` directo desde page.

Para funcionalidad nueva grande, preferir crear:

```text
store/slices/bancoDeSangre/<modulo>
store/sagas/bancoDeSangre/<modulo>
models/bancoDeSangre/<modulo>.ts
```

Para mantenimiento pequeno, seguir patron local existente sin ampliar alcance.

---

# Evitar

✖ Crear datos mock como fuente de verdad.

✖ Mezclar contratos con componentes.

✖ Mover `ordenes` fuera de `laboratorio.orden` sin revisar saga y tabs.

✖ Agregar requests directos nuevos si se esta creando un flujo desde cero.

