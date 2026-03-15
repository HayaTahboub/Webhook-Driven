import axios from "axios";
import { Processor, HttpEnrichmentConfig } from "../../types";

export class HttpEnrichmentProcessor implements Processor {
  async execute(payload: Record<string, any>, config: HttpEnrichmentConfig): Promise<Record<string, any>> {
    try {
      const response = await axios.get(config.url);
      return { ...payload, enrichmentData: response.data };
    } catch (error) {
      console.error("HTTP Enrichment failed:", error);
      throw new Error("HTTP Enrichment failed");
    }
  }
}