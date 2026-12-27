# Demonstration Trust Root & Credential Isolation

`evidence/demo-trust-store.json` is a **non-production demonstration trust root** used solely to prove standalone consumer verification for `demo-calc-widget` in GitHub Actions.

- **Key ID:** `demo-ci-key-v1` (Ed25519 public key only)
- **Private key handling:** The matching private key was generated locally via `zkaedi-tekmerion keygen` in a directory outside this repository (`../zkaedi-demo-keys/`), used offline to emit `manifest.sig.json`, and never committed or added as a workflow secret.
- **Boundary:** Never reuse demonstration keys or trust stores for production software releases.
