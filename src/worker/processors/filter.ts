export class FilterProcessor {
  async execute(payload: any, config?: any) {
    const value = payload[config.field];
    let passed = false;
    switch (config.operator) {
      case '>': passed = value > config.value; break;
      case '<': passed = value < config.value; break;
      case '==': passed = value == config.value; break;
    }
    if (!passed) throw new Error('Filter condition failed'); 
    return payload;
    
  }  
}   