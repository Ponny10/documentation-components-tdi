# Mocks Agent

## Objetivo

La carpeta `mocks` contiene datos ficticios y estructuras temporales utilizadas para:

- maquetación de interfaces
- prototipos
- desarrollo de componentes
- validacion visual de flujos
- pruebas de diseño
- metadata temporal heredada

Los datos almacenados aqui no deben convertirse en fuente productiva nueva.

---

# Estructura actual

```text
mocks/
├── historiaClinica/
│   ├── encuestaEstatica.ts
│   └── predonador.ts
├── ingresos/
│   └── index.ts
└── ordenesMultiples/
    └── index.ts
```

---

# Responsabilidades

Mocks puede contener:

✔ respuestas simuladas.

✔ estructuras de prueba.

✔ ejemplos de datos.

✔ escenarios temporales para desarrollo.

✔ datos para bocetos funcionales.

✔ metadata temporal si ya existe y el modulo la consume.

---

# Uso actual verificado

## historiaClinica/encuestaEstatica.ts

Exporta:

```text
MEDICIONES_COLUMNS
EXPLORACIONES_COLUMNS
MEDICIONES
EXPLORACIONES_FISICAS
ANTECEDENTES_GINECO_OBSTRETICO
_MedicionesMock
```

Estado actual:

- `MEDICIONES_COLUMNS` se usa en `pages/historiaClinica/encuestaEstatica/mediciones`.
- `EXPLORACIONES_COLUMNS` se usa en `pages/historiaClinica/encuestaEstatica/exploracionFisica`.
- `_MedicionesMock` se usa como tipo auxiliar en componentes de historia clinica.
- `MEDICIONES`, `EXPLORACIONES_FISICAS` y `ANTECEDENTES_GINECO_OBSTRETICO` parecen datos de prototipo.

Este uso es una excepcion heredada. No agregar nuevas dependencias runtime a `mocks`.

## historiaClinica/predonador.ts

Contiene `PREDONADOR`, dato ficticio de predonador.

## ingresos

Datos de prototipo para ingresos.

## ordenesMultiples

Datos de prototipo para ordenes multiples.

---

# Casos de Uso

## Desarrollo de Componentes

Permite construir componentes antes de contar con servicios reales.

Ejemplo:

```ts
const mockPaciente = {
    nombre: 'Juan',
    apPaterno: 'Perez',
};
```

---

## Maquetacion

Permite validar:

- tablas
- formularios
- modales
- dashboards
- reportes

sin depender del backend.

---

## Diseno de Flujos

Permite simular:

- estados vacios
- estados con informacion
- errores
- multiples registros

---

# Restricciones

Los mocks no deben:

✖ reemplazar llamadas reales a la API.

✖ formar parte de logica de negocio nueva.

✖ utilizarse como fuente productiva.

✖ almacenarse en Redux como fuente permanente.

✖ mezclarse con contratos reales de backend sin tipado.

✖ expandir el uso runtime existente en historia clinica.

---

# Relacion con Models

Siempre que sea posible, los mocks deben respetar contratos definidos en:

```text
models/
```

Ejemplo:

```ts
const mockResponse: _ResponseApi<_Paciente> = {
    ...
};
```

Esto permite detectar errores de tipado desde etapas tempranas.

---

# Buenas practicas

✔ Mantener datos realistas.

✔ Mantener tipado estricto.

✔ Organizar por modulo.

✔ Eliminar mocks obsoletos cuando dejen de usarse.

✔ Utilizar nombres descriptivos.

✔ Separar metadata temporal de datos ficticios.

---

# Evitar

✖ Datos hardcodeados nuevos dentro de componentes.

✖ Datos mock dentro de sagas productivas.

✖ Dependencias permanentes nuevas de mocks.

✖ Duplicacion de estructuras.

✖ Usar mocks para evitar crear models correctos.

---

# Regla Arquitectonica

La carpeta `mocks` existe principalmente para apoyar desarrollo y maquetacion.

El uso runtime actual en `historiaClinica/encuestaEstatica.ts` debe tratarse como excepcion heredada.

Ningun flujo productivo nuevo debe depender de informacion almacenada en esta carpeta.
