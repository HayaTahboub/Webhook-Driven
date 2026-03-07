import { Router } from "express";
import * as jobController from "../controllers/job";

const router = Router();

router.get("/", jobController.getAllJobs);
router.get("/:id", jobController.getJobById);
router.get("/:id/attempts", jobController.getJobAttempts);

export default router;