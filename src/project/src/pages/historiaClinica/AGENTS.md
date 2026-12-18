# Historia Clinica Pages Agent

## Objetivo

`pages/historiaClinica` contiene captura y actualizacion de historia clinica del ingreso.

Estructura actual:

```text
historiaClinica/
├── DataPredonador.tsx
├── DisplayField.tsx
├── index.tsx
├── encuesta/
├── encuestaEstatica/
└── inspeccionFisica/
```

---

# Responsabilidades

- Mostrar datos del predonador recibidos por tab params.
- Cargar encuesta dinamica.
- Cargar mediciones y exploraciones.
- Editar respuestas de encuesta.
- Editar respuestas de mediciones/exploracion.
- Gestionar motivo de rechazo.
- Guardar cambios consolidados.

---

# Navegacion y params

Se abre desde ingreso con path:

```text
inicio/historiaClinica
```

La pagina lee:

```ts
useTabParams<_HistoriaClinicaParams>('inicio/historiaClinica')
```

No cambiar estructura de params sin actualizar:

```text
models/historiaClinica
pages/dashboard/ingreso
router/tabRoutes.ts
```

---

# Store y Saga

Usar:

```text
state.historiaClinica
actions.historiaClinica
```

Slice:

```text
store/slices/historiaClinica/index.ts
```

Saga:

```text
store/sagas/historiaClinica/historiaClinica.ts
```

Request:

```text
store/sagas/historiaClinica/historiaClinicaRequest.ts
```

---

# Flujo

```text
HistoriaClinica page
↓
DataPredonador
↓
TabsHistoriaClinica + InspeccionFisica
↓
Encuesta
↓
setUpdateHistoriaClinica
↓
Saga consolida cambios
↓
Request update
```

Al desmontar, la pagina dispara:

```ts
actions.historiaClinica.resetHistoriaClinica()
```

---

# Encuesta dinamica

`encuesta/` renderiza secciones y preguntas.

Las respuestas se guardan en:

```text
respuestaEncuesta
respuestaEncuestaOriginal
```

La saga envia solo respuestas modificadas.

---

# Encuesta estatica

`encuestaEstatica/` contiene:

- mediciones
- exploracionFisica
- antecedentesGineco
- `MedicionesColumns.tsx`

Estado actual:

- Usa columnas desde `mocks/historiaClinica/encuestaEstatica.ts`.
- Ese uso de mocks es excepcion heredada.

---

# Evitar

✖ Usar mocks nuevos como fuente de datos.

✖ Guardar respuestas directamente desde componentes sin pasar por actions.

✖ Cambiar IDs usados como keys de mapas sin revisar saga de update.

✖ Cerrar tab con path distinto a `inicio/historiaClinica`.

