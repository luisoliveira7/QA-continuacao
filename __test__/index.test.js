import { describe, it, expect } from "@jest/globals";
import Service from "../src/services/exercicios.js";

describe("Testes para Função Somar", () => {
  it("Deve somar dois números positivos 5 e 3, retornar 8", () => {
    const result = Service.Somar(5, 3);
    expect(result).toBe(8);
  });

  it("Deve somar 0 e 0, retornar 0", () => {
    const result = Service.Somar(0, 0);
    expect(result).toBe(0);
  });

  it("Deve somar -5 e 3, retornar -2", () => {
    const result = Service.Somar(-5, 3);
    expect(result).toBe(-2);
  });
});

describe("Testes para função Subtrair", () => {
  it("Deve subtrair 10 e 4, retornar 6", () => {
    const result = Service.Subtrair(10, 4);
    expect(result).toBe(6);
  });

  it("Deve subtrair 5 e 5, retornar 0", () => {
    const result = Service.Subtrair(5, 5);
    expect(result).toBe(0);
  });

  it("Deve subtrair 3 e 10, retornar -7", () => {
    const result = Service.Subtrair(3, 10);
    expect(result).toBe(-7);
  });
});

describe("Testes para a função Multiplicar", () => {
  it("Deve multiplicar 4 e 3, retornar 12", () => {
    const result = Service.Multiplicar(4, 3);
    expect(result).toBe(12);
  });

  it("Deve multiplicar 0 e 5, retornar 0", () => {
    const result = Service.Multiplicar(0, 5);
    expect(result).toBe(0);
  });

  it("Deve multiplicar -2 e 3, retornar -6", () => {
    const result = Service.Multiplicar(-2, 3);
    expect(result).toBe(-6);
  });
});

describe("Testes para a função Dividir", () => {
  it("Deve dividir 10 e 2, retornar 5", () => {
    const result = Service.Dividir(10, 2);
    expect(result).toBe(5);
  });

  it("Deve dividir 0 e 5, retornar 0", () => {
    const result = Service.Dividir(0, 5);
    expect(result).toBe(0);
  });

  it("Deve dividir 9 e 3, retornar 3", () => {
    const result = Service.Dividir(9, 3);
    expect(result).toBe(3);
  });
});