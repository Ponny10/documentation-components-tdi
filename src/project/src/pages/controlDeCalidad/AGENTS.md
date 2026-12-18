# Control De Calidad Pages Agent

## Objetivo

`pages/controlDeCalidad` contiene administracion y analisis de control de calidad.

Estructura actual:

```text
controlDeCalidad/
├── controles/
└── analisis/
```

---

# Responsabilidades

- Administrar controles.
- Administrar pruebas/codigos de control.
- Administrar resultados de calidad.
- Visualizar analisis Westgard.
- Visualizar Trending.
- Visualizar Shift Analysis.

---

# Store usado

No existe rama propia `controlDeCalidad`.

El modulo usa:

```text
state.administracion.catalogos.controlReducer
state.administracion.catalogos.controlCodigoReducer
state.administracion.catalogos.resultadoCalidadReducer
state.administracion.catalogos.controlAnalisisReducer
```

Acciones:

```text
actions.administracion.catalogos.controlActions
actions.administracion.catalogos.controlCodigoActions
actions.administracion.catalogos.resultadoCalidadActions
actions.administracion.catalogos.controlAnalisisActions
```

---

# controles

`controles/index.tsx` usa:

- `useCatalog`
- `LayaoutCatalogo`
- `BuscadorConFiltros`
- modales propios
- columnas propias
- `useShortcut`
- tabs para abrir analisis

Flujo visual:

```text
Controles
↓
Pruebas de control
↓
Resultados de prueba
```

---

# analisis

`analisis/QualityAnalysisPage.tsx` se reutiliza para:

```text
westgard.tsx
trending.tsx
shiftAnalysis.tsx
```

Usa:

- filtros por control, lote, codigo y fechas
- `QualityAnalysisChart`
- `qualityAnalysisHelpers`
- `controlAnalisis` en Redux
- `requestApi` directo para cargar pruebas del control seleccionado

El request directo de pruebas es estado actual; no expandirlo como patron general.

---

# Helpers

`qualityAnalysisHelpers.ts` contiene reglas y calculos:

- `WESTGARD_RULES`
- `getTrendDirection`
- `getMovingAverage`
- `getShiftRuns`
- `getPrimaryRule`
- `getRuleCount`

Mantener logica de analisis pura aqui.

---

# Rutas

Rutas activas:

```text
controldecalidad/controles
controldecalidad/westgard
controldecalidad/trending
controldecalidad/shiftanalysis
controles
westgard
trending
shiftanalysis
```

No eliminar rutas cortas sin revisar menus existentes.

---

# Evitar

✖ Crear store duplicado para datos que ya viven en `administracion.catalogos`.

✖ Duplicar `QualityAnalysisPage`.

✖ Meter reglas Westgard en componentes visuales.

✖ Cambiar estructura de control/prueba/resultado sin revisar catalogos.

