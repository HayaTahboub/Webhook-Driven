import {Router} from "express";
import * as pipelineController from "../controllers/pipeline";

const router = Router();

router.post("/", pipelineController.createPipeline);
router.get("/:id", pipelineController.getPipelineById);
router.get("/", pipelineController.getAllPipelines);
router.put("/:id", pipelineController.updatePipeline);
router.delete("/:id", pipelineController.deletePipeline);

export default router;