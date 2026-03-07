import {Router} from "express";
import { handleWebhook } from '../controllers/webhook';

const router = Router();

router.post('/:pipelineId', handleWebhook);

export default router;