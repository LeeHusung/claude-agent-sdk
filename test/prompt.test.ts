import assert from "node:assert/strict";
import test from "node:test";

import { buildBriefPrompt } from "../src/prompt.js";

test("buildBriefPrompt는 아이디어와 저장 지시를 포함한다", () => {
  const prompt = buildBriefPrompt("AI 여행 일정 코치");

  assert.match(prompt, /AI 여행 일정 코치/);
  assert.match(prompt, /한국어로 작성/);
  assert.match(prompt, /save_brief 툴을 정확히 한 번 호출/);
  assert.match(prompt, /## 서비스 이름/);
});
