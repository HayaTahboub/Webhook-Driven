export class TransformProcessor {
    async execute(payload: any, config?: any) {
        const result = {...payload};
        if(config.uppercaseFields) {
            config.uppercaseFields.forEach((field: string) => {
                    if(result[field]) {
                        result[field] = result[field].toUpperCase();
                    }
                }
            );
        }
         if (config.addTimestamp) {
            result.timestamp = new Date().toISOString();
        }
        return result;
    }}