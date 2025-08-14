const {
    union,
    unionAll,
    intersection,
    differenceAB,
    differenceBA,
    validateIntegerArray
} = require('./arrayOperations');

/**
 * Función para mostrar un array de forma legible
 * @param {number[]} array - Array a mostrar
 * @returns {string} String formateado del array
 */
function formatArray(array) {
    if (array.length === 0) return '[]';
    return `[${array.join(', ')}]`;
}

/**
 * Función para mostrar los resultados de las operaciones
 * @param {string} operation - Nombre de la operación
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @param {number[]} result - Resultado de la operación
 */
function showResult(operation, arrayA, arrayB, result) {
    console.log(`\n${operation}:`);
    console.log(`Array A: ${formatArray(arrayA)}`);
    console.log(`Array B: ${formatArray(arrayB)}`);
    console.log(`Resultado: ${formatArray(result)}`);
}

/**
 * Función para mostrar información sobre los arrays
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 */
function showArrayInfo(arrayA, arrayB) {
    console.log('\n' + '='.repeat(60));
    console.log('INFORMACIÓN DE LOS ARRAYS');
    console.log('='.repeat(60));
    
    console.log(`Array A: ${formatArray(arrayA)}`);
    console.log(`- Longitud: ${arrayA.length}`);
    console.log(`- Es válido (solo enteros): ${validateIntegerArray(arrayA)}`);
    
    console.log(`\nArray B: ${formatArray(arrayB)}`);
    console.log(`- Longitud: ${arrayB.length}`);
    console.log(`- Es válido (solo enteros): ${validateIntegerArray(arrayB)}`);
}

/**
 * Función principal que ejecuta todas las operaciones
 */
function main() {
    console.log('🚀 OPERACIONES DE CONJUNTOS SOBRE ARRAYS');
    console.log('='.repeat(60));
    
    // Definir arrays de ejemplo
    const arrayA = [1, 2, 3, 4, 5, 2, 3]; // Con duplicados
    const arrayB = [4, 5, 6, 7, 8, 4];     // Con duplicados
    
    // Mostrar información de los arrays
    showArrayInfo(arrayA, arrayB);
    
    // Ejecutar todas las operaciones
    console.log('\n' + '='.repeat(60));
    console.log('RESULTADOS DE LAS OPERACIONES');
    console.log('='.repeat(60));
    
    try {
        // Unión (elementos únicos)
        const unionResult = union(arrayA, arrayB);
        showResult('UNIÓN (elementos únicos)', arrayA, arrayB, unionResult);
        
        // Unión All (manteniendo duplicados)
        const unionAllResult = unionAll(arrayA, arrayB);
        showResult('UNIÓN ALL (con duplicados)', arrayA, arrayB, unionAllResult);
        
        // Intersección
        const intersectionResult = intersection(arrayA, arrayB);
        showResult('INTERSECCIÓN (elementos comunes)', arrayA, arrayB, intersectionResult);
        
        // Diferencia A - B
        const differenceABResult = differenceAB(arrayA, arrayB);
        showResult('DIFERENCIA A - B (A sin B)', arrayA, arrayB, differenceABResult);
        
        // Diferencia B - A
        const differenceBAResult = differenceBA(arrayA, arrayB);
        showResult('DIFERENCIA B - A (B sin A)', arrayA, arrayB, differenceBAResult);
        
    } catch (error) {
        console.error('❌ Error durante la ejecución:', error.message);
    }
    
    // Ejemplos adicionales con casos especiales
    console.log('\n' + '='.repeat(60));
    console.log('CASOS ESPECIALES');
    console.log('='.repeat(60));
    
    // Arrays vacíos
    console.log('\n📝 Arrays vacíos:');
    showResult('UNIÓN', [], [], union([], []));
    
    // Arrays con elementos negativos
    const negativeArrayA = [-3, -2, -1, 0, 1];
    const negativeArrayB = [-1, 0, 1, 2, 3];
    console.log('\n📝 Arrays con elementos negativos:');
    showResult('UNIÓN', negativeArrayA, negativeArrayB, union(negativeArrayA, negativeArrayB));
    showResult('INTERSECCIÓN', negativeArrayA, negativeArrayB, intersection(negativeArrayA, negativeArrayB));
    
    // Arrays con elementos no enteros (deberían ser filtrados)
    const mixedArrayA = [1, 2, 3.5, 'a', 4, null];
    const mixedArrayB = [3, 4, 5, undefined, 6, 'b'];
    console.log('\n📝 Arrays con elementos mixtos (filtrados automáticamente):');
    showResult('UNIÓN', mixedArrayA, mixedArrayB, union(mixedArrayA, mixedArrayB));
    
    // Arrays con muchos duplicados
    const duplicateArrayA = [1, 1, 1, 2, 2, 3, 3, 3];
    const duplicateArrayB = [2, 2, 3, 3, 4, 4, 4, 4];
    console.log('\n📝 Arrays con muchos duplicados:');
    showResult('UNIÓN', duplicateArrayA, duplicateArrayB, union(duplicateArrayA, duplicateArrayB));
    showResult('INTERSECCIÓN', duplicateArrayA, duplicateArrayB, intersection(duplicateArrayA, duplicateArrayB));
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ PROGRAMA EJECUTADO EXITOSAMENTE');
    console.log('='.repeat(60));
}

// Ejecutar el programa principal
if (require.main === module) {
    main();
}

module.exports = { main, showResult, formatArray };
