# CLAUDE.md — AI 컨텍스트 파일

> 이 파일은 Claude Code가 프로젝트를 이해하고 즉시 코드를 작성하기 위한 컨텍스트입니다.

## 프로젝트 요약
KIMES 2026 EMR & 의료 AI 업계 동향 보고서를 단일 페이지 웹사이트로 제작. React + Vite + TailwindCSS + Framer Motion. GitHub Pages 배포.

## 핵심 원칙
1. **모든 콘텐츠 데이터는 `src/data/report-data.ts`에 집중** — 컴포넌트에 하드코딩 금지
2. **컴포넌트는 렌더링만** — 데이터 import → props 전달 → 표시
3. **다크 테마 기반** — 딥 네이비/다크그레이 배경, 밝은 텍스트
4. **한글 폰트 Pretendard** — CDN으로 로드
5. **Framer Motion** — 모든 섹션 스크롤 진입 애니메이션
6. **반응형 필수** — 모바일 퍼스트, lg 이상에서 사이드바 네비게이션

## 기술 스택
- React 18 + TypeScript
- Vite (base: '/kimes2026-report/')
- TailwindCSS v3
- Framer Motion
- Lucide React
- GitHub Pages + GitHub Actions

## 디렉토리 규칙
```
src/data/          → 보고서 콘텐츠 데이터 (1개 파일)
src/components/    → UI 컴포넌트 (10개)
src/hooks/         → 커스텀 훅 (1개)
```

## 코드 컨벤션
- TypeScript strict 모드
- 컴포넌트: PascalCase.tsx, export default 사용
- 함수/변수: camelCase
- 상수: UPPER_SNAKE_CASE
- TailwindCSS 유틸리티 클래스 사용, 인라인 스타일 최소화
- 컴포넌트당 100줄 이내 권장, 초과 시 서브 컴포넌트로 분리

## 금지 사항
- 컴포넌트에 데이터 하드코딩
- `any` 타입 사용
- 인라인 style 속성 (Framer Motion animate 제외)
- console.log 잔류

## 커밋 컨벤션
```
<타입>: <변경 내용 요약>
```
타입: feat / fix / refactor / style / docs / chore

## 주요 문서
| 문서 | 경로 | 설명 |
|------|------|------|
| PRD | `PRD.md` | 프로젝트 기획서, 섹션 명세, 디자인 시스템 |
| 매뉴얼 | `MANUAL.md` | Claude Code 순차 실행 프롬프트 |
| 진행 기록 | `PROGRESS.md` | 개발 진행 체크리스트 |
| README | `README.md` | 프로젝트 설명 |
