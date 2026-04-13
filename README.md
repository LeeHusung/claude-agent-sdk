# Claude Agent SDK Idea Brief CLI

Claude Agent SDK를 사용해서 한 줄 아이디어를 한국어 제품 브리프로 바꾸는 간단한 TypeScript CLI 예제입니다.

## 하는 일

- 커맨드라인으로 받은 아이디어를 Claude에 전달합니다.
- Claude가 한국어 제품 브리프를 작성합니다.
- 인프로세스 MCP 툴 `save_brief`를 호출해 `output/brief.md`에 저장합니다.

## 설치

```bash
npm install
```

## 환경 변수

프로젝트 루트에 `.env` 파일을 만들고 아래처럼 넣으면 앱이 시작할 때 자동으로 읽습니다.

```dotenv
ANTHROPIC_API_KEY=your-anthropic-api-key
```

`.env.example`을 복사해서 시작해도 됩니다.

PowerShell에서 직접 넣어도 동작합니다.

```powershell
$env:ANTHROPIC_API_KEY="your-api-key"
```

## 실행

```bash
npm run dev -- "AI 여행 일정 코치"
```

정상 실행되면 콘솔에 스트리밍 로그가 보이고, 최종 브리프는 `output/brief.md`에 저장됩니다.

## 참고

- 내장 Claude Code 툴은 비활성화하고 커스텀 MCP 툴만 허용했습니다.
- 예제의 핵심은 `query()` 호출과 `createSdkMcpServer()` 기반 커스텀 툴 연결입니다.
