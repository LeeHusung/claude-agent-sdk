import assert from "node:assert/strict";
import test from "node:test";

import { formatStreamMessage } from "../src/format.js";

test("formatStreamMessage는 assistant 텍스트를 그대로 출력한다", () => {
  const output = formatStreamMessage({
    type: "assistant",
    message: {
      content: [{ type: "text", text: "브리프를 작성하겠습니다." }]
    }
  } as Record<string, unknown>);

  assert.equal(output, "브리프를 작성하겠습니다.");
});

test("formatStreamMessage는 MCP 툴 호출을 읽기 쉬운 로그로 바꾼다", () => {
  const output = formatStreamMessage({
    type: "assistant",
    message: {
      content: [{ type: "tool_use", name: "mcp__brief_writer__save_brief" }]
    }
  } as Record<string, unknown>);

  assert.equal(output, "[tool] mcp__brief_writer__save_brief");
});

test("formatStreamMessage는 성공 결과를 완료 로그로 바꾼다", () => {
  const output = formatStreamMessage({
    type: "result",
    subtype: "success",
    result: "완료"
  } as Record<string, unknown>);

  assert.equal(output, "[done] 완료");
});
