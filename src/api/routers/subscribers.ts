import {Router} from "express";
import * as subscriberController from "../controllers/subscriber";

const router = Router();

router.post("/", subscriberController.createSubscriber);
router.get("/:id", subscriberController.getSubscriberById);
router.get("/", subscriberController.getAllSubscribers);
router.put("/:id", subscriberController.updateSubscriber);
router.delete("/:id", subscriberController.deleteSubscriber);

export default router;