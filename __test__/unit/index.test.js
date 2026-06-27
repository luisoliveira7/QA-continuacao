import { describe, it, expect } from "@jest/globals";
import Service from "../../src/services/exercicios.js";

describe("Testes Unitários - Função Somar (CT 01 ao 10)", () => {
    it("CT 01 - dois números positivos", () => {
        expect(Service.Somar(1, 2)).toBe(3);
    });

    it("CT 02 - zero e zero", () => {
        expect(Service.Somar(0, 0)).toBe(0);
    });

    it("CT 03 - número negativo e positivo", () => {
        expect(Service.Somar(-5, 3)).toBe(-2);
    });

    it("CT 04 - dois números negativos", () => {
        expect(Service.Somar(-3, -2)).toBe(-5);
    });

    it("CT 05 - números decimais", () => {
        expect(Service.Somar(1.5, 2.5)).toBe(4);
    });

    it("CT 06 - num1 inválido (string)", () => {
        expect(Service.Somar("abc", 2)).toBe("abc2"); // Concatenação nativa do JS
    });

    it("CT 07 - num2 nulo", () => {
        expect(Service.Somar(5, null)).toBe(5);
    });

    it("CT 08 - num1 undefined", () => {
        expect(Service.Somar(undefined, 2)).toBe(NaN);
    });

    it("CT 09 - num2 string", () => {
        expect(Service.Somar(5, "xyz")).toBe("5xyz");
    });

    it("CT 10 - body vazio", () => {
        expect(Service.Somar(undefined, undefined)).toBe(NaN);
    });
});

describe("Testes Unitários - Função Subtrair (CT 11 ao 20)", () => {
    it("CT 11 - dois números positivos", () => {
        expect(Service.Subtrair(10, 4)).toBe(6);
    });

    it("CT 12 - resultado zero", () => {
        expect(Service.Subtrair(5, 5)).toBe(0);
    });

    it("CT 13 - resultado negativo", () => {
        expect(Service.Subtrair(3, 10)).toBe(-7);
    });

    it("CT 14 - dois números negativos", () => {
        expect(Service.Subtrair(-5, -3)).toBe(-2);
    });

    it("CT 15 - números decimais", () => {
        expect(Service.Subtrair(5.5, 2.5)).toBe(3);
    });

    it("CT 16 - num1 inválido (string)", () => {
        expect(Service.Subtrair("abc", 4)).toBe(NaN);
    });

    it("CT 17 - num2 nulo", () => {
        expect(Service.Subtrair(10, null)).toBe(10);
    });

    it("CT 18 - num1 undefined", () => {
        expect(Service.Subtrair(undefined, 4)).toBe(NaN);
    });

    it("CT 19 - num2 string", () => {
        expect(Service.Subtrair(10, "xyz")).toBe(NaN);
    });

    it("CT 20 - body vazio", () => {
        expect(Service.Subtrair(undefined, undefined)).toBe(NaN);
    });
});

describe("Testes Unitários - Função Multiplicar (CT 21 ao 30)", () => {
    it("CT 21 - dois números positivos", () => {
        expect(Service.Multiplicar(4, 3)).toBe(12);
    });

    it("CT 22 - multiplicar por zero", () => {
        expect(Service.Multiplicar(0, 5)).toBe(0);
    });

    it("CT 23 - número negativo", () => {
        expect(Service.Multiplicar(-2, 3)).toBe(-6);
    });

    it("CT 24 - dois números negativos", () => {
        expect(Service.Multiplicar(-2, -3)).toBe(6);
    });

    it("CT 25 - números decimais", () => {
        expect(Service.Multiplicar(2.5, 4)).toBe(10);
    });

    it("CT 26 - num1 inválido (string)", () => {
        expect(Service.Multiplicar("abc", 3)).toBe(NaN);
    });

    it("CT 27 - num2 nulo", () => {
        expect(Service.Multiplicar(4, null)).toBe(0);
    });

    it("CT 28 - num1 undefined", () => {
        expect(Service.Multiplicar(undefined, 3)).toBe(NaN);
    });

    it("CT 29 - num2 string", () => {
        expect(Service.Multiplicar(4, "xyz")).toBe(NaN);
    });

    it("CT 30 - body vazio", () => {
        expect(Service.Multiplicar(undefined, undefined)).toBe(NaN);
    });
});

describe("Testes Unitários - Função Dividir (CT 31 ao 40)", () => {
    it("CT 31 - dois números positivos", () => {
        expect(Service.Dividir(10, 2)).toBe(5);
    });

    it("CT 32 - divisão exata", () => {
        expect(Service.Dividir(9, 3)).toBe(3);
    });

    it("CT 33 - número negativo", () => {
        expect(Service.Dividir(-10, 2)).toBe(-5);
    });

    it("CT 34 - números decimais", () => {
        expect(Service.Dividir(5, 2)).toBe(2.5);
    });

    it("CT 35 - divisão por zero", () => {
        expect(Service.Dividir(10, 0)).toBe(Infinity);
    });

    it("CT 36 - num1 inválido (string)", () => {
        expect(Service.Dividir("abc", 2)).toBe(NaN);
    });

    it("CT 37 - num2 nulo", () => {
        expect(Service.Dividir(10, null)).toBe(Infinity);
    });

    it("CT 38 - num1 undefined", () => {
        expect(Service.Dividir(undefined, 2)).toBe(NaN);
    });

    it("CT 39 - num2 string", () => {
        expect(Service.Dividir(10, "xyz")).toBe(NaN);
    });

    it("CT 40 - body vazio", () => {
        expect(Service.Dividir(undefined, undefined)).toBe(NaN);
    });
});

describe("Testes Unitários - Função Potencia (CT 41 ao 50)", () => {
    it("CT 41 - base e expoente positivos", () => {
        expect(Service.Potencia(2, 3)).toBe(8);
    });

    it("CT 42 - expoente zero", () => {
        expect(Service.Potencia(5, 0)).toBe(1);
    });

    it("CT 43 - expoente negativo", () => {
        expect(Service.Potencia(2, -1)).toBe(0.5);
    });

    it("CT 44 - base zero", () => {
        expect(Service.Potencia(0, 5)).toBe(0);
    });

    it("CT 45 - base negativa", () => {
        expect(Service.Potencia(-2, 3)).toBe(-8);
    });

    it("CT 46 - num1 inválido (string)", () => {
        expect(Service.Potencia("abc", 3)).toBe(NaN);
    });

    it("CT 47 - num2 nulo", () => {
        expect(Service.Potencia(2, null)).toBe(1); // Qualquer número elevado a null (vira 0) é 1
    });

    it("CT 48 - num1 undefined", () => {
        expect(Service.Potencia(undefined, 3)).toBe(NaN);
    });

    it("CT 49 - num2 string", () => {
        expect(Service.Potencia(2, "xyz")).toBe(NaN);
    });

    it("CT 50 - body vazio", () => {
        expect(Service.Potencia(undefined, undefined)).toBe(NaN);
    });
});

describe("Testes Unitários - Função Raiz (CT 51 ao 60)", () => {
    it("CT 51 - raiz cúbica", () => {
        expect(Service.Raiz(8, 3)).toBeCloseTo(2);
    });

    it("CT 52 - raiz quadrada", () => {
        expect(Service.Raiz(9, 2)).toBeCloseTo(3);
    });

    it("CT 53 - raiz quarta", () => {
        expect(Service.Raiz(16, 4)).toBeCloseTo(2);
    });

    it("CT 54 - raiz de zero", () => {
        expect(Service.Raiz(0, 2)).toBe(0);
    });

    it("CT 55 - raiz de número negativo", () => {
        expect(Service.Raiz(-9, 2)).toBe(NaN);
    });

    it("CT 56 - num1 inválido (string)", () => {
        expect(Service.Raiz("abc", 2)).toBe(NaN);
    });

    it("CT 57 - num2 nulo", () => {
        expect(Service.Raiz(9, null)).toBe(Infinity); // 1 dividido por null vira Infinity no expoente
    });

    it("CT 58 - num1 undefined", () => {
        expect(Service.Raiz(undefined, 2)).toBe(NaN);
    });

    it("CT 59 - num2 string", () => {
        expect(Service.Raiz(9, "xyz")).toBe(NaN);
    });

    it("CT 60 - body vazio", () => {
        expect(Service.Raiz(undefined, undefined)).toBe(NaN);
    });
});