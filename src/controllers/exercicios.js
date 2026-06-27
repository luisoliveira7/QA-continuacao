import Service from "../services/exercicios.js"

class Controller {
    validarEntradas(num1, num2) {
        if (num1 === undefined || num1 === null || num1 === "" || isNaN(num1)) return false;
        if (num2 === undefined || num2 === null || num2 === "" || isNaN(num2)) return false;
        return true;
    }

    Somar(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        const resultado = Service.Somar(num1, num2)
        res.status(200).send({ resultado })
    }

    Subtrair(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        const resultado = Service.Subtrair(num1, num2)
        res.status(200).send({ resultado })
    }

    Multiplicar(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        const resultado = Service.Multiplicar(num1, num2)
        res.status(200).send({ resultado })
    }

    Dividir(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        if (num2 === 0) {
            return res.status(400).send({ erro: "Não é possível dividir por zero" })
        }

        const resultado = Service.Dividir(num1, num2)
        res.status(200).send({ resultado })
    }

    Potencia(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        const resultado = Service.Potencia(num1, num2)
        res.status(200).send({ resultado })
    }

    Raiz(req, res) {
        const { num1, num2 } = req.body

        if (!new Controller().validarEntradas(num1, num2)) {
            return res.status(400).send({ erro: "Os valores informados devem ser números válidos" })
        }

        if (num1 < 0) {
            return res.status(400).send({ erro: "Não é possível calcular raiz de número negativo" })
        }

        const resultado = Service.Raiz(num1, num2)
        res.status(200).send({ resultado })
    }
}

export default new Controller()