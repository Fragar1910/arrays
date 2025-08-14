/**
 * Operaciones de conjuntos sobre arrays de números enteros
 */

/**
 * Unión de dos arrays (elementos únicos de ambos arrays)
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @returns {number[]} Array con elementos únicos de ambos arrays
 */
function union(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Filtrar elementos que no sean números enteros
    const validA = arrayA.filter(num => Number.isInteger(num));
    const validB = arrayB.filter(num => Number.isInteger(num));
    
    // Crear un Set para eliminar duplicados automáticamente
    const unionSet = new Set([...validA, ...validB]);
    
    return Array.from(unionSet).sort((a, b) => a - b);
}

/**
 * Unión de dos arrays (manteniendo duplicados)
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @returns {number[]} Array con todos los elementos de ambos arrays
 */
function unionAll(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Filtrar elementos que no sean números enteros
    const validA = arrayA.filter(num => Number.isInteger(num));
    const validB = arrayB.filter(num => Number.isInteger(num));
    
    return [...validA, ...validB];
}

/**
 * Intersección de dos arrays (elementos comunes)
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @returns {number[]} Array con elementos que están en ambos arrays
 */
function intersection(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Filtrar elementos que no sean números enteros
    const validA = arrayA.filter(num => Number.isInteger(num));
    const validB = arrayB.filter(num => Number.isInteger(num));
    
    // Crear un Set del segundo array para búsqueda eficiente
    const setB = new Set(validB);
    
    // Filtrar elementos del primer array que estén en el segundo
    const intersectionArray = validA.filter(num => setB.has(num));
    
    // Eliminar duplicados y ordenar
    return Array.from(new Set(intersectionArray)).sort((a, b) => a - b);
}

/**
 * Diferencia A - B (elementos que están en A pero no en B)
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @returns {number[]} Array con elementos de A que no están en B
 */
function differenceAB(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Filtrar elementos que no sean números enteros
    const validA = arrayA.filter(num => Number.isInteger(num));
    const validB = arrayB.filter(num => Number.isInteger(num));
    
    // Crear un Set del segundo array para búsqueda eficiente
    const setB = new Set(validB);
    
    // Filtrar elementos del primer array que NO estén en el segundo
    const differenceArray = validA.filter(num => !setB.has(num));
    
    // Eliminar duplicados y ordenar
    return Array.from(new Set(differenceArray)).sort((a, b) => a - b);
}

/**
 * Diferencia B - A (elementos que están en B pero no en A)
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @returns {number[]} Array con elementos de B que no están en A
 */
function differenceBA(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Filtrar elementos que no sean números enteros
    const validA = arrayA.filter(num => Number.isInteger(num));
    const validB = arrayB.filter(num => Number.isInteger(num));
    
    // Crear un Set del primer array para búsqueda eficiente
    const setA = new Set(validA);
    
    // Filtrar elementos del segundo array que NO estén en el primero
    const differenceArray = validB.filter(num => !setA.has(num));
    
    // Eliminar duplicados y ordenar
    return Array.from(new Set(differenceArray)).sort((a, b) => a - b);
}

/**
 * Función auxiliar para validar que un array contiene solo números enteros
 * @param {number[]} array - Array a validar
 * @returns {boolean} true si todos los elementos son números enteros
 */
function validateIntegerArray(array) {
    if (!Array.isArray(array)) {
        return false;
    }
    return array.every(num => Number.isInteger(num));
}

module.exports = {
    union,
    unionAll,
    intersection,
    differenceAB,
    differenceBA,
    validateIntegerArray
};
