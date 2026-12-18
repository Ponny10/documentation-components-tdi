# Inventarios Pages Agent

## Objetivo

`pages/inventarios` contiene operaciones de inventario.

Submodulos actuales:

```text
existencias
transacciones
```

---

# Responsabilidades

- Consultar existencias.
- Registrar/consultar transacciones.
- Filtrar por catalogos.
- Mostrar tablas paginadas.
- Administrar preferencias de columnas.
- Usar modales para operaciones.

---

# Estado actual de arquitectura

No existe rama propia:

```text
state.inventarios
actions.inventarios
```

Las paginas actuales usan:

- `useState`
- `useEffect`
- `requestApi` directo
- `Table`
- `Pagination`
- `ColumnManager`
- `Modal`
- `useColumnManager`

---

# Models

Contratos actuales:

```text
models/inventarios/existencias.ts
models/inventarios/transacciones.ts
```

Mantener nuevos contratos del dominio en `models/inventarios`.

---

# Rutas

Rutas actuales:

```text
inventarios/articulosinsumos
inventarios/almacenes
inventarios/tiposmovimientos
inventarios/transacciones
inventarios/existencias
```

Algunas rutas de inventarios reutilizan paginas de `administracion/catalogos`.

---

# Requests

Estado actual: `existencias` y `transacciones` llaman `requestApi` directo desde page.

Si se crea un flujo mayor o compartido, preferir agregar store/saga del dominio.

Para mantenimiento puntual, seguir patron local existente con diff minimo.

---

# Evitar

✖ Crear estado global si la informacion sigue siendo local de la pantalla.

✖ Duplicar modelos de catalogos administrativos.

✖ Cambiar rutas reutilizadas sin revisar `router/tabRoutes.ts`.

✖ Agregar mocks como fuente de inventario.

