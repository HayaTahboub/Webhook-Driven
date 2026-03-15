import { Processor, FilterConfig } from "../../types";

export class FilterProcessor implements Processor {
  async execute(payload: Record<string, any>, config: FilterConfig): Promise<Record<string, any>> {
    const value = payload[config.field];
    let passed = false;
    switch (config.operator) {
      case ">": passed = value > config.value; break;
      case "<": passed = value < config.value; break;
      case "==": passed = value == config.value; break;
    }
    if (!passed) throw new Error("Filter condition failed");
    return payload;
  }
}