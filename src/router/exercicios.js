import express from "express"
import Controller from "../controllers/exercicios.js"

const router = express.Router()

router.post("/somar", Controller.Somar.bind(Controller))
router.post("/subtrair", Controller.Subtrair.bind(Controller))
router.post("/multiplicar", Controller.Multiplicar.bind(Controller))
router.post("/dividir", Controller.Dividir.bind(Controller))

export default router