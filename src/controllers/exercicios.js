import Service from "../services/exercicios.js"

class Controller {
    Somar(req, res) {
        const { num1, num2 } = req.body

        if (isNaN(num1) || isNaN(num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números" })
        }

        const resultado = Service.Somar(num1, num2)
        res.status(200).send({ resultado })
    }

    Subtrair(req, res) {
        const { num1, num2 } = req.body

        if (isNaN(num1) || isNaN(num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números" })
        }

        const resultado = Service.Subtrair(num1, num2)
        res.status(200).send({ resultado })
    }

    Multiplicar(req, res) {
        const { num1, num2 } = req.body

        if (isNaN(num1) || isNaN(num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números" })
        }

        const resultado = Service.Multiplicar(num1, num2)
        res.status(200).send({ resultado })
    }

    Dividir(req, res) {
        const { num1, num2 } = req.body

        if (isNaN(num1) || isNaN(num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números" })
        }

        if (num2 === 0) {
            return res.status(400).send({ erro: "Não é possível dividir por zero" })
        }

        const resultado = Service.Dividir(num1, num2)
        res.status(200).send({ resultado })
    }
}

export default new Controller()