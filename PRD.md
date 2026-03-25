# KIMES 2026 EMR & 의료 AI 동향 보고서 — 웹페이지 프로젝트 기획서

> **목적**: KIMES 2026 전시회에서 수집한 EMR & 의료 AI 업계 동향을 시각적으로 우수한 단일 페이지 웹사이트로 제작하여 GitHub Pages로 배포한다.
> **구현 도구**: VSCode + Claude Code
> **배포**: GitHub Actions → GitHub Pages

---

## 1. 프로젝트 개요

### 1.1 프로젝트명
**KIMES 2026 EMR & 의료 AI 업계 동향 보고서 웹페이지**

### 1.2 목표
- KIMES2026.md 문서의 내용을 **가시성·가독성이 뛰어난 반응형 단일 페이지(SPA)** 웹사이트로 제작
- GitHub Pages를 통해 정적 사이트로 배포
- 모바일/태블릿/데스크톱 모든 환경에서 최적 표시

### 1.3 참고 사이트
- https://yujeongss.github.io/kimes/
- 위 사이트의 구조(히어로 → 개요 → 기업별 섹션 → 트렌드 → 시사점)와 시각적 품질을 벤치마크

### 1.4 기술 스택

| 분류 | 기술 | 이유 |
|------|------|------|
| 빌드 도구 | Vite | 빠른 빌드, 정적 사이트 최적화 |
| 프레임워크 | React 18 + TypeScript | 컴포넌트 기반 구조, 타입 안전성 |
| 스타일링 | TailwindCSS v3 | 유틸리티 CSS, 반응형 용이 |
| 애니메이션 | Framer Motion | 스크롤 기반 애니메이션, 페이드인 |
| 아이콘 | Lucide React | 경량 SVG 아이콘 |
| 배포 | GitHub Pages + GitHub Actions | 무료 정적 호스팅, 자동 배포 |

### 1.5 디렉토리 구조

```
kimes2026-report/
├── public/
│   └── favicon.ico
├── src/
│   ├── App.tsx                  # 메인 앱 (전체 레이아웃)
│   ├── main.tsx                 # 엔트리포인트
│   ├── index.css                # Tailwind 글로벌 스타일
│   ├── data/
│   │   └── report-data.ts       # 보고서 전체 데이터 (타입 + 상수)
│   ├── components/
│   │   ├── Hero.tsx             # 히어로 섹션 (타이틀, 날짜, CTA)
│   │   ├── Overview.tsx         # 전체 분위기 + 핵심 트렌드 요약
│   │   ├── CompanySection.tsx   # 개별 경쟁사 카드 (재사용 컴포넌트)
│   │   ├── ComparisonTable.tsx  # 기능 관점 경쟁사 비교표
│   │   ├── OtherSolutions.tsx   # 기타 AI 솔루션 섹션
│   │   ├── Insights.tsx         # 시사점 섹션
│   │   ├── Sidebar.tsx          # 사이드 네비게이션 (데스크톱)
│   │   ├── MobileNav.tsx        # 모바일 네비게이션 (하단 또는 햄버거)
│   │   ├── ScrollToTop.tsx      # 맨 위로 이동 버튼
│   │   └── Footer.tsx           # 푸터 (작성일, 출처)
│   └── hooks/
│       └── useScrollSpy.ts      # 스크롤 위치 감지 훅 (네비 활성화)
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions 배포 워크플로
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── postcss.config.js
├── package.json
├── CLAUDE.md                    # AI 컨텍스트 파일
├── PROGRESS.md                  # 개발 진행 기록
└── README.md                    # 프로젝트 설명
```

---

## 2. 페이지 구조 & 콘텐츠 매핑

전체 구조는 **단일 페이지 스크롤** 형태. 좌측 사이드바(데스크톱) 또는 하단 네비(모바일)로 섹션 간 이동.

### 2.1 섹션 구성

| # | 섹션 ID | 섹션명 | 원본 데이터 매핑 |
|---|---------|--------|------------------|
| 1 | `hero` | 히어로 | 타이틀, 부제, 날짜, 장소 |
| 2 | `overview` | 전체 분위기 | §1. 전체 분위기 |
| 3 | `trends` | EMR 핵심 트렌드 | §2. EMR 업계 핵심 트렌드 (키워드, 표) |
| 4 | `egis` | 이지스헬스케어 | §3. 이지스헬스케어 (6개 기능) |
| 5 | `bitcomputer` | 비트컴퓨터 | §3. 비트컴퓨터 (6개 기능) |
| 6 | `senakel` | 세나클(오름차트) | §3. 세나클 (4개 기능 + 네이버 인수) |
| 7 | `tnh` | TNH(베가스CRM) | §3. TNH (5개 기능) |
| 8 | `others` | 기타 AI 솔루션 | §4. 기타 AI 솔루션 (6개 기업) |
| 9 | `comparison` | 경쟁사 비교 | §5. 기능 관점 경쟁사 비교표 |
| 10 | `insights` | 시사점 | §6. 시사점 |

### 2.2 각 섹션 상세 명세

#### Hero 섹션
- **배경**: 다크 그라데이션 (딥네이비 → 다크블루) + 미세한 그리드/도트 패턴
- **타이틀**: "KIMES 2026" (대형 볼드) + "EMR & 의료 AI 업계 동향 보고서" (서브)
- **메타 정보**: 뱃지 형태로 "제41회 국제의료기기·병원설비전시회" / "서울 코엑스" / "2026.03.19–22"
- **CTA**: 아래로 스크롤 유도 애니메이션 (chevron down bounce)
- **참고**: 참고 사이트의 히어로 섹션처럼 풀스크린, 임팩트 있는 첫인상

#### Overview 섹션
- 핵심 화두 강조 카드: "AI를 얼마나 실용화했느냐"
- 3개 핵심 포인트를 아이콘 + 텍스트 카드로 배치
  1. EMR → AI 통합 진료 플랫폼 전환
  2. 클라우드 네이티브(SaaS) 전환 가속
  3. 개념 제시 → 실제 출시 단계 전환

#### EMR 핵심 트렌드 섹션
- 키워드 뱃지: `Seamless` + `Typeless` 강조
- 4개 트렌드를 카드 그리드로 표시 (AI Voice EMR, AI 문진, AI 청구·인사이트, 클라우드 전환)
- 각 카드: 아이콘 + 제목 + 설명 1~2줄

#### 경쟁사 섹션 (×4, CompanySection 컴포넌트 재사용)
- **구조**: 회사명 + 슬로건 헤더 → 핵심 기능 카드 리스트 (accordion 또는 그리드)
- **이지스**: 6개 기능 (AI Voice EMR, AI 타이머인인, AI 인텔리전스, AI 다음의 진료, 연동 생태계, 진료과 특화)
- **비트컴퓨터**: 6개 기능 (AI 대화형 진료기록, 사진 기반 약품 정보, RAG 청구 검색, 비대면 진료, AI 심전도, 적용 범위)
- **세나클**: 4개 기능 (오름차트 SaaS, 클레 PHR, 병원 운영 연계, 네이버 인수 변화)
- **TNH**: 5개 기능 (베가스CRM, 마케팅 자동화, AI 마케팅 분석, Med-C, 운영 편의)
- 각 기능: 번호 뱃지 + 제목 + 설명 텍스트
- "비고" 또는 특이사항은 하이라이트 박스로 강조

#### 기타 AI 솔루션 섹션
- 6개 기업을 소형 카드 그리드(2×3 또는 3×2)로 표시
- 카드: 기업명 + 제품명 + 핵심 한줄 설명

#### 경쟁사 비교표 섹션
- 9행 × 5열 비교표 (기능 영역 × 이지스/비트컴퓨터/세나클/TNH)
- ✅/❌/텍스트 뱃지 표시
- 가로 스크롤 가능 (모바일 대응)
- 표 상단에 "기능 관점 경쟁사 비교" 제목

#### 시사점 섹션
- 2개 핵심 시사점을 강조 카드로 표시
  1. AI 탑재가 기본 스펙화
  2. 플랫폼으로 전환
- 배경: 약간 다른 톤의 배경색으로 구분

#### Footer
- 작성일: 2026.03.24
- 출처 고지 텍스트

---

## 3. 디자인 시스템

### 3.1 컬러 팔레트

```
--color-bg-primary: #0a0f1c        (딥 네이비, 히어로 배경)
--color-bg-secondary: #111827       (다크 그레이, 본문 배경)
--color-bg-card: #1a2332            (카드 배경)
--color-bg-card-hover: #1f2b3d      (카드 호버)
--color-accent-blue: #3b82f6        (메인 액센트 블루)
--color-accent-cyan: #06b6d4        (서브 액센트 시안)
--color-accent-emerald: #10b981     (성공/확인 그린)
--color-accent-amber: #f59e0b       (경고/강조 앰버)
--color-accent-rose: #f43f5e        (부정/없음 로즈)
--color-text-primary: #f1f5f9       (밝은 텍스트)
--color-text-secondary: #94a3b8     (보조 텍스트)
--color-border: #1e293b             (카드/섹션 보더)
```

### 3.2 타이포그래피
- **한글 본문**: `'Pretendard Variable', 'Pretendard', sans-serif` (Google Fonts CDN)
- **영문 디스플레이**: `'Plus Jakarta Sans', sans-serif` (히어로 타이틀 등)
- **숫자/코드**: `'JetBrains Mono', monospace` (뱃지 번호, 수치)

### 3.3 애니메이션
- 섹션 진입 시 **Framer Motion** `whileInView` 페이드업 (y: 30 → 0, opacity: 0 → 1)
- 카드 호버: 미세한 scale(1.02) + shadow 증가
- 히어로: 타이틀 stagger 애니메이션 (글자별 또는 단어별)
- 네비게이션 활성 표시: 부드러운 인디케이터 슬라이드

### 3.4 반응형 브레이크포인트
- `sm`: 640px (모바일 가로)
- `md`: 768px (태블릿)
- `lg`: 1024px (데스크톱)
- `xl`: 1280px (와이드)

---

## 4. GitHub Pages 배포 설정

### 4.1 vite.config.ts 설정
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/kimes2026-report/',  // ← GitHub 리포지토리명과 일치
})
```

### 4.2 GitHub Actions 워크플로 (`.github/workflows/deploy.yml`)
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### 4.3 GitHub 리포지토리 설정 (수동)
1. GitHub에서 `kimes2026-report` 리포지토리 생성
2. Settings → Pages → Source: "GitHub Actions" 선택
3. 코드 push 후 Actions 탭에서 배포 확인

---

## 5. 데이터 구조 (`src/data/report-data.ts`)

모든 보고서 콘텐츠를 하나의 TypeScript 파일에 타입과 함께 정의한다. 컴포넌트는 이 데이터를 import하여 렌더링만 담당한다.

```typescript
// 타입 정의 예시
export interface CompanyFeature {
  number: string;        // "①", "②" 등
  title: string;         // 기능명
  description: string[]; // 설명 bullet points
  badge?: string;        // "차별점" 등 특수 뱃지
}

export interface CompanyData {
  id: string;            // 섹션 ID
  name: string;          // 회사명
  subname?: string;      // 부제 (예: "eGHIS")
  slogan: string;        // 슬로건
  description: string;   // 회사 간략 설명
  features: CompanyFeature[];
  note?: string;         // 비고
}

export interface OtherSolution {
  company: string;
  product: string;
  description: string;
}

export interface ComparisonRow {
  feature: string;
  egis: string;
  bitcomputer: string;
  senakel: string;
  tnh: string;
}
```

---

## 6. 비기능 요구사항

| 항목 | 요구사항 |
|------|----------|
| 성능 | Lighthouse Performance 90점 이상, LCP < 2.5s |
| 접근성 | 시맨틱 HTML, 적절한 heading 계층, 색상 대비 4.5:1 이상 |
| SEO | meta title/description, OG 태그 |
| 브라우저 | Chrome/Safari/Firefox/Edge 최신 2개 버전 |
| 번들 크기 | 초기 로드 < 500KB (gzip) |

---

## 7. 제외 범위 (Out of Scope)

- 백엔드 서버, 데이터베이스
- 사용자 인증/로그인
- CMS 또는 동적 콘텐츠 관리
- 다국어 지원 (한국어 단일)
- 인쇄용 PDF 변환
