/**
 * Ejemplos adicionales de uso de las operaciones de arrays
 */

const {
    union,
    unionAll,
    intersection,
    differenceAB,
    differenceBA,
    validateIntegerArray
} = require('./src/arrayOperations');

console.log('🔍 EJEMPLOS ADICIONALES DE OPERACIONES DE ARRAYS');
console.log('='.repeat(60));

// Ejemplo 1: Arrays con elementos negativos y cero
console.log('\n📊 Ejemplo 1: Arrays con elementos negativos y cero');
const arrayA1 = [-5, -3, -1, 0, 1, 3, 5];
const arrayB1 = [-4, -2, 0, 2, 4, 6];

console.log(`Array A: [${arrayA1.join(', ')}]`);
console.log(`Array B: [${arrayB1.join(', ')}]`);
console.log(`Unión: [${union(arrayA1, arrayB1).join(', ')}]`);
console.log(`Intersección: [${intersection(arrayA1, arrayB1).join(', ')}]`);
console.log(`A - B: [${differenceAB(arrayA1, arrayB1).join(', ')}]`);
console.log(`B - A: [${differenceBA(arrayA1, arrayB1).join(', ')}]`);

// Ejemplo 2: Arrays con muchos duplicados
console.log('\n📊 Ejemplo 2: Arrays con muchos duplicados');
const arrayA2 = [1, 1, 2, 2, 2, 3, 3, 3, 3];
const arrayB2 = [2, 2, 2, 3, 3, 4, 4, 4, 4, 4];

console.log(`Array A: [${arrayA2.join(', ')}]`);
console.log(`Array B: [${arrayB2.join(', ')}]`);
console.log(`Unión: [${union(arrayA2, arrayB2).join(', ')}]`);
console.log(`Intersección: [${intersection(arrayA2, arrayB2).join(', ')}]`);
console.log(`A - B: [${differenceAB(arrayA2, arrayB2).join(', ')}]`);
console.log(`B - A: [${differenceBA(arrayA2, arrayB2).join(', ')}]`);

// Ejemplo 3: Arrays con elementos no enteros (filtrados automáticamente)
console.log('\n📊 Ejemplo 3: Arrays con elementos mixtos (filtrados automáticamente)');
const arrayA3 = [1, 2, 3.14, 'hello', 4, null, undefined, 5];
const arrayB3 = [3, 4, 5, 6.28, 'world', 7, NaN, 8];

console.log(`Array A original: [${arrayA3.join(', ')}]`);
console.log(`Array B original: [${arrayB3.join(', ')}]`);
console.log(`Unión (filtrada): [${union(arrayA3, arrayB3).join(', ')}]`);
console.log(`Intersección (filtrada): [${intersection(arrayA3, arrayB3).join(', ')}]`);
console.log(`A - B (filtrada): [${differenceAB(arrayA3, arrayB3).join(', ')}]`);
console.log(`B - A (filtrada): [${differenceBA(arrayA3, arrayB3).join(', ')}]`);

// Ejemplo 4: Arrays con un solo elemento
console.log('\n📊 Ejemplo 4: Arrays con un solo elemento');
const arrayA4 = [42];
const arrayB4 = [42];

console.log(`Array A: [${arrayA4.join(', ')}]`);
console.log(`Array B: [${arrayB4.join(', ')}]`);
console.log(`Unión: [${union(arrayA4, arrayB4).join(', ')}]`);
console.log(`Intersección: [${intersection(arrayA4, arrayB4).join(', ')}]`);
console.log(`A - B: [${differenceAB(arrayA4, arrayB4).join(', ')}]`);
console.log(`B - A: [${differenceBA(arrayA4, arrayB4).join(', ')}]`);

// Ejemplo 5: Arrays donde uno está contenido en el otro
console.log('\n📊 Ejemplo 5: Arrays donde uno está contenido en el otro');
const arrayA5 = [1, 2, 3, 4, 5];
const arrayB5 = [2, 3, 4];

console.log(`Array A: [${arrayA5.join(', ')}]`);
console.log(`Array B: [${arrayB5.join(', ')}]`);
console.log(`Unión: [${union(arrayA5, arrayB5).join(', ')}]`);
console.log(`Intersección: [${intersection(arrayA5, arrayB5).join(', ')}]`);
console.log(`A - B: [${differenceAB(arrayA5, arrayB5).join(', ')}]`);
console.log(`B - A: [${differenceBA(arrayA5, arrayB5).join(', ')}]`);

// Ejemplo 6: Arrays sin elementos comunes
console.log('\n📊 Ejemplo 6: Arrays sin elementos comunes');
const arrayA6 = [1, 3, 5, 7, 9];
const arrayB6 = [2, 4, 6, 8, 10];

console.log(`Array A: [${arrayA6.join(', ')}]`);
console.log(`Array B: [${arrayB6.join(', ')}]`);
console.log(`Unión: [${union(arrayA6, arrayB6).join(', ')}]`);
console.log(`Intersección: [${intersection(arrayA6, arrayB6).join(', ')}]`);
console.log(`A - B: [${differenceAB(arrayA6, arrayB6).join(', ')}]`);
console.log(`B - A: [${differenceBA(arrayA6, arrayB6).join(', ')}]`);

// Ejemplo 7: Validación de arrays
console.log('\n📊 Ejemplo 7: Validación de arrays');
const testArrays = [
    [1, 2, 3],
    [1, 2.5, 3],
    [1, 'a', 3],
    [1, null, 3],
    [1, undefined, 3],
    [],
    'not an array',
    123,
    null
];

console.log('Resultados de validación:');
testArrays.forEach((arr, index) => {
    const isValid = validateIntegerArray(arr);
    const arrayStr = Array.isArray(arr) ? `[${arr.join(', ')}]` : String(arr);
    console.log(`  ${arrayStr} -> ${isValid ? '✅ Válido' : '❌ Inválido'}`);
});

console.log('\n' + '='.repeat(60));
console.log('✅ EJEMPLOS COMPLETADOS EXITOSAMENTE');
console.log('='.repeat(60));
