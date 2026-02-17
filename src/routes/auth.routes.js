import { Router } from "express";
import { login, dashboard } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { ChatController } from "../controllers/chat.controller.js";

const router = Router();

router.post("/login", login);
router.post("/chat", authMiddleware, ChatController);

export default router;
