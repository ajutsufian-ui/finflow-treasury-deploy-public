import "dotenv/config";
import express, { type Request, type Response } from "express";
import helmet from "helmet";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  PAYOUTS_ENABLED: z.literal("false").default("false")
});
const env = envSchema.parse(process.env);
const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok", service: "finflow-treasury", payouts: "disabled" });
});

const payoutRequestSchema = z.object({
  amountMinor: z.number().int().positive(),
  currency: z.string().regex(/^[A-Z]{3}$/),
  destinationToken: z.string().min(1).max(200)
}).strict();

app.post("/v1/payouts", (req: Request, res: Response) => {
  const parsed = payoutRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "invalid_request", details: parsed.error.flatten() });
  }
  return res.status(503).json({
    error: "payouts_unavailable",
    message: "Payout execution is disabled until all security and compliance release gates are approved."
  });
});

app.use((_req: Request, res: Response) => res.status(404).json({ error: "not_found" }));
app.use((err: unknown, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error("Unhandled request error", err instanceof Error ? err.message : "unknown_error");
  res.status(500).json({ error: "internal_server_error" });
});

app.listen(env.PORT, () => {
  console.log(`FinFlow Treasury listening on port ${env.PORT} (${env.NODE_ENV})`);
});
