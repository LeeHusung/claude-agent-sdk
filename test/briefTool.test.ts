import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { saveBriefToFile } from "../src/briefTool.js";

test("saveBriefToFile는 markdown 파일을 저장하고 경로를 반환한다", async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "brief-tool-"));
  const outputPath = path.join(tempDir, "brief.md");
  const markdown = "# 제목\n\n간단한 설명";

  const savedPath = await saveBriefToFile(markdown, outputPath);
  const savedContent = await readFile(savedPath, "utf8");

  assert.equal(savedPath, outputPath);
  assert.equal(savedContent, markdown);
});
