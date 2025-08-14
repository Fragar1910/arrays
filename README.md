# Operaciones de Conjuntos sobre Arrays

Este proyecto implementa operaciones de conjuntos sobre arrays de números enteros en JavaScript, incluyendo unión, intersección y diferencias.

## 🚀 Características

- **Unión**: Combina elementos únicos de dos arrays
- **Unión All**: Combina todos los elementos de dos arrays (manteniendo duplicados)
- **Intersección**: Encuentra elementos comunes entre dos arrays
- **Diferencia A - B**: Elementos que están en A pero no en B
- **Diferencia B - A**: Elementos que están en B pero no en A
- **Validación**: Filtra automáticamente elementos no enteros
- **Manejo de duplicados**: Elimina duplicados en operaciones de conjuntos
- **Tests completos**: Cobertura de casos edge y especiales

## 📁 Estructura del Proyecto

```
arrays/
├── src/
│   ├── arrayOperations.js    # Funciones principales de operaciones
│   └── main.js              # Programa principal de demostración
├── tests/
│   └── arrayOperations.test.js  # Tests unitarios
├── package.json              # Configuración del proyecto
└── README.md                 # Este archivo
```

## 🛠️ Instalación

1. Clona o descarga el proyecto
2. Instala las dependencias:
```bash
npm install
```

## 🧪 Ejecutar Tests

Para ejecutar todos los tests:
```bash
npm test
```

## 🎯 Ejecutar el Programa

Para ejecutar el programa principal:
```bash
npm start
```

O directamente con Node:
```bash
node src/main.js
```

## 📚 Uso de las Funciones

### Importar las funciones

```javascript
const {
    union,
    unionAll,
    intersection,
    differenceAB,
    differenceBA,
    validateIntegerArray
} = require('./src/arrayOperations');
```

### Ejemplos de uso

```javascript
const arrayA = [1, 2, 3, 4, 5];
const arrayB = [4, 5, 6, 7, 8];

// Unión (elementos únicos)
const unionResult = union(arrayA, arrayB);
// Resultado: [1, 2, 3, 4, 5, 6, 7, 8]

// Unión All (manteniendo duplicados)
const unionAllResult = unionAll(arrayA, arrayB);
// Resultado: [1, 2, 3, 4, 5, 4, 5, 6, 7, 8]

// Intersección
const intersectionResult = intersection(arrayA, arrayB);
// Resultado: [4, 5]

// Diferencia A - B
const differenceABResult = differenceAB(arrayA, arrayB);
// Resultado: [1, 2, 3]

// Diferencia B - A
const differenceBAResult = differenceBA(arrayA, arrayB);
// Resultado: [6, 7, 8]
```

## 🔍 Funciones Disponibles

### `union(arrayA, arrayB)`
Combina elementos únicos de ambos arrays, eliminando duplicados.

### `unionAll(arrayA, arrayB)`
Combina todos los elementos de ambos arrays, manteniendo duplicados.

### `intersection(arrayA, arrayB)`
Encuentra elementos que están presentes en ambos arrays.

### `differenceAB(arrayA, arrayB)`
Encuentra elementos que están en A pero no en B.

### `differenceBA(arrayA, arrayB)`
Encuentra elementos que están en B pero no en A.

### `validateIntegerArray(array)`
Valida si un array contiene solo números enteros.

## ✨ Características Especiales

- **Filtrado automático**: Las funciones filtran automáticamente elementos no enteros
- **Manejo de duplicados**: Las operaciones de conjuntos eliminan duplicados automáticamente
- **Ordenamiento**: Los resultados se ordenan de menor a mayor
- **Validación de entrada**: Verifica que los parámetros sean arrays válidos
- **Manejo de errores**: Lanza errores descriptivos para entradas inválidas

## 🧪 Casos de Prueba

Los tests cubren:
- Arrays normales con y sin duplicados
- Arrays vacíos
- Arrays con elementos negativos
- Arrays con elementos no enteros (filtrados automáticamente)
- Casos edge y especiales
- Validación de parámetros

## 📝 Ejemplo de Salida

```
🚀 OPERACIONES DE CONJUNTOS SOBRE ARRAYS
============================================================

============================================================
INFORMACIÓN DE LOS ARRAYS
============================================================
Array A: [1, 2, 3, 4, 5, 2, 3]
- Longitud: 7
- Es válido (solo enteros): true

Array B: [4, 5, 6, 7, 8, 4]
- Longitud: 6
- Es válido (solo enteros): true

============================================================
RESULTADOS DE LAS OPERACIONES
============================================================

UNIÓN (elementos únicos):
Array A: [1, 2, 3, 4, 5, 2, 3]
Array B: [4, 5, 6, 7, 8, 4]
Resultado: [1, 2, 3, 4, 5, 6, 7, 8]

UNIÓN ALL (con duplicados):
Array A: [1, 2, 3, 4, 5, 2, 3]
Array B: [4, 5, 6, 7, 8, 4]
Resultado: [1, 2, 3, 4, 5, 2, 3, 4, 5, 6, 7, 8, 4]

INTERSECCIÓN (elementos comunes):
Array A: [1, 2, 3, 4, 5, 2, 3]
Array B: [4, 5, 6, 7, 8, 4]
Resultado: [4, 5]

DIFERENCIA A - B (A sin B):
Array A: [1, 2, 3, 4, 5, 2, 3]
Array B: [4, 5, 6, 7, 8, 4]
Resultado: [1, 2, 3]

DIFERENCIA B - A (B sin A):
Array A: [1, 2, 3, 4, 5, 2, 3]
Array B: [4, 5, 6, 7, 8, 4]
Resultado: [6, 7, 8]
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, asegúrate de:
1. Ejecutar los tests antes de hacer cambios
2. Mantener la cobertura de tests
3. Seguir el estilo de código existente

## 📄 Licencia

MIT License - ver archivo LICENSE para más detalles.
