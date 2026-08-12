import * as z from "zod/v4";

const operationParameterSchema = z.object({
  name: z.string(),
  in: z.string(),
  required: z.boolean(),
  description: z.string(),
});

const operationDocSchema = z.object({
  operationId: z.string(),
  resource: z.string(),
  action: z.string(),
  method: z.string(),
  path: z.string(),
  summary: z.string(),
  description: z.string(),
  parameters: z.array(operationParameterSchema),
  requestBody: z
    .object({
      required: z.boolean(),
      schema: z.string(),
    })
    .nullable(),
  response: z
    .object({
      schema: z.string(),
      unwrapsTo: z.string().nullable(),
    })
    .nullable(),
  pagination: z.string(),
  retryable: z.boolean(),
  httpSemanticallyIdempotent: z.boolean(),
  mutationReplayIdentity: z
    .object({
      source: z.string(),
      name: z.string(),
      generated: z.string().optional(),
    })
    .nullable(),
  generatedBodyFields: z.array(
    z.object({
      path: z.array(z.string()),
      kind: z.string(),
    }),
  ),
});

export const searchDocsToolContract = {
  name: "search_docs",
  config: {
    title: "Search Nebula SDK Docs",
    description:
      "Search generated Nebula API operation docs by method name, endpoint, summary, and schema names.",
    inputSchema: z.object({
      query: z
        .string()
        .min(1)
        .describe(
          "Search query, for example 'create memory' or 'collections list'."
        ),
      limit: z.number().int().min(1).max(25).optional().default(10),
    }),
    outputSchema: z.object({
      count: z.number().int().nonnegative(),
      results: z.array(operationDocSchema),
    }),
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
} as const;

export const executeToolContract = {
  name: "execute",
  config: {
    title: "Execute Nebula SDK Code",
    description:
      "Run trusted JavaScript code with full Node.js access against an authenticated Nebula SDK client. The code runs in an async function with client, env, console, getClient, and signal in scope. Worker mode enforces timeout termination, but is not a security sandbox.",
    inputSchema: z.object({
      code: z
        .string()
        .min(1)
        .describe(
          "JavaScript code. Return a value explicitly, or use await with the provided client."
        ),
      timeout_ms: z.number().int().min(1).max(120_000).optional().default(30_000),
    }),
    outputSchema: z.object({
      result: z.json(),
      elapsed_ms: z.number().int().nonnegative(),
    }),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
      openWorldHint: true,
    },
  },
} as const;
