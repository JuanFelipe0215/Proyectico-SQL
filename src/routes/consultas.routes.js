import { Router } from "express";
import * as consultas from "../controllers/consultas.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";                        

const router = Router();

router.get("/consulta1", asyncHandler(consultas.consulta1));


export default router;