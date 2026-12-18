# Auth Pages Agent

## Objetivo

`pages/auth` contiene autenticacion, login e inactividad.

Estructura actual:

```text
auth/
├── FormLogin.tsx
├── index.tsx
├── schemaAuth.ts
└── inactivity/
```

---

# Responsabilidades

- Mostrar pantalla de login.
- Cargar datos de empresa de login.
- Validar usuario y contrasena.
- Disparar `signIn`.
- Mostrar modal de inactividad cuando `Navigation` lo renderiza.

---

# Store y Saga

Usar:

```text
actions.auth.log
state.auth.log
```

Slice:

```text
store/slices/auth/logSlice.ts
```

Saga:

```text
store/sagas/auth/logSagas.ts
```

Request:

```text
store/sagas/auth/logRequest.ts
```

---

# Flujo

```text
Auth page
↓
getEmpresaLogin
↓
FormLogin
↓
signIn
↓
auth saga
↓
setLogin
↓
Navigation muestra Dashboard
```

`signOut` llama request, resetea sesion y cierra tabs.

---

# Formularios

`FormLogin` usa:

- `useForm`
- `zodResolver`
- `loginSchema`
- `Form`
- `FormField`
- `Input`

Mantener `schemaAuth.ts` junto al modulo.

---

# Evitar

✖ Llamar API directo desde `FormLogin`.

✖ Guardar tokens fuera de `auth.log`.

✖ Navegar manualmente despues de login; `Navigation` depende de `isAuthenticated`.

✖ Duplicar estado de autenticacion en pages.

