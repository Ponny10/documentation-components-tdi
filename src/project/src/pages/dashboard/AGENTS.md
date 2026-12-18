# Dashboard Pages Agent

## Objetivo

`pages/dashboard` contiene pantallas generales del dashboard autenticado.

Submodulos actuales:

```text
configuracionImpresiones
ingreso
perfil
perfilUsuario
reportes
showIcons
solicitudes
testPage
usuarioConfiguracion
```

`solicitudes` y `testPage` no tienen implementacion relevante actual.

---

# Responsabilidades

- Gestionar ingreso de donadores.
- Gestionar tabs y accesos desde perfil.
- Configurar impresiones.
- Mostrar reportes.
- Mostrar configuracion de usuario/perfil.
- Proveer menu de perfil.

---

# Store

Usar:

```text
state.dashboard
actions.dashboard
```

Ramas actuales:

```text
configuracionImpresiones
ingreso
perfil
perfilUsuario
tabs
usuarioConfiguracion
reports
```

---

# Navegacion

El dashboard abre vistas mediante:

```ts
actions.dashboard.tabs.addTab(...)
```

`perfil/index.tsx` (`ProfileMenu`) abre:

- `inicio/reportes`
- `seguridad/perfil`
- `configuracion/impresiones`
- `icons`
- logout

Nota: `seguridad/perfil` no esta registrado actualmente en `router/tabRoutes.ts`.

---

# Submodulo ingreso

Consultar:

```text
pages/dashboard/ingreso/AGENTS.md
```

antes de modificar ingreso, formularios, biometricos o flujo a historia clinica.

---

# Formularios

`perfilUsuario` y `usuarioConfiguracion` usan:

- RHF
- Zod
- modales propios
- columnas separadas
- acciones de dashboard

---

# Configuracion de impresiones y reportes

Usan requests locales mediante sagas de dashboard:

```text
store/sagas/dashboard/configuracionImpresiones
store/sagas/dashboard/reportes
```

`requestLocalApi` usa `environment.urlLocal`.

---

# Evitar

✖ Abrir tabs con paths no registrados.

✖ Duplicar estado de tabs fuera de `dashboard.tabs`.

✖ Crear requests directos nuevos si ya existe saga dashboard.

✖ Modificar ingreso sin revisar su AGENTS especifico.

