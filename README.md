# ZKAEDI TEKMERION — Standalone Consumer Demo (`v0.1.0`)

Minimal, zero-dependency consumer repository demonstrating how an independent project verifies deterministic build artifacts with **`invariantzkaedi/zkaedi-tekmerion-action`** (`v0.1.0`, pinned to commit SHA `7af594d580c990805fa4fab28c0a0f93107d0d2c`) without cloning TEKMERION or copying internal test fixtures.

## What This Demo Shows

1. **Deterministic Sample Build (`scripts/build-artifact.mjs`):** Emits `dist/artifact/widget.mjs` and `dist/artifact/build-metadata.json` with identical bytes across Linux, macOS, and Windows.
2. **Public Interface Only (`@7af594d580c990805fa4fab28c0a0f93107d0d2c`):** Runs `.github/workflows/tekmerion-demo.yml` with read-only permissions (`contents: read`) and zero third-party npm packages or secrets.
3. **Manifest Generation & Signed Verification:** Executes both `mode: manifest-unsigned` and `mode: verify` against `evidence/manifest.json`, `evidence/manifest.sig.json`, `evidence/demo-trust-store.json`, and `policies/demo-verify.policy.json`.
4. **Tamper Rejection:** Appends a 1-byte/comment change to a copy of `widget.mjs` and confirms the Action fails closed (`integrity=FAIL`, `outcome=failure`) and logs remediation details to `$GITHUB_STEP_SUMMARY`.
5. **Decoupled Authorization (`HOLD`):** Confirms that even when `integrity=PASS`, `authenticity=PASS`, and `qualification=PASS`, the Action keeps `authorization=HOLD` and `release_permitted=false`.

## Reproduce Locally

```bash
# 1. Run unit tests and build the deterministic sample artifact
node --test tests/widget.test.mjs
node scripts/build-artifact.mjs dist/artifact

# 2. Verify using the published v0.1.0 CLI archive (optional local check)
gh release download v0.1.0 -R invariantzkaedi/zkaedi-tekmerion-action -p zkaedi-tekmerion-source.zip --dir /tmp/tekmerion-cli
python3 -O -B -m zipfile -e /tmp/tekmerion-cli/zkaedi-tekmerion-source.zip /tmp/tekmerion-cli/src
node /tmp/tekmerion-cli/src/src/cli.mjs verify \
  --artifact dist/artifact \
  --manifest evidence/manifest.json \
  --signature evidence/manifest.sig.json \
  --trusted-key evidence/demo-trust-store.json \
  --policy policies/demo-verify.policy.json
```

> **Note:** `evidence/demo-trust-store.json` trusts only the isolated demonstration key `demo-ci-key-v1` (public key only; private key kept strictly outside the repository).
