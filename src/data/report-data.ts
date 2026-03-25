// ============================================================
// Types
// ============================================================

export interface HeroData {
  title: string;
  subtitle: string;
  eventName: string;
  date: string;
  venue: string;
}

export interface OverviewPoint {
  id: string;
  headline: string;
  description: string;
}

export interface TrendItem {
  trend: string;
  description: string;
}

export interface TrendSection {
  keyword: string;
  keywordDescription: string;
  items: TrendItem[];
}

export interface CompanyFeature {
  number: string;
  title: string;
  bullets: string[];
}

export interface CompanyData {
  id: string;
  name: string;
  slogan: string;
  description: string;
  features: CompanyFeature[];
  summary: string;
}

export interface OtherSolution {
  company: string;
  product: string;
  keyContent: string;
}

export interface ComparisonRow {
  feature: string;
  egis: string;
  bit: string;
  senacle: string;
  tnh: string;
}

export interface Insight {
  number: number;
  title: string;
  description: string;
}

// ============================================================
// Data
// ============================================================

export const heroData: HeroData = {
  title: 'KIMES 2026',
  subtitle: 'EMR & 의료 AI 업계 동향 보고서',
  eventName: '제41회 국제의료기기·병원설비전시회',
  date: '2026.03.19 – 22',
  venue: '서울 코엑스',
};

export const overviewPoints: OverviewPoint[] = [
  {
    id: 'ai-practical',
    headline: '"AI를 얼마나 실용화했느냐"',
    description: '올해 최대 화두. 개념 제시 단계를 넘어 실제 출시 단계로 전환되는 흐름이 뚜렷하게 나타남.',
  },
  {
    id: 'platform-shift',
    headline: 'AI 통합 진료 플랫폼으로 전환',
    description: 'EMR 기업들이 단순 차트 소프트웨어를 넘어 진료 전후 전체 운영을 아우르는 AI 통합 진료 플랫폼으로 전환하는 흐름.',
  },
  {
    id: 'cloud-native',
    headline: '클라우드 네이티브(SaaS) 전환 가속',
    description: '물리적 서버가 없는 의원급 의료기관을 타겟으로 보안과 접근성을 극대화한 클라우드 EMR이 주류로 자리잡는 중.',
  },
];

export const trendSection: TrendSection = {
  keyword: 'Seamless + Typeless',
  keywordDescription: '타이핑·입력 없이 진료 흐름이 끊기지 않는 AI 환경 구현이 공통 지향점',
  items: [
    {
      trend: 'AI Voice EMR',
      description: '진료 중 의사-환자 대화 → 실시간 STT → 차트 자동 입력',
    },
    {
      trend: 'AI 문진',
      description: '진료 전 환자 증상 체크 → 의료진에 요약 정보 선제 제공',
    },
    {
      trend: 'AI 청구·인사이트',
      description: '보험 청구 오류 방지 + 진료 데이터 통계 자동 분석',
    },
    {
      trend: '클라우드 전환 가속',
      description: '온프레미스 → 클라우드 전환, 빅테크 시장 진입 본격화',
    },
  ],
};

export const companies: CompanyData[] = [
  {
    id: 'egis',
    name: '이지스헬스케어 (eGHIS)',
    slogan: '차트를 쓰는 새로운 방법 | 이지스 AI',
    description: '개원가 클라우드 EMR 점유율 1위 / 매출 306억(2024년 기준)',
    features: [
      {
        number: '①',
        title: 'AI Voice EMR (음성 → 차트 자동 입력)',
        bullets: [
          '진료 중 의사-환자 대화를 실시간 STT로 인식해 차트에 자동 입력',
          '의사가 직접 타이핑하지 않아도 진료 흐름 유지',
          '의사 개인의 말투·용어 패턴을 학습해 개인화된 차트 스타일 유지',
        ],
      },
      {
        number: '②',
        title: 'AI 타이머인인 (진료 흐름 자동화)',
        bullets: [
          '진료 전 환자 증상을 AI가 사전 분류해 의사에게 요약 정보 선제 제공',
          '접수 → 진료 → 처방까지 단계별 AI 가이드 내장',
        ],
      },
      {
        number: '③',
        title: 'AI 인텔리전스 (청구·삭감 방지)',
        bullets: [
          '이지스 레이더: 수시로 변경되는 심사평가원 고시 기준을 실시간 반영',
          '처방 입력 시 삭감 가능성을 사전 경고, 적정 처방으로 유도',
          '보험 청구 오류율 감소 및 진료비 손실 방지',
        ],
      },
      {
        number: '④',
        title: 'AI 다음의 진료 (진료 후 케어)',
        bullets: [
          '진료 종료 후 환자 맞춤 복약·주의사항을 자동 생성해 모바일 전송',
          '재방문 주기 예측 및 관리 기능',
        ],
      },
      {
        number: '⑤',
        title: '연동 생태계 (하드웨어 연계)',
        bullets: [
          '이지스 키오스크: 무인 접수·수납·서류 발급',
          '헬로미디어: 대기실 환자 교육용 콘텐츠 EMR 연동 자동 재생',
          '헬로100(모바일 앱): QR 간편접수, 처방전·진료비 영수증 관리, PHR 백업',
          '이지스 미러링: 실시간 스트리밍 백업, 장애 시 즉시 복구',
        ],
      },
      {
        number: '⑥',
        title: '진료과 특화 기능',
        bullets: [
          '피부·성형외과용 비급여 차트 (헬로 CRM): No-show 관리, 재방문율 통계, 상담 내역 상세 기록',
          '내과 건강검진 특화: 검진 기록 차트 내 통합 보관',
          '정신건강 상담센터용 마음플러스: 다회기 상담 관리, 상담사 전용 앱',
        ],
      },
    ],
    summary:
      '개원가 점유율 1위 기반 위에 AI를 덧씌우는 전략. 음성인식 차트가 핵심 무기로, 기존 사용자의 전환 비용 없이 AI 업그레이드가 가능한 구조. 비급여 의원을 겨냥한 CRM 연동 생태계가 락인(Lock-in) 효과를 강화.',
  },
  {
    id: 'bit',
    name: '비트컴퓨터',
    slogan: '말하고·찍고·검색하는 현장형 AI 워크플로',
    description: 'KIMES 2026 최초 공개 — 클리닉 ~ 병원 ~ 약국까지 아우르는 통합 의료 IT 기업',
    features: [
      {
        number: '①',
        title: 'AI 대화형 진료기록 (말하기)',
        bullets: [
          '진료 중 의사의 발화를 STT로 실시간 변환 → 차트 항목별 자동 분류·입력',
          '의료 도메인 특화 파인튜닝(Fine-Tuning) 적용 — 의학 용어 인식 정확도 강화',
          '경과 기록, 간호 기록 등 입원 환경에서도 적용 가능',
        ],
      },
      {
        number: '②',
        title: '사진 기반 약품 정보 조회 (찍기)',
        bullets: [
          '스마트폰 카메라로 약품 촬영 → AI가 즉시 약품명·복용법·주의사항 식별',
          '의약품 오남용 방지, 약사·간호사 약품 확인 업무 부담 감소',
          '일반인 복약 관리 앱과 연동',
        ],
      },
      {
        number: '③',
        title: 'RAG 기반 청구 고시 검색 (검색하기)',
        bullets: [
          'RAG(검색 증강 생성) 기술로 심사평가원 고시·사례를 자연어로 검색',
          '"이 처방이 삭감될까?" 같은 질문에 근거 있는 답변 제공',
          '원무·심사 담당자의 반복 확인 업무 자동화',
        ],
      },
      {
        number: '④',
        title: '비대면 진료 원스톱 시스템',
        bullets: [
          '안면인식 로그인 + 본인인증 → 화상 진료 → 처방전 발행 → 약국 전송 → 약 대리수령까지 한 흐름으로 처리',
          '남원시 스마트 경로당 비대면 진료 사례 실제 운영 중',
        ],
      },
      {
        number: '⑤',
        title: 'AI 심전도 판독 (진단 보조)',
        bullets: [
          '심전도 결과를 클라우드로 자동 전송 → AI가 분석·판독 → 의료진 즉시 확인',
          '스마트 의료지도 연계로 응급 상황 대응 지원',
        ],
      },
      {
        number: '⑥',
        title: '적용 범위',
        bullets: [
          '외래(의원/클리닉) + 입원(병동 경과·간호기록) + 약국(약품 식별) + 비대면 진료까지 의료 전 영역 커버',
        ],
      },
    ],
    summary:
      '기능 범위가 가장 넓은 경쟁사. \'말하고·찍고·검색\'이라는 직관적인 인터페이스로 현장 진입장벽을 낮춘 것이 특징. EMR 단독이 아닌 병원 전체 업무 흐름을 AI로 연결하는 통합 플랫폼 지향이 이지스와 가장 다른 점.',
  },
  {
    id: 'senacle',
    name: '세나클 (오름차트)',
    slogan: '네이버클라우드 인수 — 업계 최대 이슈',
    description: '2025.11 네이버클라우드에 인수. 2025년 타임·스태티스타 선정 \'세계 최고의 헬스테크 기업\'',
    features: [
      {
        number: '①',
        title: '오름차트 — SaaS형 클라우드 EMR',
        bullets: [
          '서버 설치 없이 브라우저로 접속 → 진료·접수·수납·서류 발급 전 과정 처리',
          '내과, 이비인후과, 소아청소년과 등 진료과목별 특화 UI/UX 제공',
          '사전심사 엔진 내장: \'의료 임상 의사결정 장치 및 방법\' 특허 보유',
        ],
      },
      {
        number: '②',
        title: '클레 (환자 앱) — PHR 연동',
        bullets: [
          '환자가 본인 및 가족의 진료 기록을 앱에서 직접 확인',
          '처방전, 진료비, 예약 내역 통합 관리',
          '모바일 병원홈 구성 → 네이버 플레이스·카카오 채널과 예약 연동',
        ],
      },
      {
        number: '③',
        title: '병원 운영 연계 기능',
        bullets: [
          '태블릿 기반 접수·문진·전자동의서 서비스',
          '내시경 이미지 캡처·뷰어 내장 (별도 설치 불필요)',
          '건강검진 전 과정 통합 (수검자 등록 → 사전문진 → 결과 통보)',
        ],
      },
      {
        number: '④',
        title: '네이버 인수 이후 예상 변화 (진행 중)',
        bullets: [
          '네이버 CLOVA 기반 LLM을 EMR에 접목한 AI 진료 지원 기능 개발 중',
          '네이버 검색·예약·결제 인프라와 병원 운영 연계 가속 예정',
          '네이버 클라우드 인프라로 보안·안정성 대폭 강화 예정',
          '인바디(체성분)·제이앤피메디(임상 데이터)와의 헬스케어 데이터 연계 가능성',
        ],
      },
    ],
    summary:
      '현재 기능보다 앞으로의 잠재력이 더 큰 경쟁사. 네이버의 AI·검색·결제 인프라가 EMR에 결합될 경우, 기존 EMR 기업이 갖기 어려운 생태계 확장력을 보유하게 됨. 단기보다 중장기 위협으로 봐야 할 대상.',
  },
  {
    id: 'tnh',
    name: 'TNH (베가스CRM)',
    slogan: 'EMR + CRM 통합 클라우드 솔루션 전문',
    description: '피부·미용·성형외과 개원가 점유율 약 45% (2025년 1분기 기준) / 2,500여 의료기관 사용 중',
    features: [
      {
        number: '①',
        title: '베가스CRM — EMR + CRM 통합 플랫폼',
        bullets: [
          'EMR(전자의무기록) + CRM(고객관리) + 마케팅 + 예약을 단일 클라우드에서 운영',
          '비급여 진료 특성에 맞춰 환자를 고객으로 관리: 재방문율, 시술 이력, 선호 상담사 등 추적',
          '청구 속도 및 심사평가원 인증(2014년) 기반 안정적인 보험 청구',
        ],
      },
      {
        number: '②',
        title: '마케팅 자동화 기능',
        bullets: [
          '내원 목적별 통계 자동 집계 (어떤 시술·이벤트로 방문했는지)',
          'No-show 환자 자동 SMS·카카오 알림',
          '진료 후 고객 만족도 설문 자동 발송 및 리뷰 유도',
        ],
      },
      {
        number: '③',
        title: 'AI 마케팅 분석 연동 (델타티 협력)',
        bullets: [
          '병원 EMR 데이터 + AI 기반 마케팅 분석 기술 결합',
          '어떤 환자가 이탈할 가능성이 높은지, 어떤 채널에서 유입된 환자 전환율이 높은지 분석',
          '광고비 대비 효과 분석 → 마케팅 예산 최적화 가이드 제공',
        ],
      },
      {
        number: '④',
        title: 'Med-C — 2차 병원용 솔루션',
        bullets: [
          '의원급을 넘어 2차 병원(종합병원 이하)까지 적용 범위 확장',
          '심사평가원 인증(2021년) 완료',
        ],
      },
      {
        number: '⑤',
        title: '운영 편의 기능',
        bullets: [
          '네이버 전자서명 적용: 환자 동의서를 태블릿·스마트폰으로 간편 처리',
          'NICE 정보통신·글로벌텍스프리 연동: EMR과 연결된 외국인 세금 환급 서비스',
          '클라우드 이중화 구조: 국내 클라우드 EMR 중 최다 설비·투자 수준',
        ],
      },
    ],
    summary:
      '기능보다 비급여 시장 특화 포지셔닝이 핵심 강점. EMR에 CRM·마케팅을 통합한 구조는 피부·미용·성형외과의 실제 니즈를 정확히 반영한 것. AI 마케팅 분석 연동으로 단순 차트를 넘어 병원 수익 관리 도구로 영역 확장 중.',
  },
];

export const otherSolutions: OtherSolution[] = [
  {
    company: '에이아이트릭스',
    product: 'AITRICS-VC (MAES·SEPS)',
    keyContent: '환자 상태 악화 예측, 정확도 42%↑ / 오경보 67%↓ / ICU 사망 25%↓',
  },
  {
    company: '에이아이트릭스',
    product: 'V.Doc Pro',
    keyContent: '진료 전·중·후 AI 코파일럿, STT 자동 차트 요약',
  },
  {
    company: '하이웹넷',
    product: 'AI SUM iT',
    keyContent: 'AI SUMMARY + ASSISTANT + INSIGHT 3in1, 클릭 한 번 AI',
  },
  {
    company: 'DK 메디칼',
    product: 'DK+ AI',
    keyContent: '음성 컨트롤 X-ray + PreAct AI (다음 촬영 단계 자동 제안)',
  },
  {
    company: 'maihub',
    product: 'mai:BoneAge',
    keyContent: '소아 수골 X-ray → 골연령·예상 성인 키 AI 분석',
  },
  {
    company: '오스스템',
    product: 'Hippocrates2',
    keyContent: '내과·가정의학과 특화 AI 임상의사결정 지원',
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    feature: 'AI Voice EMR (STT)',
    egis: '✅ 핵심 기능',
    bit: '✅ 병동까지 확장',
    senacle: '개발 예정',
    tnh: '❌',
  },
  {
    feature: 'AI 청구·삭감 방지',
    egis: '✅ 이지스 레이더',
    bit: '✅ RAG 기반 검색',
    senacle: '✅ 사전심사 특허',
    tnh: '✅',
  },
  {
    feature: 'CRM·마케팅 통합',
    egis: '✅ 헬로 CRM',
    bit: '부분적',
    senacle: '부분적',
    tnh: '✅ 핵심 강점',
  },
  {
    feature: '환자 앱 (PHR)',
    egis: '✅ 헬로100',
    bit: '✅ 비대면 진료 앱',
    senacle: '✅ 클레',
    tnh: '부분적',
  },
  {
    feature: '키오스크·하드웨어',
    egis: '✅ 이지스 키오스크',
    bit: '❌',
    senacle: '❌',
    tnh: '❌',
  },
  {
    feature: '비급여 특화',
    egis: '✅',
    bit: '부분적',
    senacle: '❌',
    tnh: '✅ 압도적',
  },
  {
    feature: '입원·병동 지원',
    egis: '❌',
    bit: '✅',
    senacle: '❌',
    tnh: '✅ Med-C',
  },
  {
    feature: 'AI/빅테크 연계',
    egis: '자체 AI',
    bit: '자체 AI',
    senacle: '네이버',
    tnh: '델타티 협력',
  },
  {
    feature: '클라우드 기반',
    egis: '✅',
    bit: '일부',
    senacle: '✅ 완전 SaaS',
    tnh: '✅',
  },
];

export const insights: Insight[] = [
  {
    number: 1,
    title: 'AI 탑재가 기본 스펙화',
    description: 'AI 없는 EMR은 선택지에서 밀려나는 분위기. 음성 인식, 청구 자동화, 문진 요약 등이 기본 기능으로 자리잡는 중.',
  },
  {
    number: 2,
    title: '플랫폼 싸움으로 전환',
    description: '단독 차트 → 진료 전후 전체 운영 통합 플랫폼 경쟁. CRM, 마케팅, 환자 앱, 하드웨어까지 연결하는 생태계 구축이 핵심 차별화 요소.',
  },
];
