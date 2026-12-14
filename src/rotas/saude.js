import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
res.json({
    status: "ok",
    sistema: "Delivery Baiano - Dona Ju",
    versao: process.env.VERSAO || "v1.0.0",
    horario: new Date().toISOString()
});
});

export default router;