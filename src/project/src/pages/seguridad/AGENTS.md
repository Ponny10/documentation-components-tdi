# Seguridad Pages Agent

## Objetivo

`pages/seguridad` contiene administracion de seguridad, bitacora y permisos.

Estructura actual:

```text
seguridad/
├── bitacora/
└── permisos/
```

---

# Responsabilidades

- Consultar bitacora.
- Ver detalle de bitacora.
- Administrar permisos por perfil.
- Mostrar arbol de menus/permisos.
- Guardar cambios de permisos.

---

# Store y Sagas

Usar:

```text
state.seguridad
actions.seguridad
```

Ramas:

```text
bitacora
permisos
```

Sagas:

```text
store/sagas/seguridad/bitacora
store/sagas/seguridad/permisos
```

Requests:

```text
bitacoraRequest.ts
permisosRequest.ts
```

---

# bitacora

Usa patron parecido a catalogos:

- busqueda
- paginacion
- preferencias de columnas
- modal de detalle
- actions y saga propias

Mantener columnas en:

```text
BitacoraColumns.tsx
```

---

# permisos

Contiene:

```text
index.tsx
PermisosPage.tsx
MenuTree.tsx
MenuNode.tsx
helpers.ts
```

Flujo:

```text
getPerfiles
↓
seleccionar perfil
↓
getPermisos(idPerfil)
↓
MenuTree
↓
menuCambios
↓
savePermisos
```

`MenuTree` renderiza permisos cuando `menus.data.permissions.length > 0`.

---

# Rutas

Rutas actuales:

```text
seguridad/bitacora
seguridad/usuarioauth
seguridad/usuarioconfig
seguridad/permisosperfil
```

Nota: `ProfileMenu` abre `seguridad/perfil`, pero esa ruta no esta registrada actualmente.

---

# Evitar

✖ Manipular permisos sin pasar por actions de `seguridad.permisos`.

✖ Duplicar estado de menuCambios en componentes hermanos.

✖ Crear requests directos desde pages.

✖ Cambiar keys del arbol sin revisar helpers y reducer.

