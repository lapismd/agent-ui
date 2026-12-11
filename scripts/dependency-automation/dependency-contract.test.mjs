import assert from "node:assert/strict";
import test from "node:test";
import { verifyIntake } from "./workspace-intake.mjs";
import { data, policy, sdk } from "./workspace-intake-fixture.mjs";

test("contract-only slots verify a real SDK patch without rewriting canonical versions", () => {
  const d = data();
  const contract =
    "Dependency versions and integrity are verified from manifests and lockfiles.\nRoutine version updates do not require changes to this specification contract.";
  for (const path of policy.chapters) {
    const text = `# Contract\n\n<!-- dependency-intake:${policy.slot}:start -->\n\n${contract}\n\n<!-- dependency-intake:${policy.slot}:end -->\n`;
    d.baseDocuments[path] = text;
    d.documents[path] = text;
  }
  const saved = structuredClone(d.documents);
  const facts = verifyIntake(d);
  assert.equal(
    facts.manifests["package.json"].devDependencies[sdk].version,
    "0.2.1",
  );
  assert.deepEqual(d.documents, saved);
});
