import { Processor, TransformConfig } from "../../types";

export class TransformProcessor implements Processor {
  async execute(payload: Record<string, any>, config: TransformConfig): Promise<Record<string, any>> {
    const result = { ...payload };
    if (config.uppercaseFields) {
      config.uppercaseFields.forEach((field: string) => {
        if (result[field]) {
          result[field] = result[field].toUpperCase();
        }
      });
    }
    if (config.addTimestamp) {
      result.timestamp = new Date().toISOString();
    }
    return result;
  }
}