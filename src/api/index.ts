import express from "express";
import dotenv from "dotenv";
import router from "./routers/pipelines";
import subscriberRouter from "./routers/subscribers";
import webhookRouter from "./routers/webhooks";
import jobRouter from "./routers/jobs";


dotenv.config();

const app = express();
app.use(express.json());


const PORT = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.send("API Service Running");
});

app.use("/pipelines", router);

app.use("/subscribers", subscriberRouter);

app.use("/webhooks", webhookRouter);

app.use("/jobs", jobRouter);

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});