# Administracion Pages Agent

## Objetivo

`pages/administracion` contiene pantallas administrativas.

Estructura actual:

```text
administracion/
├── catalogos/
└── empresa/
```

---

# Responsabilidades

- Orquestar catalogos administrativos.
- Exponer configuracion de empresa.
- Reutilizar store de `administracion.catalogos`.
- Registrar vistas desde `router/tabRoutes.ts`.
- Mantener formularios, modales, columnas y schemas dentro del modulo correspondiente.

---

# Store y Sagas

La rama usada es:

```text
state.administracion.catalogos
actions.administracion.catalogos
```

Sagas:

```text
store/sagas/administracion/catalogos
```

Slices:

```text
store/slices/administracion/catalogos
```

`empresa` tambien se maneja dentro de catalogos (`empresaActions`, `empresaSlice`, `empresaSaga`).

---

# Catalogos

`catalogos` es el submodulo principal.

Consultar:

```text
pages/administracion/catalogos/AGENTS.md
```

antes de modificar cualquier catalogo.

---

# Convenciones

- Mantener contracts en `models/administracion/catalogos`.
- Usar `useCatalog` y `LayaoutCatalogo` cuando el catalogo siga el patron CRUD comun.
- Usar `FormCatalogo` cuando el formulario sea CRUD estandar.
- Mantener `schema*.ts(x)` junto al catalogo.
- Mantener `*Columns.tsx` separado de `index.tsx`.
- Abrir vistas por tabs desde `actions.dashboard.tabs.addTab`.

---

# Evitar

✖ Crear requests directos en pages nuevas.

✖ Duplicar layouts de catalogos.

✖ Crear un store fuera de `administracion.catalogos` sin necesidad real.

✖ Renombrar rutas o keys de catalogos sin revisar `tabRoutes.ts`, slices y sagas.

