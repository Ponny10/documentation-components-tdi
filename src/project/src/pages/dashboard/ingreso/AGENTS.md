# Dashboard Ingreso Pages Agent

## Objetivo

`pages/dashboard/ingreso` contiene el flujo de ingresos de donadores.

Estructura actual:

```text
ingreso/
├── home/
└── form/
```

---

# Responsabilidades

- Listar ingresos.
- Filtrar y paginar ingresos.
- Administrar preferencias de columnas.
- Crear/editar ingresos.
- Buscar predonador y paciente.
- Capturar datos de predonador/paciente.
- Integrar foto y huellas.
- Generar/cancelar ingreso.
- Cerrar evento de donacion.
- Editar bolsa.
- Editar fenotipos/anticuerpos.
- Abrir historia clinica con params de tab.

---

# Store

Rama:

```text
state.dashboard.ingreso
actions.dashboard.ingreso
```

Slices:

```text
ingreso
formIngreso
donadorFotoIngreso
donadorBlobIngreso
```

Sagas:

```text
store/sagas/dashboard/ingreso
```

Models:

```text
models/dashboard/ingreso
```

---

# home

`home/index.tsx` contiene:

- tabla principal de ingresos
- filtros
- paginacion
- `ColumnManager`
- modales de cancelacion/cierre
- `FenotipoAnticuerpoModal`
- `BolsaModal`
- apertura de FormIngreso
- apertura de Historia Clinica

Estado actual:

- la busqueda principal usa saga `getIngresos`.
- varias acciones puntuales llaman `ingresoRequest` directo desde la page.
- algunos combos de modal se cargan con `requestApi` directo.

No extender requests directos si se crea flujo nuevo.

---

# form

`form/index.tsx` contiene formulario por pasos:

- Predonador
- Paciente cuando aplica por tipo de donacion

Usa:

- `useTabParams<_Params>()`
- `useForm`
- `makeSchemaIngreso`
- `Steps`
- `FormPredonador`
- `FormPaciente`
- `ModalPredonador`
- `ModalSearchPacienteGeneral`

Al montar:

- dispara `getCatalogItem`
- si hay `idIngreso`, dispara `getIngresoById`

Al desmontar:

- limpia seleccion de donador/paciente
- limpia ingreso

---

# Biometricos

La captura de foto/huella se apoya en:

```text
components/fingerprint
components/imageCapture
store/slices/dashboard/ingreso/donadorBlobIngresoSlice.ts
store/slices/dashboard/ingreso/donadorFotoIngresoSlice.ts
```

No mover logica biometrica sin revisar componentes, controllers y sagas.

---

# Historia Clinica

Se abre con:

```ts
actions.dashboard.tabs.addTab({
    path: 'inicio/historiaClinica',
    params,
});
```

Params modelados en:

```text
models/historiaClinica
```

---

# Convenciones

- Schemas en `form/schema*.ts`.
- Columnas en `home/ingresoColumns.tsx` y `form/Columns.tsx`.
- Tipos de ingreso en `models/dashboard/ingreso`.
- Requests en `store/sagas/dashboard/ingreso/*Request.ts`.
- Mantener `inicio/agregarIngreso` como path del formulario registrado.

---

# Evitar

✖ Duplicar busquedas de predonador/paciente fuera de saga existente.

✖ Cambiar params de historia clinica sin actualizar `models/historiaClinica`.

✖ Crear estado global para flags puramente locales de modal.

✖ Tocar biometricos sin revisar SDK, slices y requests de blobs/fotos.
