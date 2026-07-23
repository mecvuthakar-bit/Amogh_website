import { Router } from "express";
import { createResponse, getResponses } from "../controllers/response.controller.js";

const router = Router();

router.post("/", createResponse);
router.get("/", getResponses);

export default router;
