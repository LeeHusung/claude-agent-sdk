import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function stripWrappingQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  return value;
}

function parseDotenv(content: string): Record<string, string> {
  const normalized = content.replace(/^\uFEFF/, "");
  const entries: Record<string, string> = {};

  for (const rawLine of normalized.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf("=");
    if (separatorIndex <= 0) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1).trim();
    entries[key] = stripWrappingQuotes(value);
  }

  return entries;
}

export function loadProjectEnvFile(
  envFilePath: string = path.resolve(process.cwd(), ".env")
): boolean {
  if (!existsSync(envFilePath)) {
    return false;
  }

  const parsed = parseDotenv(readFileSync(envFilePath, "utf8"));

  for (const [key, value] of Object.entries(parsed)) {
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }

  return true;
}
