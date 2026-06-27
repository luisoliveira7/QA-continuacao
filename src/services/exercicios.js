class Service {
    Somar(num1, num2) {
        return num1 + num2;
    }

    Subtrair(num1, num2) {
        return num1 - num2;
    }

    Multiplicar(num1, num2) {
        return num1 * num2;
    }

    Dividir(num1, num2) {
        return num1 / num2;
    }

    Potencia(num1, num2) {
        return Math.pow(num1, num2);
    }

    Raiz(num1, num2) {
        return Math.pow(num1, 1 / num2);
    }
}

export default new Service()