# Components Agent

## Objetivo

La carpeta `components` contiene componentes UI reutilizables de la aplicacion.

Estos componentes deben ser genericos, configurables mediante props y reutilizables en multiples paginas o modulos.

La responsabilidad principal es presentacion visual, interaccion de usuario reutilizable e infraestructura visual compartida.

---

## Componentes actuales

```text
Button
CheckBox
ColumnManager
DatePicker
Divider
DropdownMenu
Footer
Form
Icon
Image
Input
Loading
Modal
Navbar
Pagination
RadioButton
Section
Select
Steps
Svg
Switch
Table
Text
TextArea
TextWithColumn
Timer
TreeView
Video
```

---

## Responsabilidades

- Renderizar elementos visuales reutilizables.
- Recibir configuracion mediante props.
- Mantener componentes desacoplados de reglas de negocio nuevas.
- Permitir personalizacion mediante parametros.
- Facilitar reutilizacion entre paginas y modulos.
- Encapsular patrones visuales comunes: formularios, tablas, modales, tabs, sidebar, toasts, paginacion y columnas.

---

## Patrones actuales importantes

### Formularios

`Form` y `FormField` son la base de formularios.

`FormField` usa:

```text
react-hook-form / Controller
```

Patron esperado:

```tsx
<FormField name="nombre" component={Input} />
```

Tambien se usa con:

```text
Input
SelectConBusqueda
Checkbox
TextArea
DatePicker
CalendarFormField
```

### Tablas

`Table` soporta:

- columnas genericas
- `render(row)`
- `accessor`
- `sortValue`
- ordenamiento local
- `visible`
- ancho por columna
- orden custom para drag/drop

`ColumnManager` coordina preferencias de columnas con Redux.

### Navegacion visual

`Tab`, `tabContainer`, `Sidebar` y `Navbar` forman parte de la navegacion visual.

Estos componentes pueden consumir:

- `state.dashboard.tabs`
- `state.auth.log`
- `actions.dashboard.tabs`

### Feedback global

`Toast` consume dispatch para cerrar mensajes.

`Loading` es visual y se controla desde `Navigation`.

### Captura e integraciones tecnicas

Existen componentes con infraestructura tecnica:

```text
fingerprint/
imageCapture/
```

`fingerprint` integra SDK externo, usa Redux y puede llamar `requestApi`.

`imageCapture` usa `navigator.mediaDevices`, `canvas`, servicios y controller propios.

No crear nuevas integraciones de API dentro de `components` si pueden vivir en `utils`, `store/sagas` o el modulo correspondiente.

---

## Principios de diseno

### Componentes dinamicos

Los componentes deben adaptarse a diferentes escenarios mediante props.

Ejemplo:

- `Text` renderiza variantes mediante `type`.
- `Button` permite iconos, variantes y clases.
- `Select` tiene variantes con busqueda.
- `Table` recibe columnas y datos.

### Configuracion sobre duplicacion

Antes de crear un nuevo componente:

1. Verificar si un componente existente puede extenderse.
2. Agregar props solo si la funcionalidad sera reutilizable.
3. Evitar duplicar componentes con diferencias minimas de estilo.

### Separacion UI / Logica

Los componentes nuevos deben enfocarse en presentacion.

Evitar:

- llamadas directas a APIs
- reglas de negocio complejas
- transformaciones extensas de datos
- dependencias fuertes con una pagina

Excepciones actuales:

- `fingerprint` por integracion biometrica.
- `imageCapture` por acceso a camara.
- `Sidebar`, `Tab`, `Toast`, `ColumnManager` por infraestructura global.

---

## Dependencias permitidas

Puede consumir:

- models
- utils
- assets
- hooks reutilizables
- store, solo para componentes globales o infraestructura compartida existente

Evitar dependencias directas con:

- pages
- sagas
- requests de dominio
- endpoints especificos

---

## Convenciones

### Props tipadas

Props reutilizables deben vivir en:

```text
models/components/
```

Estado actual:

- Muchos componentes ya usan `models/components`.
- Existen props locales en componentes simples o heredados (`DropdownMenu`, `TreeView`, `TextArea`, `Timer`, `fingerprint`, etc.).

Para codigo nuevo, mover a `models/components` cuando el contrato sea reutilizable.

### Estilos

Utilizar TailwindCSS como mecanismo principal.

Permitir personalizacion mediante:

```ts
className?: string;
```

### Composicion

Priorizar composicion sobre herencia.

---

## Buenas practicas

✔ Componentes reutilizables.

✔ Props claramente tipadas.

✔ Bajo acoplamiento.

✔ Personalizacion mediante parámetros.

✔ Compatibilidad con Tailwind.

✔ Responsabilidad unica cuando sea posible.

✔ Mantener integraciones tecnicas aisladas en su carpeta.

---

## Evitar

✖ Logica de negocio nueva.

✖ Consumo directo de APIs en componentes nuevos.

✖ Acceso directo al store salvo infraestructura compartida.

✖ Dependencias entre componentes que generen ciclos.

✖ Componentes nuevos disenados exclusivamente para una sola pagina.

✖ Duplicar `FormField`, `Table`, `Modal`, `Pagination` o `Select`.

---

## Regla Arquitectonica

`components` proporciona bloques reutilizables.

Si una pieza conoce reglas del dominio, debe vivir en `pages` o `shared`.

Si una pieza integra hardware/navegador, mantenerla aislada como `fingerprint` o `imageCapture` y documentar sus contratos en `models/components`.
