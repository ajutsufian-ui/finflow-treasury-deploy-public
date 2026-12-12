# Security and payout controls

- Payout execution remains disabled by default.
- Never trust client-supplied user identifiers as proof of identity or ownership.
- Authenticate requests and authorize access to the specific funding account before any future financial action.
- Use a persistent append-only double-entry ledger. Do not treat in-memory records as financial truth.
- Persist idempotency state transactionally.
- Verify webhook signatures against raw request bodies, enforce timestamp tolerance, and reject replayed event IDs.
- Reconcile provider settlement records against ledger entries.
- Keep secrets in the deployment platform secret manager. Never commit secrets or customer data.
- Require independent security review and explicit operational approval before any live money movement.

Current API behavior: payout creation returns HTTP 503. This is a safety control.
