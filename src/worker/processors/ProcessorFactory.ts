import { TransformProcessor } from './transform';
import { FilterProcessor } from './filter';
import { HttpEnrichmentProcessor } from './httpEnrichment';

export class ProcessorFactory {
  static create(type: string) {
    if (type === 'transform') return new TransformProcessor();
    if (type === 'filter') return new FilterProcessor();
    if (type === 'http-enrichment') return new HttpEnrichmentProcessor();
    throw new Error('Unknown processor type');
  }
}