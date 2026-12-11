import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { intakeFacts, intakeSlot } from "./workspace-intake.mjs";

const read = (path) =>
  readFileSync(new URL("../../" + path, import.meta.url), "utf8");
export const policyBytes = read(
  ".github/dependency-automation/canonical-intake.json",
);
export const policy = JSON.parse(policyBytes);
const fixture = (name) =>
  JSON.parse(
    gunzipSync(
      readFileSync(
        new URL("../fixtures/" + name + "-intake.json.gz", import.meta.url),
      ),
    ),
  );
export const actual = fixture("workspace");
export const documents = (files) =>
  Object.fromEntries(
    policy.chapters.map((path) => [
      path,
      "# Contract\n\n" + intakeSlot(policy, intakeFacts(policy, files)) + "\n",
    ]),
  );
export function data() {
  const before = structuredClone(actual.before),
    files = structuredClone(actual.after);
  return {
    policyBytes,
    basePolicyBytes: policyBytes,
    before,
    files,
    documents: documents(files),
    baseDocuments: documents(before),
    changedFiles: ["package.json", "pnpm-lock.yaml", ...policy.chapters],
  };
}
export const sdk = "@lapismd/spec-validator";
