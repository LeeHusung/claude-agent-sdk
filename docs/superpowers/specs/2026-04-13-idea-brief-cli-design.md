# Claude Agent SDK Idea Brief CLI Design

## 목표

Claude Agent SDK를 사용하는 가장 작은 실전 예제로, 사용자가 한 줄 아이디어를 입력하면 Claude가 한국어 제품 브리프를 생성하고 `output/brief.md`에 저장하는 CLI를 만든다.

## 범위

- TypeScript 기반 Node.js CLI
- 입력: 커맨드라인 인자로 받은 아이디어 문장
- 출력:
  - 콘솔에 Claude 응답 스트리밍
  - MCP 커스텀 툴을 통한 `output/brief.md` 저장
- 환경 변수 `ANTHROPIC_API_KEY` 필수

## 아키텍처

앱은 `query()`로 Claude Agent SDK를 실행한다. Claude에는 내장 툴을 노출하지 않고, 인프로세스 MCP 서버에 등록한 `save_brief` 툴만 허용한다. 이렇게 하면 예제가 "에이전트 + 커스텀 툴" 조합을 분명하게 보여주면서도 동작 범위를 작게 유지할 수 있다.

`save_brief` 툴은 Markdown 본문을 받아 `output/brief.md`를 UTF-8로 저장하고, 저장 경로를 텍스트로 반환한다. CLI는 실행 중 초기화 상태, 툴 호출, 최종 결과를 읽기 쉬운 형태로 출력한다.

## 주요 컴포넌트

- `src/index.ts`
  - 인자 파싱
  - 환경 변수 검증
  - Claude 프롬프트 조합
  - SDK 스트림 메시지 출력
- `src/briefTool.ts`
  - `save_brief` MCP 툴 정의
  - 출력 디렉터리 생성 및 Markdown 저장
- `src/prompt.ts`
  - Claude에 줄 지시문과 브리프 형식 정의
- `src/format.ts`
  - SDK 메시지에서 사람이 읽을 출력만 추려 로그 포맷팅

## 데이터 흐름

1. 사용자가 CLI에 아이디어 문자열을 전달한다.
2. 앱이 한국어 브리프 생성 프롬프트를 구성한다.
3. Claude가 응답을 생성하고, 최종 Markdown을 `save_brief` 툴에 전달한다.
4. 툴이 `output/brief.md`를 저장한다.
5. 앱이 콘솔에 결과 요약과 저장 위치를 출력한다.

## 오류 처리

- API 키 누락: 즉시 종료하고 설정 방법을 안내
- 아이디어 인자 누락: 사용 예시 출력 후 종료
- 툴 저장 실패: MCP 툴에서 `isError: true`로 반환해서 Claude가 실패를 인지하게 함
- SDK 실행 실패: 예외를 잡아 비정상 종료 코드 반환

## 테스트 전략

- 단위 테스트:
  - 아이디어 인자 파싱
  - 프롬프트 문자열 구성
  - Markdown 저장 함수
  - SDK 메시지 포맷터
- 통합 성격 테스트:
  - MCP 서버 옵션과 허용 툴 이름이 기대값과 맞는지 검증

## 제약 및 메모

- 현재 워크스페이스는 Git 저장소가 아니므로 스펙 커밋 단계는 생략한다.
- 실제 API 호출 테스트는 로컬 환경에 `ANTHROPIC_API_KEY`가 있어야 한다.
