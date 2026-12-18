# Pages Agent

## Objetivo

La carpeta `pages` contiene los modulos funcionales de la aplicacion.

Cada carpeta representa una funcionalidad o proceso de negocio independiente.

Modulos actuales:

```text
administracion
auth
bancoDeSangre
controlDeCalidad
dashboard
historiaClinica
inventarios
laboratorio
seguridad
```

Las paginas coordinan interaccion entre:

- UI reutilizable (`components`)
- composiciones (`shared`)
- estado global (`store`)
- navegacion (`router/tabRoutes.ts`)
- validaciones (`zod`)
- formularios (`react-hook-form`)
- requests mediante Saga o, en pantallas legacy, `requestApi`

---

## Arquitectura General

Estructura comun:

```text
pages/
└── dominio/
    └── modulo/
        ├── index.tsx
        ├── Form*.tsx
        ├── Modal*.tsx
        ├── *Columns.tsx
        ├── schema*.ts
        └── helpers.ts
```

Cada modulo puede contener:

- vistas principales
- submodulos
- formularios
- modales
- tablas
- schemas
- helpers especificos
- columnas de tabla
- componentes internos del flujo

---

## Responsabilidades

Las paginas son responsables de:

### Coordinacion del flujo

- carga inicial
- lectura de store
- dispatch de acciones
- apertura de modales
- control de pasos
- validaciones
- armado de parametros para tabs
- coordinacion de tablas, filtros y paginacion

### Integracion con Redux

Las paginas pueden:

- consumir selectors
- ejecutar dispatch
- disparar acciones
- leer estado global

Ejemplo:

```ts
const dispatch = useDispatch();
const state = useSelector(...);
```

### Navegacion

La navegacion interna se realiza mediante:

```ts
dispatch(
    actions.dashboard.tabs.addTab({
        label,
        path,
        params,
    }),
);
```

No usar `<Route />` para modulos internos.

---

## Modulos actuales

### administracion

Contiene:

```text
catalogos/
empresa/
```

`catalogos` es el modulo mas grande. Usa `useCatalog`, `LayaoutCatalogo`, `BuscadorConFiltros`, slices por catalogo, sagas por catalogo, factories de request y preferencias de columnas.

### auth

Contiene login, formulario con Zod/RHF, obtencion de empresa de login e inactividad.

### bancoDeSangre

Contiene:

```text
citas
descarteBolsas
egresosExternos
fragmentaciones
ingresosExternos
ordenes
poolDeComponentes
rechazoIngresos
trazabilidadBolsas
```

Estado actual: varias paginas usan estado local y `requestApi` directo. `ordenes` coordina paciente/formulario y dispara acciones de `laboratorio.orden`.

### controlDeCalidad

Contiene:

```text
controles
analisis
```

`controles` reutiliza patrones de catalogo para controles, pruebas y resultados.

`analisis` comparte `QualityAnalysisPage` para `westgard`, `trending` y `shiftAnalysis`.

### dashboard

Contiene:

```text
configuracionImpresiones
ingreso
perfil
perfilUsuario
reportes
showIcons
usuarioConfiguracion
```

`ingreso` tiene home, formulario por pasos, busquedas de predonador/paciente, biometricos, foto/huella y navegacion a historia clinica.

### historiaClinica

Contiene datos de predonador, inspeccion fisica, encuesta dinamica y tabs de encuesta estatica.

Usa `useTabParams` para recibir datos desde ingreso.

### inventarios

Contiene:

```text
existencias
transacciones
```

Estado actual: usa estado local, tablas, `ColumnManager`, modales y `requestApi` directo.

### laboratorio

Contiene:

```text
calendario
ordenesMultiples
```

`calendario` usa `react-big-calendar`.

`ordenesMultiples` usa tabla, filtros, focus navigation, shortcuts y confirmacion autenticada.

### seguridad

Contiene:

```text
bitacora
permisos
```

`bitacora` sigue patron de catalogo con saga.

`permisos` carga perfiles y arbol de permisos por perfil.

---

## Formularios

Las paginas utilizan:

- React Hook Form
- Zod
- `components/Form`
- `components/Form/FormField`

Patron esperado:

```ts
const methods = useForm({
    resolver: zodResolver(schema),
});
```

Los formularios complejos deben dividirse en componentes especializados.

Ejemplo:

```text
dashboard/ingreso/form/
├── FormPaciente.tsx
├── FormPredonador.tsx
├── FormSearchPaciente.tsx
└── FormSearchPredonador.tsx
```

---

## Validaciones

Las validaciones deben definirse mediante Zod.

Ubicacion comun:

```text
schema*.ts
schema*.tsx
```

Ejemplo:

```ts
export const schemaPaciente = z.object({
    nss: z.string().optional(),
});
```

No definir validaciones reutilizables inline dentro del componente principal.

Si la regla se repite entre modulos, moverla a:

```text
utils/validations
```

---

## Campos de Formulario

La captura de datos debe realizarse mediante componentes reutilizables.

Patron esperado:

```tsx
<FormField name="nss" component={Input} label="NSS" />
```

Beneficios:

- integracion con RHF
- error handling homogeneo
- props tipadas
- comportamiento consistente

---

## Tablas

Las configuraciones de columnas deben mantenerse separadas de la vista cuando la tabla sea relevante.

Patrones actuales:

```text
Columns.tsx
*Columns.tsx
Get*Columns
```

Las columnas pueden contener:

- render personalizado
- acciones
- iconografia
- formateo
- `sortValue`
- visibilidad
- ancho

Para catalogos, preferir:

```text
shared/catalogos/LayoutCatalogo.tsx
utils/hooks/catalogos/useCatalogo.ts
```

---

## Modales

Los modales especificos de un modulo deben permanecer dentro del modulo.

Ejemplos:

```text
ModalPaciente.tsx
ModalPredonador.tsx
ModalError.tsx
ModalControl.tsx
ModalResultadoCalidad.tsx
```

Los modales deben reutilizar:

```tsx
<Modal isOpen={isOpen} onClose={onClose}>
    {children}
</Modal>
```

---

## Requests y Sagas

Flujo preferido para codigo nuevo:

```text
Page
↓
Dispatch Action
↓
Saga
↓
Request
↓
Reducer
↓
Store
↓
UI
```

Estado actual verificado:

- `administracion/catalogos`, `auth`, `dashboard/ingreso`, `historiaClinica`, `laboratorio` y `seguridad` usan Saga en gran parte.
- `bancoDeSangre`, `inventarios`, `dashboard/ingreso/home`, `controlDeCalidad/analisis` y algunas integraciones tecnicas hacen `requestApi` directo.

No extender requests directos a modulos nuevos. Si se toca una pantalla legacy, mantener el cambio minimo y documentar la excepcion si aplica.

---

## Submodulos

Cuando una funcionalidad crece, organizar mediante subcarpetas.

Ejemplo:

```text
dashboard/
└── ingreso/
    ├── form/
    └── home/
```

Cada submodulo debe mantener independencia funcional.

---

## Buenas practicas

✔ Dividir funcionalidades grandes.

✔ Mantener schemas separados.

✔ Mantener columnas separadas.

✔ Mantener modales separados.

✔ Mantener formularios fragmentados.

✔ Utilizar componentes reutilizables.

✔ Utilizar React Hook Form.

✔ Utilizar Zod.

✔ Consumir Redux desde la capa de pagina.

✔ Registrar vistas en `router/tabRoutes.ts`.

✔ Usar `useTabParams<T>()` para parametros entre tabs.

---

## Evitar

✖ Logica visual reutilizable dentro de pages.

✖ Duplicar formularios.

✖ Definir schemas complejos dentro de componentes.

✖ Definir columnas grandes dentro de la vista principal.

✖ Componentes nuevos con mas de una responsabilidad.

✖ Acoplar modulos entre si sin pasar por contratos.

✖ Nuevas peticiones API directas dentro de vistas.

✖ Navegacion interna fuera del sistema de tabs.

---

## Regla Arquitectonica

`pages` es la capa de orquestacion del negocio.

`components` es la capa de presentacion reutilizable.

`shared` contiene composiciones por dominio.

Toda funcionalidad nueva debe respetar esta separacion y verificar primero si el modulo actual usa Saga o estado local.
