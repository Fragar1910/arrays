const {
    union,
    unionAll,
    intersection,
    differenceAB,
    differenceBA,
    validateIntegerArray
} = require('../src/arrayOperations');

describe('Array Operations Tests', () => {
    
    describe('union', () => {
        test('debería unir dos arrays y eliminar duplicados', () => {
            const arrayA = [1, 2, 3, 4];
            const arrayB = [3, 4, 5, 6];
            const result = union(arrayA, arrayB);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('debería manejar arrays con duplicados internos', () => {
            const arrayA = [1, 2, 2, 3];
            const arrayB = [2, 3, 4, 4];
            const result = union(arrayA, arrayB);
            expect(result).toEqual([1, 2, 3, 4]);
        });

        test('debería filtrar elementos no enteros', () => {
            const arrayA = [1, 2, 3.5, 'a', 4];
            const arrayB = [3, 4, 5, null, 6];
            const result = union(arrayA, arrayB);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('debería lanzar error si los parámetros no son arrays', () => {
            expect(() => union('not an array', [1, 2, 3])).toThrow('Los parámetros deben ser arrays');
            expect(() => union([1, 2, 3], 'not an array')).toThrow('Los parámetros deben ser arrays');
        });
    });

    describe('unionAll', () => {
        test('debería unir dos arrays manteniendo duplicados', () => {
            const arrayA = [1, 2, 3];
            const arrayB = [3, 4, 5];
            const result = unionAll(arrayA, arrayB);
            expect(result).toEqual([1, 2, 3, 3, 4, 5]);
        });

        test('debería filtrar elementos no enteros', () => {
            const arrayA = [1, 2, 3.5, 'a'];
            const arrayB = [3, 4, null, 5];
            const result = unionAll(arrayA, arrayB);
            expect(result).toEqual([1, 2, 3, 4, 5]);
        });

        test('debería lanzar error si los parámetros no son arrays', () => {
            expect(() => unionAll('not an array', [1, 2, 3])).toThrow('Los parámetros deben ser arrays');
        });
    });

    describe('intersection', () => {
        test('debería encontrar elementos comunes entre dos arrays', () => {
            const arrayA = [1, 2, 3, 4];
            const arrayB = [3, 4, 5, 6];
            const result = intersection(arrayA, arrayB);
            expect(result).toEqual([3, 4]);
        });

        test('debería manejar arrays sin elementos comunes', () => {
            const arrayA = [1, 2, 3];
            const arrayB = [4, 5, 6];
            const result = intersection(arrayA, arrayB);
            expect(result).toEqual([]);
        });

        test('debería filtrar elementos no enteros', () => {
            const arrayA = [1, 2, 3.5, 'a', 4];
            const arrayB = [3, 4, 5, null, 6];
            const result = intersection(arrayA, arrayB);
            expect(result).toEqual([4]);
        });

        test('debería lanzar error si los parámetros no son arrays', () => {
            expect(() => intersection('not an array', [1, 2, 3])).toThrow('Los parámetros deben ser arrays');
        });
    });

    describe('differenceAB', () => {
        test('debería encontrar elementos de A que no están en B', () => {
            const arrayA = [1, 2, 3, 4];
            const arrayB = [3, 4, 5, 6];
            const result = differenceAB(arrayA, arrayB);
            expect(result).toEqual([1, 2]);
        });

        test('debería manejar arrays donde A está contenido en B', () => {
            const arrayA = [1, 2, 3];
            const arrayB = [1, 2, 3, 4, 5];
            const result = differenceAB(arrayA, arrayB);
            expect(result).toEqual([]);
        });

        test('debería filtrar elementos no enteros', () => {
            const arrayA = [1, 2, 3.5, 'a', 4];
            const arrayB = [3, 4, 5, null, 6];
            const result = differenceAB(arrayA, arrayB);
            expect(result).toEqual([1, 2]);
        });

        test('debería lanzar error si los parámetros no son arrays', () => {
            expect(() => differenceAB('not an array', [1, 2, 3])).toThrow('Los parámetros deben ser arrays');
        });
    });

    describe('differenceBA', () => {
        test('debería encontrar elementos de B que no están en A', () => {
            const arrayA = [1, 2, 3, 4];
            const arrayB = [3, 4, 5, 6];
            const result = differenceBA(arrayA, arrayB);
            expect(result).toEqual([5, 6]);
        });

        test('debería manejar arrays donde B está contenido en A', () => {
            const arrayA = [1, 2, 3, 4, 5];
            const arrayB = [1, 2, 3];
            const result = differenceBA(arrayA, arrayB);
            expect(result).toEqual([]);
        });

        test('debería filtrar elementos no enteros', () => {
            const arrayA = [1, 2, 3, 4];
            const arrayB = [3, 4, 5.5, 'b', 6];
            const result = differenceBA(arrayA, arrayB);
            expect(result).toEqual([6]);
        });

        test('debería lanzar error si los parámetros no son arrays', () => {
            expect(() => differenceBA('not an array', [1, 2, 3])).toThrow('Los parámetros deben ser arrays');
        });
    });

    describe('validateIntegerArray', () => {
        test('debería retornar true para arrays válidos', () => {
            expect(validateIntegerArray([1, 2, 3])).toBe(true);
            expect(validateIntegerArray([-1, 0, 1])).toBe(true);
            expect(validateIntegerArray([])).toBe(true);
        });

        test('debería retornar false para arrays inválidos', () => {
            expect(validateIntegerArray([1, 2.5, 3])).toBe(false);
            expect(validateIntegerArray([1, 'a', 3])).toBe(false);
            expect(validateIntegerArray([1, null, 3])).toBe(false);
            expect(validateIntegerArray([1, undefined, 3])).toBe(false);
        });

        test('debería retornar false para parámetros que no son arrays', () => {
            expect(validateIntegerArray('not an array')).toBe(false);
            expect(validateIntegerArray(123)).toBe(false);
            expect(validateIntegerArray(null)).toBe(false);
            expect(validateIntegerArray(undefined)).toBe(false);
        });
    });

    describe('Casos edge y especiales', () => {
        test('debería manejar arrays vacíos', () => {
            expect(union([], [])).toEqual([]);
            expect(unionAll([], [])).toEqual([]);
            expect(intersection([], [])).toEqual([]);
            expect(differenceAB([], [])).toEqual([]);
            expect(differenceBA([], [])).toEqual([]);
        });

        test('debería manejar arrays con un solo elemento', () => {
            expect(union([1], [2])).toEqual([1, 2]);
            expect(intersection([1], [1])).toEqual([1]);
            expect(intersection([1], [2])).toEqual([]);
        });

        test('debería manejar arrays con elementos negativos', () => {
            const arrayA = [-3, -2, -1, 0, 1];
            const arrayB = [-1, 0, 1, 2, 3];
            expect(union(arrayA, arrayB)).toEqual([-3, -2, -1, 0, 1, 2, 3]);
            expect(intersection(arrayA, arrayB)).toEqual([-1, 0, 1]);
            expect(differenceAB(arrayA, arrayB)).toEqual([-3, -2]);
            expect(differenceBA(arrayA, arrayB)).toEqual([2, 3]);
        });

        test('debería manejar arrays con muchos duplicados', () => {
            const arrayA = [1, 1, 1, 2, 2, 3];
            const arrayB = [2, 2, 3, 3, 4, 4];
            expect(union(arrayA, arrayB)).toEqual([1, 2, 3, 4]);
            expect(intersection(arrayA, arrayB)).toEqual([2, 3]);
            expect(differenceAB(arrayA, arrayB)).toEqual([1]);
            expect(differenceBA(arrayA, arrayB)).toEqual([4]);
        });
    });
});
