# FinFlow Treasury

Temporary public deployment mirror of a sandbox-first treasury API. This repository is public so the Render service can fetch its source. Do not place secrets, customer data, bank details, or production credentials here.

## Runtime

- Node.js 22+
- TypeScript, Express, Zod, Helmet
- Build: `npm install && npm run build`
- Start: `npm start`
- Health check: `GET /health`

## Safety status

**Payout execution is disabled.** `POST /v1/payouts` always returns HTTP 503 after request validation. This service does not connect to a payment rail, move funds, or claim a payout occurred.

Do not enable real-money movement until identity and compliance controls, server-side authorization, a durable double-entry ledger, persistent idempotency, signed webhook verification, reconciliation, operational approvals, provider approval, and independent security review are implemented and tested.

## Visibility

This is a temporary public deployment mirror. The original project repository remains separate. Review all content before adding anything further.
