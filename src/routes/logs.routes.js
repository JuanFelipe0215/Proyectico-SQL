import { Router } from "express";
import { getLogs } from "../mongo.js";

const router = Router();

router.get("/logs", async (req, res) => {
    try {
        const logs = await getLogs();
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: "internal server error mongoDB" });
    }
});

export default router;