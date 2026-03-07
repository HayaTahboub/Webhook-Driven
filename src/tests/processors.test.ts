import { describe, it, expect, vi, beforeEach } from "vitest";
import { TransformProcessor } from "../worker/processors/transform";
import { FilterProcessor } from "../worker/processors/filter";
import { HttpEnrichmentProcessor } from "../worker/processors/httpEnrichment";
import axios from "axios";

vi.mock("axios");
const mockedAxios = axios as any;

describe("TransformProcessor", () => {
  it("uppercases specified fields", async () => {
    const processor = new TransformProcessor();
    const result = await processor.execute(
      { name: "mohamed", city: "nablus" },
      { uppercaseFields: ["name"], addTimestamp: false }
    );
    expect(result.name).toBe("MOHAMED");
    expect(result.city).toBe("nablus");
  });

  it("adds timestamp when addTimestamp is true", async () => {
    const processor = new TransformProcessor();
    const result = await processor.execute(
      { name: "test" },
      { uppercaseFields: [], addTimestamp: true }
    );
    expect(result.timestamp).toBeDefined();
  });

  it("does not add timestamp when addTimestamp is false", async () => {
    const processor = new TransformProcessor();
    const result = await processor.execute(
      { name: "test" },
      { uppercaseFields: [], addTimestamp: false }
    );
    expect(result.timestamp).toBeUndefined();
  });
});

describe("FilterProcessor", () => {
  it("passes when > condition is met", async () => {
    const processor = new FilterProcessor();
    const result = await processor.execute(
      { amount: 200 },
      { field: "amount", operator: ">", value: 100 }
    );
    expect(result.amount).toBe(200);
  });

  it("passes when == condition is met", async () => {
    const processor = new FilterProcessor();
    const result = await processor.execute(
      { status: "active" },
      { field: "status", operator: "==", value: "active" }
    );
    expect(result.status).toBe("active");
  });

  it("throws when > condition fails", async () => {
    const processor = new FilterProcessor();
    await expect(
      processor.execute(
        { amount: 50 },
        { field: "amount", operator: ">", value: 100 }
      )
    ).rejects.toThrow("Filter condition failed");
  });

  it("throws when < condition fails", async () => {
    const processor = new FilterProcessor();
    await expect(
      processor.execute(
        { amount: 200 },
        { field: "amount", operator: "<", value: 100 }
      )
    ).rejects.toThrow("Filter condition failed");
  });
});

describe("HttpEnrichmentProcessor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("merges enrichment data into payload", async () => {
    mockedAxios.get = vi.fn().mockResolvedValueOnce({
      data: { country: "Palestine", city: "Nablus" },
    });

    const processor = new HttpEnrichmentProcessor();
    const result = await processor.execute(
      { name: "mohamed" },
      { url: "https://api.example.com/data" }
    );

    expect(result.name).toBe("mohamed");
    expect(result.enrichmentData).toEqual({ country: "Palestine", city: "Nablus" });
    expect(mockedAxios.get).toHaveBeenCalledWith("https://api.example.com/data");
  });

  it("throws when HTTP call fails", async () => {
    mockedAxios.get = vi.fn().mockRejectedValueOnce(new Error("Network error"));

    const processor = new HttpEnrichmentProcessor();
    await expect(
      processor.execute(
        { name: "mohamed" },
        { url: "https://api.example.com/data" }
      )
    ).rejects.toThrow("HTTP Enrichment failed");
  });
});