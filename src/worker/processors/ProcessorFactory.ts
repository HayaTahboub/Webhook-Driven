import { TransformProcessor } from "./transform";
import { FilterProcessor } from "./filter";
import { HttpEnrichmentProcessor } from "./httpEnrichment";
import { Processor, ProcessorType } from "../../types";

export class ProcessorFactory {
  static create(type: ProcessorType): Processor {
    if (type === "transform") return new TransformProcessor();
    if (type === "filter") return new FilterProcessor();
    if (type === "http-enrichment") return new HttpEnrichmentProcessor();
    throw new Error(`Unknown processor type: ${type}`);
  }
}