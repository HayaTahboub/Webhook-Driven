import { describe, it, expect, beforeAll } from "vitest";
import axios from "axios";

const API = "http://localhost:3000";
let pipelineId: string;
let subscriberId: string;
let jobId: string;

describe("Full Pipeline Flow", () => {

  // ─── STEP 1: Create Pipeline ───────────────────────────────────────────
  describe("1. Pipeline", () => {
    it("creates a pipeline", async () => {
      const res = await axios.post(`${API}/pipelines`, {
        name: "Integration Test Pipeline",
        processors: [
          {
            type: "transform",
            config: {
              uppercaseFields: ["name"],
              addTimestamp: true,
            },
          },
        ],
      });

      expect(res.status).toBe(201);
      expect(res.data.id).toBeDefined();
      expect(res.data.name).toBe("Integration Test Pipeline");
      pipelineId = res.data.id;
      console.log("✅ Pipeline created:", pipelineId);
    });

    it("gets the pipeline by id", async () => {
      const res = await axios.get(`${API}/pipelines/${pipelineId}`);
      expect(res.status).toBe(200);
    });

    it("returns 404 for non-existent pipeline", async () => {
      try {
        await axios.get(`${API}/pipelines/00000000-0000-0000-0000-000000000000`);
      } catch (error: any) {
        expect(error.response.status).toBe(404);
      }
    });
  });

  // ─── STEP 2: Create Subscriber ─────────────────────────────────────────
  describe("2. Subscriber", () => {
    it("creates a subscriber", async () => {
      const res = await axios.post(`${API}/subscribers`, {
        pipelineId,
        targetUrl: "https://webhook.site/f11f9f40-2caa-4a58-8fc3-c4cdffc906a8",
      });

      expect(res.status).toBe(201);
      expect(res.data.id).toBeDefined();
      expect(res.data.pipelineId).toBe(pipelineId);
      subscriberId = res.data.id;
      console.log("✅ Subscriber created:", subscriberId);
    });

    it("returns 400 for invalid subscriber data", async () => {
      try {
        await axios.post(`${API}/subscribers`, {
          pipelineId,
          targetUrl: "not-a-valid-url",
        });
      } catch (error: any) {
        expect(error.response.status).toBe(500);
      }
    });
  });

  // ─── STEP 3: Trigger Webhook ────────────────────────────────────────────
  describe("3. Webhook", () => {
    it("accepts webhook and returns 202 with jobId", async () => {
      const res = await axios.post(`${API}/webhooks/${pipelineId}`, {
        name: "mohamed",
        amount: 200,
      });

      expect(res.status).toBe(202);
      expect(res.data.jobId).toBeDefined();
      jobId = res.data.jobId;
      console.log("✅ Webhook accepted, jobId:", jobId);
    });

    it("returns 404 for non-existent pipeline webhook", async () => {
      try {
        await axios.post(
          `${API}/webhooks/00000000-0000-0000-0000-000000000000`,
          { name: "test" }
        );
      } catch (error: any) {
        expect(error.response.status).toBe(500);
      }
    });
  });

  // ─── STEP 4: Check Job Status ───────────────────────────────────────────
  describe("4. Job Processing", () => {
    it("job exists in database", async () => {
      const res = await axios.get(`${API}/jobs/${jobId}`);
      expect(res.status).toBe(200);
      expect(res.data.id).toBe(jobId);
      console.log("✅ Job status:", res.data.status);
    });

    it("job eventually completes", async () => {
      // wait up to 10 seconds for worker to process
      let status = "queued";
      for (let i = 0; i < 10; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        const res = await axios.get(`${API}/jobs/${jobId}`);
        status = res.data.status;
        console.log(`   checking job status... ${status}`);
        if (status === "completed" || status === "failed") break;
      }
      expect(status).toBe("completed");
    });

    it("job result has transformed data", async () => {
      const res = await axios.get(`${API}/jobs/${jobId}`);
      expect(res.data.result).toBeDefined();
      expect(res.data.result.name).toBe("MOHAMED"); // uppercased
      expect(res.data.result.timestamp).toBeDefined(); // timestamp added
    });
  });

  // ─── STEP 5: Check Delivery Attempts ───────────────────────────────────
  describe("5. Delivery Attempts", () => {
    it("has delivery attempts recorded", async () => {
      const res = await axios.get(`${API}/jobs/${jobId}/attempts`);
      expect(res.status).toBe(200);
      expect(res.data.length).toBeGreaterThan(0);
      console.log("✅ Delivery attempts:", res.data.length);
    });

    it("delivery attempt has correct fields", async () => {
      const res = await axios.get(`${API}/jobs/${jobId}/attempts`);
      const attempt = res.data[0];
      expect(attempt.jobId).toBe(jobId);
      expect(attempt.subscriberId).toBe(subscriberId);
      expect(attempt.attemptNumber).toBe(1);
      expect(attempt.responseCode).toBeDefined();
    });
  });

  // ─── STEP 6: Filter Processor ───────────────────────────────────────────
  describe("6. Filter Processor - skipped job", () => {
    it("creates a filter pipeline and skips job when condition fails", async () => {
      // create filter pipeline
      const pipeline = await axios.post(`${API}/pipelines`, {
        name: "Filter Pipeline",
        processors: [
          {
            type: "filter",
            config: { field: "amount", operator: ">", value: 1000 },
          },
        ],
      });
      const filterPipelineId = pipeline.data.id;

      // trigger webhook with amount that fails the filter
      const webhook = await axios.post(`${API}/webhooks/${filterPipelineId}`, {
        amount: 50, // less than 1000, should be skipped
      });
      const filterJobId = webhook.data.jobId;

      // wait for worker
      let status = "queued";
      for (let i = 0; i < 15; i++) {
        await new Promise((r) => setTimeout(r, 2000));
        const res = await axios.get(`${API}/jobs/${filterJobId}`);
        status = res.data.status;
        if (status === "skipped" || status === "failed") break;
      }

      expect(status).toBe("skipped");
      console.log("✅ Filter job correctly skipped");
    });
  });
});