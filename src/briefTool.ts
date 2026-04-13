import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { createSdkMcpServer, tool } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";

const DEFAULT_RELATIVE_OUTPUT_PATH = "output/brief.md";

export async function saveBriefToFile(
  markdown: string,
  outputPath: string
): Promise<string> {
  const resolvedPath = path.resolve(outputPath);
  await mkdir(path.dirname(resolvedPath), { recursive: true });
  await writeFile(resolvedPath, markdown, "utf8");
  return resolvedPath;
}

export function createBriefMcpServer(baseDir: string = process.cwd()) {
  const saveBriefTool = tool(
    "save_brief",
    "완성된 제품 브리프 markdown을 로컬 파일에 저장합니다.",
    {
      markdown: z.string().min(1),
      relativeOutputPath: z.string().default(DEFAULT_RELATIVE_OUTPUT_PATH)
    },
    async ({ markdown, relativeOutputPath }) => {
      try {
        const savedPath = await saveBriefToFile(
          markdown,
          path.resolve(baseDir, relativeOutputPath)
        );

        return {
          content: [
            {
              type: "text" as const,
              text: `브리프를 저장했습니다: ${savedPath}`
            }
          ]
        };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "알 수 없는 저장 오류";

        return {
          content: [
            {
              type: "text" as const,
              text: `브리프 저장에 실패했습니다: ${message}`
            }
          ],
          isError: true
        };
      }
    }
  );

  return createSdkMcpServer({
    name: "brief_writer",
    version: "1.0.0",
    tools: [saveBriefTool]
  });
}

export const BRIEF_TOOL_NAME = "mcp__brief_writer__save_brief";
