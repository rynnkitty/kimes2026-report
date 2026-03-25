# KIMES 2026 EMR & 의료 AI 동향 보고서

> 제41회 국제의료기기·병원설비전시회(KIMES 2026)에서 수집한 EMR & 의료 AI 업계 동향을 정리한 웹 보고서입니다.

## 기술 스택

- React 18 + TypeScript
- Vite
- TailwindCSS
- Framer Motion
- GitHub Pages

## 개발

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # 프로덕션 빌드
npm run preview   # 빌드 결과 미리보기
```

## 배포

`main` 브랜치에 push하면 GitHub Actions가 자동으로 GitHub Pages에 배포합니다.

## 프로젝트 구조

```
src/
├── data/report-data.ts     # 보고서 전체 콘텐츠 데이터
├── components/             # UI 컴포넌트 (11개)
├── hooks/                  # 커스텀 훅
├── App.tsx                 # 메인 레이아웃
└── main.tsx                # 엔트리포인트
```
