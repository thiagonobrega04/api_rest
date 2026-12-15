import { Router } from "express";
import homeController from "../controllers/HomeController.js";

const router = new Router();

router.get("/", homeController.index);
router.get("/health", homeController.health);

export default router;
