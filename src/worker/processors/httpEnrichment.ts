import axios from "axios";

export class HttpEnrichmentProcessor {
    async execute(payload: any, config?: any) {
        try {
            const response = await axios.get(config.url);
            return { ...payload, enrichmentData: response.data };
        } catch (error) {
            console.error("HTTP Enrichment failed:", error);
            throw new Error('HTTP Enrichment failed');
        }
    }
}