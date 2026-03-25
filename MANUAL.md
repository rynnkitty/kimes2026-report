# MANUAL.md — Claude Code 실행 매뉴얼

> 아래 프롬프트를 **순서대로** Claude Code에 입력하면 프로젝트가 완성됩니다.
> 각 단계가 끝나면 오류 없이 동작하는지 확인 후 다음 단계로 진행하세요.

---

## 사전 준비

1. 빈 폴더를 만들고 VSCode로 엽니다
2. Claude Code를 실행합니다
3. 프로젝트 루트에 다음 파일들을 저장합니다:
   - `PRD.md` — 프로젝트 기획서
   - `CLAUDE.md` — AI 컨텍스트 파일
   - `PROGRESS.md` — 개발 진행 기록
   - `README.md` — 프로젝트 설명

---

## Step 1: 프로젝트 초기화

```
이 프로젝트의 CLAUDE.md와 PRD.md를 읽고 프로젝트를 초기화해.

1. Vite + React + TypeScript 프로젝트를 생성해 (npm create vite@latest . -- --template react-ts)
2. 필요한 패키지를 설치해:
   - tailwindcss @tailwindcss/vite (TailwindCSS v4)
   - framer-motion
   - lucide-react
3. TailwindCSS를 설정해 (v4 방식: vite.config.ts에 @tailwindcss/vite 플러그인 추가, index.css에 @import "tailwindcss" 추가)
4. vite.config.ts에 base: '/kimes2026-report/' 설정해
5. index.html에 Pretendard 폰트 CDN을 추가해:
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />
6. index.css에 글로벌 스타일을 설정해:
   - body 배경: #111827, 텍스트: #f1f5f9
   - font-family: 'Pretendard Variable', 'Pretendard', sans-serif
   - 스크롤 동작: smooth
7. src/data/, src/components/, src/hooks/ 디렉토리를 생성해
8. .github/workflows/deploy.yml 파일을 PRD.md의 GitHub Actions 워크플로 내용으로 생성해
9. 기본 App.tsx를 "KIMES 2026" 텍스트만 표시하는 것으로 수정해
10. npm run dev로 동작을 확인해

PROGRESS.md의 Phase 1 항목들을 완료 표시해.
```

---

## Step 2: 데이터 파일 작성

```
src/data/report-data.ts 파일을 작성해. 아래 KIMES2026.md의 전체 내용을 TypeScript 데이터로 변환해야 해.

### 포함할 데이터:
1. **히어로 정보**: 타이틀, 부제, 날짜, 장소, 행사명
2. **전체 분위기**: 핵심 화두 3개 (§1 내용)
3. **EMR 핵심 트렌드**: 키워드(Seamless + Typeless) + 4개 트렌드 항목 (§2 내용)
4. **경쟁사 데이터 4개**: 이지스헬스케어, 비트컴퓨터, 세나클, TNH — 각각 회사명/슬로건/설명/기능목록/비고 (§3 내용 전체)
5. **기타 AI 솔루션 6개**: 기업명/제품명/핵심내용 (§4 표 내용)
6. **경쟁사 비교표**: 9행×4열 데이터 (§5 표 내용)
7. **시사점 2개** (§6 내용)

### 타입 정의 필수:
- HeroData, OverviewPoint, TrendItem, CompanyData, CompanyFeature, OtherSolution, ComparisonRow, Insight
- 모든 타입을 export

### 주의사항:
- 원본 마크다운의 내용을 빠짐없이 포함할 것
- 이지스헬스케어 기능은 ①~⑥ 전부
- 비트컴퓨터 기능은 ①~⑥ 전부
- 세나클 기능은 ①~④ 전부 (네이버 인수 예상 변화 포함)
- TNH 기능은 ①~⑤ 전부
- 비교표의 ✅/❌ 및 텍스트 값 정확히 반영

### 원본 데이터 (KIMES2026.md):

"""
(여기에 KIMES2026.md 전체 내용을 붙여넣기)
"""

PROGRESS.md의 Phase 2 첫 번째 항목을 완료 표시해.
```

---

## Step 3: Hero + Overview 컴포넌트

```
PRD.md의 디자인 시스템과 섹션 명세를 참고해서 Hero와 Overview 컴포넌트를 만들어.

### Hero.tsx:
- 풀스크린 높이 (min-h-screen)
- 배경: 딥 네이비(#0a0f1c) 그라데이션 + 미세한 도트/그리드 패턴 (CSS로 구현)
- 중앙 정렬: "KIMES 2026" 대형 타이틀 (Plus Jakarta Sans 폰트, CDN 로드 필요)
- 서브타이틀: "EMR & 의료 AI 업계 동향 보고서"
- 뱃지 3개: "제41회 국제의료기기·병원설비전시회" / "서울 코엑스" / "2026.03.19–22"
- 하단 스크롤 유도: chevron-down 아이콘 bounce 애니메이션
- Framer Motion: 타이틀 → 서브타이틀 → 뱃지 순서로 stagger 페이드인

### Overview.tsx:
- 섹션 ID: "overview"
- 섹션 제목: "전체 분위기"
- 핵심 화두 강조: "AI를 얼마나 실용화했느냐" — 큰 인용 스타일
- 3개 포인트를 카드 그리드(3열, 모바일 1열)로 표시
- 각 카드: Lucide 아이콘 + 제목 + 설명
- Framer Motion: 스크롤 진입 시 카드별 stagger 페이드업

### 공통:
- report-data.ts에서 데이터 import
- 컴포넌트에 데이터 하드코딩 금지
- App.tsx에 두 컴포넌트를 순서대로 배치

빌드 오류 없이 동작하는지 확인하고, PROGRESS.md를 업데이트해.
```

---

## Step 4: CompanySection 컴포넌트 (경쟁사 4개)

```
경쟁사 섹션을 위한 재사용 가능한 CompanySection 컴포넌트를 만들어.

### CompanySection.tsx:
- Props: CompanyData 타입 (report-data.ts에서 import)
- 레이아웃:
  - 상단: 회사명(대형) + 부제 + 슬로건(이탤릭 or 인용 스타일)
  - 회사 설명 텍스트
  - 기능 목록: 카드 그리드 (lg:2열, md:1열)
    - 각 카드: 번호 뱃지(원형, 액센트 컬러) + 기능명(볼드) + 설명 bullet points
    - "차별점" 등 badge가 있으면 카드 상단에 뱃지 표시
  - 비고(note)가 있으면 하단에 하이라이트 박스(보더 좌측 액센트 + 배경)
- Framer Motion: 카드별 stagger 페이드업

### EMR 핵심 트렌드 섹션도 만들어 (Overview 아래에 위치):
- 섹션 ID: "trends"
- 키워드 뱃지: Seamless + Typeless 강조 (큰 텍스트 + 그라데이션 또는 글로우)
- 부제: "타이핑·입력 없이 진료 흐름이 끊기지 않는 AI 환경"
- 4개 트렌드 카드 그리드 (2×2, 모바일 1열)

### App.tsx 업데이트:
- Hero → Overview → Trends → 이지스 → 비트컴퓨터 → 세나클 → TNH 순서로 배치
- 각 경쟁사에 CompanyData를 props로 전달

빌드 확인 후 PROGRESS.md 업데이트.
```

---

## Step 5: 비교표 + 기타 솔루션 + 시사점

```
나머지 콘텐츠 컴포넌트들을 만들어.

### ComparisonTable.tsx:
- 섹션 ID: "comparison"
- 제목: "기능 관점 경쟁사 비교"
- 가로 스크롤 가능한 반응형 테이블
- 헤더: 기능 영역 / 이지스 / 비트컴퓨터 / 세나클 / TNH
- 셀 내용:
  - "✅"로 시작하면 → 초록 뱃지
  - "❌"이면 → 빨간/회색 뱃지
  - 텍스트가 있으면 → 텍스트 표시
- 짝수/홀수 행 배경 구분
- 데이터: report-data.ts에서 import

### OtherSolutions.tsx:
- 섹션 ID: "others"
- 제목: "기타 AI 솔루션"
- 6개 기업을 카드 그리드(lg:3열, md:2열, sm:1열)로 표시
- 카드: 기업명(볼드) + 제품명(액센트 컬러) + 핵심 내용

### Insights.tsx:
- 섹션 ID: "insights"
- 제목: "시사점"
- 2개 시사점을 큰 카드로 표시
- 카드: 번호 + 제목(볼드) + 설명
- 배경: 약간 다른 톤으로 구분 (bg-gradient 또는 다른 bg 색상)

### Footer.tsx:
- 작성일: 2026.03.24
- 간단한 출처 텍스트
- 구분선 + 하단 패딩

App.tsx에 모든 컴포넌트를 순서대로 배치. 빌드 확인.
```

---

## Step 6: 네비게이션 & 스크롤

```
사이드바 네비게이션과 스크롤 관련 기능을 구현해.

### useScrollSpy.ts:
- 섹션 ID 배열을 받아 현재 뷰포트에 보이는 섹션 ID를 반환하는 커스텀 훅
- IntersectionObserver 사용
- threshold: 0.3 정도

### Sidebar.tsx (데스크톱):
- lg 이상에서만 표시 (hidden lg:block)
- 화면 좌측 고정 (fixed)
- 섹션 목록 (네비 아이템):
  - 전체 분위기, EMR 트렌드, 이지스, 비트컴퓨터, 세나클, TNH, 기타 솔루션, 비교표, 시사점
- 현재 활성 섹션 하이라이트 (인디케이터 바 + 텍스트 색상 변경)
- 클릭 시 해당 섹션으로 스무스 스크롤
- 배경: 반투명 + backdrop-blur

### MobileNav.tsx (모바일):
- lg 미만에서만 표시 (block lg:hidden)
- 화면 하단 고정 또는 상단 햄버거 메뉴
- 열었을 때 섹션 목록 표시
- 현재 섹션 표시

### ScrollToTop.tsx:
- 스크롤이 일정 이상 내려가면 우하단에 표시
- 클릭 시 맨 위로 스무스 스크롤
- Framer Motion 페이드인/아웃

### App.tsx 최종 조립:
- Sidebar, MobileNav를 레이아웃에 추가
- 본문 영역에 lg:ml-64 등 사이드바 공간 확보
- 전체 빌드 테스트 (npm run build) 성공 확인

PROGRESS.md 전체 업데이트.
```

---

## Step 7: 최종 점검 & 빌드

```
최종 점검을 해줘.

1. npm run build가 오류 없이 성공하는지 확인
2. 모든 TypeScript 타입 오류 해결
3. 콘솔에 console.log나 warning이 없는지 확인
4. 반응형 확인:
   - 모바일(375px): 1열 레이아웃, MobileNav 표시, Sidebar 숨김
   - 태블릿(768px): 적절한 그리드
   - 데스크톱(1280px): Sidebar 표시, 2열 카드 그리드
5. 모든 섹션 간 스크롤 네비게이션 동작 확인
6. 스크롤 애니메이션 동작 확인
7. 비교표 모바일 가로 스크롤 동작 확인
8. README.md가 정확한지 확인
9. PROGRESS.md의 모든 항목을 [x]로 업데이트

문제가 있으면 수정하고, 최종 빌드 성공을 확인해.
```

---

## Step 8: 배포 (수동 작업 + Claude Code)

```
배포를 위한 Git 설정을 해줘.

1. git init
2. .gitignore 파일 확인 (node_modules, dist 등 제외)
3. git add -A
4. git commit -m "feat: KIMES 2026 EMR 동향 보고서 웹페이지 초기 버전"

이후 아래는 내가 수동으로 진행할게:
- GitHub에 'kimes2026-report' 리포지토리 생성
- git remote add origin https://github.com/<username>/kimes2026-report.git
- git push -u origin main
- GitHub Settings → Pages → Source: GitHub Actions
```

---

## 트러블슈팅 가이드

| 문제 | 해결 방법 |
|------|-----------|
| `npm run build` 실패 | TypeScript 타입 오류 확인, `any` 대신 정확한 타입 사용 |
| TailwindCSS 스타일 미적용 | tailwind.config.ts의 content 경로 확인, v4인 경우 @tailwindcss/vite 플러그인 확인 |
| GitHub Pages 404 | vite.config.ts의 `base` 값이 리포지토리명과 일치하는지 확인 |
| 폰트 미로드 | CDN 링크가 index.html <head>에 있는지 확인 |
| 프레이머 모션 오류 | framer-motion 버전 호환성 확인 (React 18과 호환되는 v10+) |
| 배포 후 빈 페이지 | 브라우저 캐시 삭제, GitHub Actions 로그 확인 |
