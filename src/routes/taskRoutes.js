import { Router } from "express";
import { getAllTasks, createTask } from "../controllers/taskController.js";

const router = Router();
router.get("/tasks", getAllTasks);
router.post("/tasks", createTask);

export default router;
