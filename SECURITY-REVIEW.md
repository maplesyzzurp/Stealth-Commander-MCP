# Repository security review

**Reviewed:** 2026-12-20 (UTC)  
**Scope:** Public GitHub repository metadata, collaborator listing, security-alert endpoints, and recent Actions results. This is a point-in-time review, not a guarantee of safety or a complete source-code audit.

## Findings

| Severity | Finding | Evidence |
|---|---|---|
| Medium | Release version metadata is inconsistent. The current `main` commit message identifies `1.1.3-private.9`, while `package.json` reports `1.1.3-private.6`. The newest observed package-validation run failed. | [Current `main` commit](https://github.com/maplesyzzurp/Stealth-Commander-MCP/commit/b750495ea0ab842cb698e7f4626f95870feb0e9d), [`package.json`](https://github.com/maplesyzzurp/Stealth-Commander-MCP/blob/main/package.json), [latest observed Actions run](https://github.com/maplesyzzurp/Stealth-Commander-MCP/actions/runs/44911667524) |
| Informational | The repository is public, so anyone can read, copy, or fork its contents. Public visibility alone does not grant write access to the repository. | [Repository](https://github.com/maplesyzzurp/Stealth-Commander-MCP) |
| Unknown | Branch-protection and repository Actions-policy details could not be verified: the available GitHub integration returned HTTP 403 for those endpoints. | Branch protection and Actions permissions API requests returned `Resource not accessible by integration`. |
| Unknown | GitHub reported no code-scanning analysis (HTTP 404, “no analysis found”). This is not evidence that the code has no vulnerabilities. The secret-scanning alerts endpoint returned an empty list at review time; that does not prove that no secret has ever been exposed or that all secret patterns are covered. | Code-scanning and secret-scanning API responses during this review. |

## Access-control observations

The authenticated GitHub identity matched the repository owner, and the repository API reported administrative permission. The collaborator listing contained one entry: that owner account. This is evidence that the account had admin access and no other collaborator was listed at review time; it does not prove that the account itself has not been compromised, nor does it cover every account-level credential, app, or integration.

## Recommended actions

1. Align the version fields and manifests, then rerun package verification and CI before publishing another release.
2. In GitHub repository settings, confirm branch protection requires reviewed changes and passing checks, and restrict who can push or change settings.
3. In account security settings, verify MFA/passkeys, review active sessions and authorized OAuth/GitHub Apps, and revoke credentials you do not recognize.
4. Enable and review code scanning and secret scanning; rotate any credential if exposure is suspected.

**Conclusion:** The available evidence supports that the owner account had administrative access and was the only listed collaborator. It cannot prove that the repository or owner account is completely safe or exclusively under the owner's control.