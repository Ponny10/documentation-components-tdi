# Laboratorio Pages Agent

## Objetivo

`pages/laboratorio` contiene flujos de laboratorio.

Estructura actual:

```text
laboratorio/
├── index.ts
├── calendario/
└── ordenesMultiples/
```

Ademas, `store/laboratorio/orden` da soporte a `pages/bancoDeSangre/ordenes`.

---

# Responsabilidades

- Gestionar calendario de laboratorio.
- Gestionar dias no laborales.
- Gestionar limites de donadores.
- Gestionar ordenes multiples.
- Confirmar/cancelar/asistir/validar ordenes.
- Manejar navegacion por teclado en ordenes multiples.

---

# Store y Sagas

Usar:

```text
state.laboratorio
actions.laboratorio
```

Ramas:

```text
calendario
orden
ordenesMultiples
```

Sagas:

```text
store/sagas/laboratorio/calendario
store/sagas/laboratorio/orden
store/sagas/laboratorio/ordenesMultiples
```

---

# calendario

Usa:

- `react-big-calendar`
- `momentLocalizer`
- `FormDiaNoLaboral`
- `schemaDiaNoLaboral`
- modales de calendario
- leyendas
- limite de donadores

Requests via saga:

```text
calendarioRequest.ts
calendarioSaga.ts
```

---

# ordenesMultiples

Usa:

- filtros
- tabla propia
- columnas separadas
- simbologia
- `useFocusNavigation`
- `useShortcut`
- `useColumnManager`
- modal de autenticacion para confirmar accion

Requests via saga:

```text
ordenesMultiplesRequest.ts
ordenesMultiplesSaga.ts
ordenesMultiplesMapper.ts
```

---

# orden

Aunque la page esta en `bancoDeSangre/ordenes`, el estado y saga estan en `laboratorio.orden`.

No mover sin revisar:

- `pages/bancoDeSangre/ordenes`
- `store/slices/laboratorio/ordenes.ts`
- `store/sagas/laboratorio/orden`
- `router/tabRoutes.ts`

---

# Evitar

✖ Llamar API directo desde paginas nuevas.

✖ Duplicar logica de calendario fuera de saga.

✖ Romper focus navigation en ordenes multiples.

✖ Confundir `orden` con `ordenesMultiples`; tienen flujos distintos.

