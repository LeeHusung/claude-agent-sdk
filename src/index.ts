import { query, type Options } from "@anthropic-ai/claude-agent-sdk";

import { BRIEF_TOOL_NAME, createBriefMcpServer } from "./briefTool.js";
import { loadProjectEnvFile } from "./env.js";
import { formatStreamMessage } from "./format.js";
import { buildBriefPrompt } from "./prompt.js";

function getIdeaFromArgv(argv: string[]): string {
  return argv.slice(2).join(" ").trim();
}

function validateEnvironment(idea: string): boolean {
  if (!idea) {
    console.error('사용법: npm run dev -- "만들고 싶은 아이디어"');
    return false;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error(
      "ANTHROPIC_API_KEY가 필요합니다. 프로젝트 루트의 .env 파일이나 현재 셸 환경 변수에 설정하세요."
    );
    return false;
  }

  return true;
}

async function main() {
  loadProjectEnvFile();

  const idea = getIdeaFromArgv(process.argv);
  if (!validateEnvironment(idea)) {
    process.exitCode = 1;
    return;
  }

  const options: Options = {
    cwd: process.cwd(),
    permissionMode: "dontAsk",
    tools: [],
    allowedTools: [BRIEF_TOOL_NAME],
    mcpServers: {
      brief_writer: createBriefMcpServer(process.cwd())
    },
    maxTurns: 4
  };

  const prompt = buildBriefPrompt(idea);

  try {
    for await (const message of query({ prompt, options })) {
      const formatted = formatStreamMessage(message);
      if (formatted) {
        console.log(formatted);
      }
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "알 수 없는 실행 오류";
    console.error(`[fatal] ${message}`);
    process.exitCode = 1;
  }
}

await main();
