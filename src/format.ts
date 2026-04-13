import type { SDKMessage } from "@anthropic-ai/claude-agent-sdk";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function formatAssistantMessage(message: Record<string, unknown>): string | null {
  const payload = message.message;
  if (!isRecord(payload)) {
    return null;
  }

  const content = payload.content;
  if (!Array.isArray(content)) {
    return null;
  }

  const textParts: string[] = [];

  for (const block of content) {
    if (!isRecord(block) || typeof block.type !== "string") {
      continue;
    }

    if (block.type === "text" && typeof block.text === "string") {
      textParts.push(block.text);
    }

    if (block.type === "tool_use" && typeof block.name === "string") {
      return `[tool] ${block.name}`;
    }
  }

  const joined = textParts.join("\n").trim();
  return joined.length > 0 ? joined : null;
}

function formatSystemMessage(message: Record<string, unknown>): string | null {
  if (message.subtype !== "init") {
    return null;
  }

  const servers = Array.isArray(message.mcp_servers) ? message.mcp_servers : [];
  if (servers.length === 0) {
    return "[init] MCP 서버 없음";
  }

  const labels = servers
    .filter(isRecord)
    .map((server) => {
      const name = typeof server.name === "string" ? server.name : "unknown";
      const status =
        typeof server.status === "string" ? server.status : "unknown";
      return `${name}(${status})`;
    });

  return `[init] ${labels.join(", ")}`;
}

function formatResultMessage(message: Record<string, unknown>): string | null {
  if (message.subtype === "success" && typeof message.result === "string") {
    return `[done] ${message.result}`;
  }

  if (typeof message.subtype === "string") {
    return `[error] ${message.subtype}`;
  }

  return null;
}

export function formatStreamMessage(message: SDKMessage | Record<string, unknown>) {
  if (!isRecord(message) || typeof message.type !== "string") {
    return null;
  }

  switch (message.type) {
    case "assistant":
      return formatAssistantMessage(message);
    case "system":
      return formatSystemMessage(message);
    case "result":
      return formatResultMessage(message);
    default:
      return null;
  }
}
