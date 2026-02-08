import { z } from 'zod';

const envSchema = z.object({
    UMBRACO_CLIENT_ID: z.string().default("test-client-id"),
    UMBRACO_CLIENT_SECRET: z.string().default("test-client-secret"),
    UMBRACO_BASE_URL: z.string().url().default("http://localhost:8080"),
    EXCLUDE_MANAGEMENT_TOOLS: z.string().optional()
        .transform((val) => val?.split(',').map(tool => tool.trim()))
        .pipe(z.array(z.string()).optional()),
});

export default envSchema.parse(process.env);