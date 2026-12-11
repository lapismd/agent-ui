# Dependency contract policy

Routine version bumps and lockfile refreshes use the shared content-based policy
for every author on PRs and main. Existing managed slots now describe the
contract, while source manifests and lockfiles remain the current-version and
integrity authority. Every existing registry, peer, source-policy, immutable
package, transition and functional gate remains active.

The exact new real-SDK fixture fails before the change because it requires
repeated canonical coordinates. Fresh Linux Docker verification follows in this
change. The source graph is preserved for this contract migration; released
validator adoption is a separate dependency-only change.

Fresh Linux Docker validation passes: 93 Node governance/intake cases, 239 unit
tests, and complete routed spec checks. Narrowing the combined test lane to
script paths first left Vitest with no selected files; the unfiltered lane then
passed completely. No assertions or selection policy changed.

Hosted Quality found one over-budget test file. Extracted the unchanged shared registry fixture and contract regression into bounded files; the exact intake/contract suite and architecture budget check pass. Native macOS consumed-version fixtures retain their non-regular-path failure; complete Linux CI remains required.
