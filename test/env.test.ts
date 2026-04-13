import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { loadProjectEnvFile } from "../src/env.js";

test(".env 파일이 있으면 ANTHROPIC_API_KEY를 process.env에 로드한다", async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "idea-brief-env-"));
  const envPath = path.join(tempDir, ".env");
  const originalValue = process.env.ANTHROPIC_API_KEY;

  delete process.env.ANTHROPIC_API_KEY;
  await writeFile(envPath, "ANTHROPIC_API_KEY=test-key-from-env\n", "utf8");

  const loaded = loadProjectEnvFile(envPath);

  assert.equal(loaded, true);
  assert.equal(process.env.ANTHROPIC_API_KEY, "test-key-from-env");

  if (originalValue === undefined) {
    delete process.env.ANTHROPIC_API_KEY;
  } else {
    process.env.ANTHROPIC_API_KEY = originalValue;
  }
});

test("UTF-8 BOM이 있는 .env 파일도 로드한다", async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "idea-brief-env-bom-"));
  const envPath = path.join(tempDir, ".env");
  const originalValue = process.env.ANTHROPIC_API_KEY;

  delete process.env.ANTHROPIC_API_KEY;
  await writeFile(
    envPath,
    "\uFEFFANTHROPIC_API_KEY=test-key-from-bom-env\n",
    "utf8"
  );

  const loaded = loadProjectEnvFile(envPath);

  assert.equal(loaded, true);
  assert.equal(process.env.ANTHROPIC_API_KEY, "test-key-from-bom-env");

  if (originalValue === undefined) {
    delete process.env.ANTHROPIC_API_KEY;
  } else {
    process.env.ANTHROPIC_API_KEY = originalValue;
  }
});
