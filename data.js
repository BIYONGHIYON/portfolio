// 사이트에 표시되는 내용은 대부분 이 파일에서 수정합니다.
// type: award(수상) · study(학업) · activity(활동) · military(병역) · life(기타)

window.PORTFOLIO = {
  timeline: [
    {
      period: "2022 — 2026",
      label: "대학",
      items: [
        { date: "2026.07", type: "study", title: "2026-1학기 학기우등생" },
        { date: "2026.02", type: "study", title: "2025-2학기 학기우등생" },
        { date: "2025.09", type: "activity", title: "프로그래밍기초와실습 실습조교" },
        { date: "2025.07", type: "study", title: "2025-1학기 학기우등생" },
        { date: "2025.02", type: "military", title: "대한민국 육군 병장 만기전역", org: "15사단" },
        { date: "2023.07", type: "study", title: "2023-1학기 학기우등생" },
        { date: "2023.03", type: "activity", title: "멀티미디어공학과 학생회 편집국장", org: "동국대학교" },
        { date: "2022.12", type: "award", title: "2022 어드벤처디자인경진대회 우수상", org: "단과대학상 · 팀대표" },
        { date: "2022.08", type: "activity", title: "제25기 대학생 재능봉사 캠프사업 교육 봉사" },
        { date: "2022.07", type: "study", title: "2022-1학기 학기우등생" },
        { date: "2022.03", type: "activity", title: "멀티미디어공학과 학생회 편집국원", org: "동국대학교" }
      ]
    },
    {
      period: "2016 — 2021",
      label: "중·고등학교",
      items: [
        { date: "2018.05", type: "award", title: "제6회 세종학생과학발명품경진대회 장려상", org: "세종특별자치시 교육감상" },
        { date: "2018.01", type: "award", title: "세종창의과학캠프 최우수 프로젝트상", org: "세종과학예술영재학교장상" },
        { date: "2016.12", type: "award", title: "제2회 원자력 창의력경진대회 장려상", org: "한국원자력연구원장상" },
        { date: "2016.05", type: "award", title: "2016 코리아컵 항공우주과학경진대회 드론장애물레이싱 우수상", org: "대한항공 사장상" }
      ]
    },
    {
      period: "2003 — 2015",
      label: "초등학교",
      items: [
        { date: "2015.10", type: "award", title: "2015 강원도 청소년창의력경진대회 기술분과 금상", org: "강원도 교육감상" },
        { date: "2015.07", type: "award", title: "2015 대한민국 학생창의력 챔피언 강원도 금상", org: "강원도 교육감상" },
        { date: "2015.06", type: "award", title: "제61회 강원도과학전람회 물리부문 장려상", org: "강원도 교육감상" },
        { date: "2015.04", type: "award", title: "제48회 과학의 날 미래창조과학부장관상", org: "미래창조과학부 장관상" },
        { date: "2003.08", type: "life", title: "강원도 원주시 출생" }
      ]
    }
  ],

  // 형식: { title, kind, period, role, summary, highlights: [], tags: [], links: [{ label, url, primary }] }
  // links 순서: 소개 페이지(primary: true, 색상 강조) → GitHub → 다운로드·서비스
  projects: [
    {
      title: "TopOut",
      media: { type: "video", src: "https://topout-portfolio.vercel.app/assets/TopOutPromo.mp4", poster: "assets/topout-promo-poster.jpg", printHeight: "64mm", label: "TopOut 홍보영상", caption: "다빈치 리졸브로 직접 제작한 모션그래픽 홍보영상입니다." },
      kind: "모바일 앱 · iOS / Android 출시",
      period: "2026.06 — 현재",
      role: "개인 프로젝트",
      summary: "등반 시작부터 완등 순간까지 자동으로 찾아주는 실내 클라이밍 촬영 앱입니다. 긴 영상을 다시 돌려보며 장면을 찾는 대신, 기기 안에서 움직임과 자세를 분석해 필요한 구간만 골라 줍니다.",
      highlights: [
        "App Store · Google Play 출시 (v3.0), 사용자 피드백으로 계속 업데이트",
        "기기 내 자세 추정과 MobileSAM으로 매트 경계 자동 탐지",
        "한 번의 촬영에서 여러 등반 시도를 자동으로 구분",
        "영상을 서버로 보내지 않는 온디바이스 분석",
        "9개 언어 지원, 한국 외 15개국에서 설치 (전체의 약 23%)"
      ],
      metrics: [
        { value: "약 210회", label: "누적 설치 (광고 없음)" },
        { value: "약 110명", label: "최대 MAU (2026.09)" },
        { value: "약 40%", label: "월간 사용자 중 매주 사용" }
      ],
      metricsNote: "클라이밍을 하는 사람만을 위한 앱이라 사용자 층이 좁고, 클라이머 대부분이 한 달에 2~3회 정도 클라이밍장에 가기 때문에 매일 쓰이는 앱이 아닙니다. 그래서 매일 사용(DAU) 대신 주간 재사용을 지표로 봤습니다. 월간 사용자 1명이 한 달에 약 2주 꼴로 앱을 열어, 운동하러 간 날 상당수를 TopOut으로 촬영합니다. 주간 사용 비율은 iOS 기준(사용 데이터 공유에 동의한 기기)입니다.",
      tags: ["Swift", "Kotlin", "Jetpack Compose", "Apple Vision", "MoveNet", "MobileSAM"],
      links: [
        { label: "소개 페이지", url: "https://topout-portfolio.vercel.app/", primary: true },
        { label: "GitHub", url: "https://github.com/BIYONGHIYON/TopOut-app" },
        { label: "App Store", url: "https://apps.apple.com/app/id6790163178" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.topout.cam" },
        { label: "Instagram", url: "https://www.instagram.com/topout_app/" }
      ]
    },
    {
      title: "CtrS",
      media: { type: "images", label: "WV2 전이 결과 장면 0", items: [
        { src: "assets/ctrs-smoc-wv2-full-scene0.png", width: 1328, height: 608, label: "WV2 장면 0 원본 크기 비교: LR MS·PAN 입력·원본 SSA-MRN·SMOC·정답과 두 모델의 오차 지도" },
        { src: "assets/ctrs-smoc-wv2-zoom-scene0.png", width: 1592, height: 320, label: "WV2 장면 0 확대 비교: SMOC 개선이 가장 큰 64×64 영역의 원본 SSA-MRN·SMOC·정답과 오차" }
      ], caption: "WV3로 학습한 모델을 학습하지 않은 위성 WV2에 재학습 없이 적용한 RR 장면 0(seed 42)입니다. 위는 원본 크기 비교와 오차 지도, 아래는 SMOC의 개선이 가장 큰 64×64 영역을 확대한 비교입니다. 장면 PSNR은 원본 27.80 → SMOC 31.76 dB입니다(밴드별 밝기 보정 포함). 이미지를 누르면 원본 크기로 볼 수 있습니다." },
      kind: "딥러닝 연구 · 위성영상 팬샤프닝",
      period: "2026.09 — 2026.11",
      role: "팀장 · 4인",
      summary: "고해상도 흑백 위성영상(PAN)과 저해상도 다중분광영상(MS)을 합쳐 고해상도 컬러 영상을 복원하는 팬샤프닝 연구입니다. 동국대 종합설계1 프로젝트로 오픈소스 모델 SSA-MRN을 개선해, 학습하지 않은 위성에서도 다시 학습하지 않고 정확한 최종 모델 SMOC를 만들었습니다.",
      highlights: [
        "축척 혼합 학습 · 관측 일치 보정 · 밴드별 밝기 보정으로 처음 보는 위성(WV2)에서 원본 대비 +3.42 dB, 비교한 5개 모델 중 가장 높음",
        "학습한 위성에서 원본 대비 RR PSNR QB +0.93 · GF2 +2.93 · WV3 +1.57 dB (3시드 평균), 최신 모델과 0.2 dB 안",
        "합성곱 분해로 정확도는 그대로, 연산을 66%로 줄임 (파라미터 274만 → 187만)",
        "국토위성 1호 영상에 재학습 없이 적용, 생성형 AI 2종과 비교해 할루시네이션 없음 확인",
        "재학습 없이 새 위성에 쓰는 절차를 특허 후보로 정리, 결과 비교 사이트 제작"
      ],
      tags: ["PyTorch", "Computer Vision", "Pansharpening", "Remote Sensing"],
      links: [
        { label: "소개 페이지", url: "https://biyonghiyon.github.io/CtrS/portfolio/biyonghiyon/", primary: true },
        { label: "GitHub", url: "https://github.com/BIYONGHIYON/CtrS" },
        { label: "결과 비교 사이트", url: "https://biyonghiyon.github.io/CtrS/" }
      ]
    },
    {
      title: "NODE",
      media: { type: "video", src: "assets/node-trailer.mp4", poster: "assets/node-trailer-poster.jpg", still: "assets/node-trailer-still.jpg", label: "NODE 홍보영상", caption: "로프 스윙과 행성별 중력, 2인 협동 플레이를 담은 홍보영상입니다." },
      kind: "게임 · 2.5D 로컬 협동 플랫포머",
      period: "2026.04 — 2026.06",
      role: "개인 프로젝트",
      summary: "두 우주비행사가 로프로 서로를 이어 우주를 탐험하는 2인 로컬 협동 게임입니다. 파트너나 지형에 로프를 걸고 스윙하며 퍼즐을 풀고, 흩어진 연료통을 모아 다음 행성으로 넘어갑니다.",
      highlights: [
        "파트너·지형에 거는 로프 스윙 액션",
        "고중력 목성, 무중력 토성 등 행성마다 다른 중력",
        "밀고 당기는 운석과 지형을 활용한 협동 퍼즐",
        "Windows · macOS 설치 파일 배포"
      ],
      tags: ["Unity", "C#", "Local Co-op"],
      links: [
        { label: "소개 페이지", url: "https://biyonghiyon.github.io/NODE/", primary: true },
        { label: "GitHub", url: "https://github.com/BIYONGHIYON/NODE" },
        { label: "다운로드", url: "https://github.com/BIYONGHIYON/NODE/releases/latest" }
      ]
    },
    {
      title: "Linkcast",
      media: { type: "images", label: "Linkcast 첫 화면", items: [
        { src: "assets/linkcast-landing.jpg?v=2", width: 1600, height: 833, label: "Linkcast 첫 화면: 캡처보드 연결 안내와 입력 설정, 링크 만들고 복사 버튼" }
      ], caption: "Linkcast에 접속하면 처음 보이는 송출 화면입니다. 캡처보드를 연결하고 링크를 만들어 공유합니다." },
      kind: "웹 서비스 · 실시간 P2P 화면 공유",
      period: "2026.09 — 2026.10",
      role: "개인 프로젝트",
      summary: "USB 캡처보드나 화면 공유로 입력한 콘솔·PC 화면을 링크 하나로 공유하는 소규모 실시간 방송 서비스입니다. 송출자가 최대 5명에게 영상을 보내고, 모두가 브라우저에서 음성으로 대화할 수 있습니다.",
      highlights: [
        "WebRTC P2P로 최대 1080p 60fps 초저지연 송출",
        "송출자·참가자 전원이 참여하는 음성 통화",
        "클릭·터치 드래그로 포인터를 공유하는 레이저 모드",
        "Cloudflare Workers · Durable Objects 기반 시그널링"
      ],
      tags: ["TypeScript", "React", "WebRTC", "Cloudflare Workers", "Durable Objects"],
      links: [
        { label: "소개 페이지", url: "https://biyonghiyon.github.io/linkcast/", primary: true },
        { label: "GitHub", url: "https://github.com/BIYONGHIYON/linkcast" },
        { label: "서비스 열기", url: "https://linkcast.byeonghyeon383.workers.dev/" }
      ]
    }
  ]
};
