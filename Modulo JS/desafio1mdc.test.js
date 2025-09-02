const calcularMDC = require('./desafio1mdc');

describe('Testes para a função calcularMDC', () => {

    test('deve retornar o MDC correto para 48 e 18', () => {
        expect(calcularMDC(48, 18)).toBe(6);
    });

    test('deve retornar o MDC para números primos entre si', () => {
        expect(calcularMDC(17, 5)).toBe(1);
    });

    test('deve retornar o próprio número quando o outro for zero', () => {
        expect(calcularMDC(10, 0)).toBe(10);
    });

    test('deve retornar o MDC para números grandes', () => {
        expect(calcularMDC(100, 25)).toBe(25);
    });

    test('deve lidar com números negativos', () => {
        expect(calcularMDC(-10, 5)).toBe(5);
    });

    test('deve retornar o MDC de um número com ele mesmo', () => {
        expect(calcularMDC(7, 7)).toBe(7);
    });
});
