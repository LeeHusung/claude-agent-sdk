# Idea Brief CLI Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Claude Agent SDK로 아이디어를 한국어 제품 브리프로 생성하고 로컬 Markdown 파일로 저장하는 최소 CLI를 만든다.

**Architecture:** Node.js TypeScript CLI가 `query()`로 Claude를 호출하고, 인프로세스 MCP 서버의 `save_brief` 툴만 Claude에 노출한다. 테스트는 Node 내장 테스트 러너와 타입 체크로 구성해 의존성을 최소화한다.

**Tech Stack:** TypeScript, Node.js 20+, `@anthropic-ai/claude-agent-sdk`, `zod`, `tsx`, Node test runner

---

## Chunk 1: 프로젝트 골격과 RED 테스트

### Task 1: 기본 프로젝트 파일 추가

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `.gitignore`

- [ ] **Step 1: 실행/테스트 스크립트가 포함된 프로젝트 메타데이터를 작성한다**
- [ ] **Step 2: TypeScript 컴파일 옵션을 작성한다**
- [ ] **Step 3: 출력물과 로컬 비밀값이 무시되도록 `.gitignore`를 작성한다**

### Task 2: 실패하는 테스트 추가

**Files:**
- Create: `test/briefTool.test.ts`
- Create: `test/prompt.test.ts`
- Create: `test/format.test.ts`

- [ ] **Step 1: 브리프 저장 함수의 기대 동작을 테스트로 먼저 작성한다**
- [ ] **Step 2: 프롬프트 생성 함수의 포함 문구를 검증하는 테스트를 작성한다**
- [ ] **Step 3: 메시지 포맷터의 출력 규칙을 검증하는 테스트를 작성한다**
- [ ] **Step 4: `npm test`를 실행해 실패를 확인한다**

## Chunk 2: GREEN 구현

### Task 3: 저장 툴과 순수 함수 구현

**Files:**
- Create: `src/briefTool.ts`
- Create: `src/prompt.ts`
- Create: `src/format.ts`

- [ ] **Step 1: 테스트를 통과시키는 최소한의 `saveBriefToFile` 함수를 구현한다**
- [ ] **Step 2: 테스트를 통과시키는 프롬프트 생성 함수를 구현한다**
- [ ] **Step 3: 테스트를 통과시키는 메시지 포맷터를 구현한다**
- [ ] **Step 4: `npm test`를 실행해 녹색 상태를 확인한다**

### Task 4: Claude Agent SDK CLI 구현

**Files:**
- Create: `src/index.ts`

- [ ] **Step 1: 커맨드라인 인자와 환경 변수를 검증하는 진입점을 작성한다**
- [ ] **Step 2: 인프로세스 MCP 서버와 허용 툴 설정을 구성한다**
- [ ] **Step 3: `query()` 스트림을 순회하며 읽기 쉬운 로그를 출력한다**
- [ ] **Step 4: 예외를 처리하고 종료 코드를 설정한다**

## Chunk 3: 문서와 검증

### Task 5: 사용 문서 작성

**Files:**
- Create: `README.md`

- [ ] **Step 1: 설치 방법과 환경 변수 설정 방법을 문서화한다**
- [ ] **Step 2: 실행 예시와 출력 파일 위치를 문서화한다**
- [ ] **Step 3: Claude Agent SDK와 MCP 툴 데모라는 점을 명시한다**

### Task 6: 최종 검증

**Files:**
- Verify: `package.json`
- Verify: `src/*.ts`
- Verify: `test/*.ts`

- [ ] **Step 1: `npm install`을 실행한다**
- [ ] **Step 2: `npm test`를 실행한다**
- [ ] **Step 3: `npm run typecheck`를 실행한다**
- [ ] **Step 4: API 키가 있으면 샘플 프롬프트로 `npm run dev -- "AI 여행 일정 코치"`를 실행한다**
- [ ] **Step 5: 검증 결과와 남은 제약을 보고한다**

Plan complete and saved to `docs/superpowers/plans/2026-04-13-idea-brief-cli.md`. Ready to execute.
