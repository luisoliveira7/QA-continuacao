import app from '../../src/index.js'
import request from 'supertest'
import { describe, it, expect } from '@jest/globals';

describe("Teste da API - Endpoint somar - POST /api/somar", () => {
    it("CT 01 - dois números positivos", async () => {
        const response = await request(app).post("/api/somar").send({ num1: 1, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(3)
    })

    it("CT 02 - zero e zero", async () => {
        const response = await request(app).post("/api/somar").send({ num1: 0, num2: 0 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0)
    })

    it("CT 03 - número negativo e positivo", async () => {
        const response = await request(app).post("/api/somar").send({ num1: -5, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-2)
    })

    it("CT 04 - dois números negativos", async () => {
        const response = await request(app).post("/api/somar").send({ num1: -3, num2: -2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-5)
    })

    it("CT 05 - números decimais", async () => {
        const response = await request(app).post("/api/somar").send({ num1: 1.5, num2: 2.5 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(4)
    })

    it("CT 06 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/somar").send({ num1: "abc", num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 07 - num2 nulo", async () => {
        const response = await request(app).post("/api/somar").send({ num1: 5, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 08 - num1 undefined", async () => {
        const response = await request(app).post("/api/somar").send({ num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 09 - num2 string", async () => {
        const response = await request(app).post("/api/somar").send({ num1: 5, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 10 - body vazio", async () => {
        const response = await request(app).post("/api/somar").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})

describe("Teste da API - Endpoint subtrair - POST /api/subtrair", () => {
    it("CT 11 - dois números positivos", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 10, num2: 4 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(6)
    })

    it("CT 12 - resultado zero", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 5, num2: 5 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0)
    })

    it("CT 13 - resultado negativo", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 3, num2: 10 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-7)
    })

    it("CT 14 - dois números negativos", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: -5, num2: -3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-2)
    })

    it("CT 15 - números decimais", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 5.5, num2: 2.5 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(3)
    })

    it("CT 16 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: "abc", num2: 4 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 17 - num2 nulo", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 10, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 18 - num1 undefined", async () => {
        const response = await request(app).post("/api/subtrair").send({ num2: 4 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 19 - num2 string", async () => {
        const response = await request(app).post("/api/subtrair").send({ num1: 10, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 20 - body vazio", async () => {
        const response = await request(app).post("/api/subtrair").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})

describe("Teste da API - Endpoint multiplicar - POST /api/multiplicar", () => {
    it("CT 21 - dois números positivos", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: 4, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(12)
    })

    it("CT 22 - multiplicar por zero", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: 0, num2: 5 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0)
    })

    it("CT 23 - número negativo", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: -2, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-6)
    })

    it("CT 24 - dois números negativos", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: -2, num2: -3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(6)
    })

    it("CT 25 - números decimais", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: 2.5, num2: 4 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(10)
    })

    it("CT 26 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: "abc", num2: 3 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 27 - num2 nulo", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: 4, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 28 - num1 undefined", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num2: 3 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 29 - num2 string", async () => {
        const response = await request(app).post("/api/multiplicar").send({ num1: 4, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 30 - body vazio", async () => {
        const response = await request(app).post("/api/multiplicar").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})

describe("Teste da API - Endpoint dividir - POST /api/dividir", () => {
    it("CT 31 - dois números positivos", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 10, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(5)
    })

    it("CT 32 - divisão exata", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 9, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(3)
    })

    it("CT 33 - número negativo", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: -10, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-5)
    })

    it("CT 34 - números decimais", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 5, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(2.5)
    })

    it("CT 35 - divisão por zero", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 10, num2: 0 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 36 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: "abc", num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 37 - num2 nulo", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 10, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 38 - num1 undefined", async () => {
        const response = await request(app).post("/api/dividir").send({ num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 39 - num2 string", async () => {
        const response = await request(app).post("/api/dividir").send({ num1: 10, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 40 - body vazio", async () => {
        const response = await request(app).post("/api/dividir").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})

describe("Teste da API - Endpoint potencia - POST /api/potencia", () => {
    it("CT 41 - base e expoente positivos", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 2, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(8)
    })

    it("CT 42 - expoente zero", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 5, num2: 0 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(1)
    })

    it("CT 43 - expoente negativo", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 2, num2: -1 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0.5)
    })

    it("CT 44 - base zero", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 0, num2: 5 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0)
    })

    it("CT 45 - base negativa", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: -2, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(-8)
    })

    it("CT 46 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: "abc", num2: 3 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 47 - num2 nulo", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 2, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 48 - num1 undefined", async () => {
        const response = await request(app).post("/api/potencia").send({ num2: 3 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 49 - num2 string", async () => {
        const response = await request(app).post("/api/potencia").send({ num1: 2, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 50 - body vazio", async () => {
        const response = await request(app).post("/api/potencia").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})

describe("Teste da API - Endpoint raiz - POST /api/raiz", () => {
    it("CT 51 - raiz cúbica", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 8, num2: 3 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(2)
    })

    it("CT 52 - raiz quadrada", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 9, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(3)
    })

    it("CT 53 - raiz quarta", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 16, num2: 4 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(2)
    })

    it("CT 54 - raiz de zero", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 0, num2: 2 })
        expect(response.statusCode).toBe(200)
        expect(response.body.resultado).toBe(0)
    })

    it("CT 55 - raiz de número negativo", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: -9, num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 56 - num1 inválido (string)", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: "abc", num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 57 - num2 nulo", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 9, num2: null })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 58 - num1 undefined", async () => {
        const response = await request(app).post("/api/raiz").send({ num2: 2 })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 59 - num2 string", async () => {
        const response = await request(app).post("/api/raiz").send({ num1: 9, num2: "xyz" })
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })

    it("CT 60 - body vazio", async () => {
        const response = await request(app).post("/api/raiz").send({})
        expect(response.statusCode).toBe(400)
        expect(response.body.erro).toBeDefined()
    })
})