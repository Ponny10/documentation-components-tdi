# Router Agent

## Objetivo

La carpeta `router` centraliza la navegación interna de la aplicación.

Responsabilidades principales:

- Validar autenticación.
- Renderizar Login o Dashboard.
- Gestionar navegacion mediante Tabs.
- Resolver vistas dinamicamente.
- Mantener registro global de rutas disponibles.
- Renderizar componentes globales de feedback y sesion.

---

# Archivos actuales

```text
router/
├── Navigation.tsx
├── tabRoutes.ts
└── AGENTS.md
```

El archivo real es:

```text
src/router/tabRoutes.ts
```

No usar `TabRoutes.ts` con mayuscula inicial.

---

# Arquitectura de Navegacion

La aplicacion no utiliza un modelo tradicional de rutas internas visibles.

La navegacion real se realiza mediante:

```text
Redux Tabs
+
tabRoutes.ts
+
TabContainer
```

`React Router` solo provee:

```tsx
<BrowserRouter>
```

al dashboard autenticado.

---

# Flujo de Navegacion

## Usuario no autenticado

```text
state.auth.log.isAuthenticated = false
        ↓
      Login
```

## Usuario autenticado

```text
state.auth.log.isAuthenticated = true
        ↓
    BrowserRouter
        ↓
    Dashboard layout
        ↓
     Sidebar
        ↓
       Tabs
        ↓
   TabContainer
```

---

# Navigation

`Navigation` es el punto de entrada principal para navegacion y layout autenticado.

Responsabilidades actuales:

- leer `state.auth.log`
- leer `state.general`
- leer `state.dashboard.tabs`
- mostrar toasts globales
- mostrar loader global
- mostrar modal de logout por inactividad
- mostrar `ModalWarnings`
- renderizar `Sidebar`
- renderizar `Tabs`
- renderizar `TabContainer`
- renderizar datos de usuario/unidad medica/version en pie visual
- renderizar `Login` cuando no hay autenticacion

Ejemplo conceptual:

```tsx
isAuthenticated ? <Dashboard /> : <Login />;
```

---

# tabRoutes.ts

Todas las vistas disponibles deben registrarse en:

```text
src/router/tabRoutes.ts
```

Patron:

```ts
createTabRoute(label, path, component);
```

Ejemplo:

```ts
createTabRoute('Ingresos', 'inicio/ingresos', Ingreso);
```

Las paginas importadas se memoizan con:

```ts
export const Ingreso = memo(IngresoPageBase);
```

---

# Registro de Nuevas Vistas

Cuando se agregue una nueva pagina:

## Paso 1

Importar la vista.

```ts
import NuevaVista from 'pages/...';
```

## Paso 2

Memoizar el componente si aplica.

```ts
export const NuevaVistaPage = memo(NuevaVista);
```

## Paso 3

Registrar en `TabRoutes`.

```ts
'administracion/nuevaVista':
    createTabRoute(
        'Nueva Vista',
        'administracion/nuevaVista',
        NuevaVistaPage
    )
```

---

# Apertura de Tabs

Las vistas internas no se abren mediante:

```tsx
navigate(...)
```

ni mediante:

```tsx
<Route />
```

La apertura se realiza mediante Redux.

Ejemplo:

```ts
dispatch(
    actions.dashboard.tabs.addTab({
        label: 'Historia clinica',
        path: 'inicio/historiaClinica',
        params,
    }),
);
```

---

# Parametros de Navegacion

Los parametros deben enviarse mediante:

```ts
tabs.addTab({
    path,
    params,
});
```

Y recuperarse mediante:

```ts
useTabParams<T>();
```

`useTabParams` busca la tab por `path`; por defecto usa `inicio/agregarIngreso`.

---

# Sidebar

`Sidebar` consume:

```ts
state.auth.log.menus;
state.auth.log.empresaLogin;
state.dashboard.tabs.activeTab;
```

Las opciones disponibles, permisos y modulos visibles dependen de autenticacion.

---

# Tabs

Redux es fuente de verdad de las pestanas.

Informacion controlada:

- tabs abiertas
- tab activa
- child activo
- parametros
- orden de tabs
- cierre individual
- cierre masivo

Evitar estados locales para controlar navegacion global.

---

# Componentes Globales

`Navigation` renderiza elementos globales:

## Toasts

```tsx
<Toast />
```

## Loading

```tsx
<Loading />
```

## Logout por inactividad

```tsx
<Inactivity />
```

## Advertencias globales

```tsx
<ModalWarnings />
```

Estos componentes deben permanecer centralizados.

---

# Rutas actuales relevantes

`tabRoutes.ts` registra rutas para:

- inicio e ingresos
- administracion/empresa
- administracion/catalogos/\*
- banco de sangre
- configuracion/impresiones
- control de calidad
- inventarios
- laboratorio
- seguridad
- historia clinica
- reportes
- icons

Notas detectadas:

- `ProfileMenu` abre `seguridad/perfil`, pero esa ruta no esta registrada actualmente.
- `bancodesangre/citas` y `bancodesangre/agregarCita/:idCita` estan comentadas.
- Hay rutas cortas `controles`, `westgard`, `trending`, `shiftanalysis` ademas de rutas bajo `controldecalidad`.

No eliminar ni renombrar rutas sin revisar menus/back-end y tabs existentes.

---

# Buenas practicas

✔ Registrar todas las vistas en `tabRoutes.ts`.

✔ Utilizar `memo` para paginas registradas.

✔ Abrir vistas mediante `addTab`.

✔ Obtener parametros mediante `useTabParams`.

✔ Mantener `Navigation` como punto central.

✔ Mantener `Sidebar` desacoplado de rutas hardcodeadas fuera de tabs.

✔ Mantener navegacion basada en Redux.

---

# Evitar

✖ Crear rutas internas con `<Route />`.

✖ Utilizar `navigate` para modulos internos.

✖ Abrir paginas fuera de `TabRoutes`.

✖ Duplicar registros de rutas.

✖ Mantener estados locales para navegacion global.

✖ Saltar el sistema de Tabs.

✖ Usar nombres de archivo que no coinciden con el casing real (`tabRoutes.ts`).

---

# Regla Arquitectonica

Toda navegacion interna debe pasar por el sistema de Tabs.

Toda vista navegable debe existir en `src/router/tabRoutes.ts`.

`Navigation` es el punto autorizado para decidir si el usuario visualiza Login o Dashboard.
