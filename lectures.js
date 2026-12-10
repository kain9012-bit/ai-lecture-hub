/*
  강의 목록 — 새 강의를 올릴 때는 이 파일만 고치면 됩니다.
  1) lectures/폴더이름/ 안에 파일을 넣습니다 (slides.html, slides.pdf, practice.zip 등)
  2) 아래 배열 맨 위에 항목 하나를 복사해 붙이고 내용을 바꿉니다
  files.type: "slides"(강의안 보기) · "pdf" · "zip"(실습파일) · "link"(기타 자료)
*/
window.LECTURES = [
  {
    id: "2026-jeonju-vibecoding",
    date: "2026.12.17",
    title: "바이브 코딩 실전",
    subtitle: "줄일 곳을 찾고, AI에게 말로 시켜 직접 만듭니다",
    audience: "전주교육지원청 AI·디지털 도구 활용 역량 강화 연수(교육전문직 · 초등 교원)",
    duration: "120분 · 실습",
    tags: ["전북AI", "HTML 웹앱", "확장 프로그램"],
    summary: "업무에서 줄일 곳을 찾고, 전북AI로 엑셀 합치기·안내문 만들기 웹앱과 단어 형광펜 확장 프로그램을 직접 만들어 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-jeonju-vibecoding/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-jeonju-vibecoding/slides.pdf", download: "바이브_코딩_실전_강의안.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-jeonju-vibecoding/practice.zip", download: "실습자료_바이브_코딩_실전.zip" }
    ]
  },
  {
    id: "2026-data-leader-talk",
    date: "2026.12.10",
    title: "데이터리더, 명단에서 역할로",
    subtitle: "2026 교육행정데이터 데이터리더 간담회 발제",
    audience: "전국 시도 교육행정데이터 데이터리더",
    duration: "발제 20분",
    tags: ["교데통", "데이터리더", "AI데통이"],
    summary: "전북 데이터리더 18명이 맡은 다섯 가지 일(답한다·가르친다·찾는다·분석한다·키운다)과 2027년 제언을 나눕니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-data-leader-talk/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-data-leader-talk/slides.pdf", download: "데이터리더_간담회_발제자료_전북.pdf" }
    ]
  },
  {
    id: "2026-finance-ai-tools",
    date: "2026.12.04",
    title: "AI에게 시키고, AI로 만든 도구 쓰기",
    subtitle: "공문서 작성부터 내일 바로 쓰는 업무도구까지",
    audience: "재무과 직원",
    duration: "140분 · 시연",
    tags: ["전북AI", "JB업무ON", "메신저 도구"],
    summary: "전북AI로 공문서를 직접 시켜 보고, JB업무ON·메신저 도구 등 AI로 만든 업무도구를 함께 써 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-finance-ai-tools/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-finance-ai-tools/slides.pdf", download: "AI에게_시키고_AI로_만든_도구_쓰기_강의안.pdf" }
    ]
  },
  {
    id: "2026-ai-automation-practice",
    date: "2026.11.24",
    title: "내 업무, 어디부터 줄일까",
    subtitle: "내 업무 자동화 구간 찾고 AI로 직접 만들기",
    audience: "AI 활용 업무자동화 실습 연수 신청 교직원",
    duration: "180분 · 실습",
    tags: ["업무 쪼개기", "HTML 웹앱", "확장 프로그램"],
    summary: "업무를 단계로 쪼개 자동화할 곳을 찾고, AI로 HTML 웹앱과 브라우저 확장 프로그램을 직접 만들어 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-ai-automation-practice/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-ai-automation-practice/slides.pdf", download: "내_업무_어디부터_줄일까_강의안.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-ai-automation-practice/practice.zip", download: "실습파일_업무자동화_실습연수.zip" }
    ]
  },
  {
    id: "2026-grade7-ai-automation",
    date: "2026.11.18",
    title: "AI로 시작하는 업무 자동화",
    subtitle: "있는 도구로 시작해, 내 도구를 직접 만듭니다",
    audience: "7급 역량 과정 2기(7급 지방공무원)",
    duration: "150분 · 실습",
    tags: ["JB업무ON", "업무시스템 도구", "개인정보 마스킹", "러버블"],
    summary: "JB업무ON과 업무시스템 도구로 반복 업무를 줄이고, AI로 개인정보 마스킹 프로그램을 직접 만들어 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-grade7-ai-automation/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-grade7-ai-automation/slides.pdf", download: "AI로_시작하는_업무_자동화_강의안.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-grade7-ai-automation/practice.zip", download: "실습파일_7급역량과정.zip" }
    ]
  },
  {
    id: "2026-jinan-tool-room",
    date: "2026.11.02",
    title: "AI로 줄이는 반복 업무, 데이터 도구실 활용하기",
    subtitle: "같은 일을 두 번 하지 않도록, 동료가 만든 도구로",
    audience: "진안교육지원청 전문적 학습공동체",
    duration: "120분 · 실습",
    tags: ["데이터 도구실", "JB업무ON", "업무시스템 도구"],
    summary: "JB업무ON과 동료가 만든 도구로 행정실 반복 업무를 직접 줄여 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-jinan-tool-room/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-jinan-tool-room/slides.pdf", download: "데이터도구실_활용하기_강의안.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-jinan-tool-room/practice.zip", download: "실습파일_데이터도구실.zip" }
    ]
  },
  {
    id: "2026-admin-ai-doc",
    date: "2026.10.07",
    title: "AI를 활용한 문서작성",
    subtitle: "내 방식을 한 번 적어두면 매번 고치지 않습니다",
    audience: "행정직 · 문서를 많이 쓰는 직원",
    duration: "이론 · 시연",
    tags: ["문서작성", "작성 지침", "근거 자료"],
    summary: "말투와 구조, 순서와 서식, 근거 자료를 한 번 적어두어 AI 초안을 매번 고치는 번거로움을 줄이는 법을 다룹니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-admin-ai-doc/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-admin-ai-doc/slides.pdf", download: "AI를_활용한_문서작성_강의안.pdf" }
    ]
  },
  {
    id: "2026-audit-ai",
    date: "2026.09",
    title: "AI를 활용한 감사보고서 작성",
    subtitle: "감사 업무에서 AI를 쓸 곳과 쓰지 않을 곳",
    audience: "감사관실 직원",
    duration: "90분 · 이론",
    tags: ["감사", "보고서 작성", "생성형 AI"],
    summary: "공개 감사결과 자료를 AI로 분석한 사례로 시작해, 보고서 작성에 AI를 쓰는 법과 한계를 다룹니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-audit-ai/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-audit-ai/slides.pdf", download: "감사관실_AI감사_강의안.pdf" },
      { type: "link", label: "학교감사 지적유형 35", href: "lectures/2026-audit-ai/audit-findings.html" }
    ]
  },
  {
    id: "2026-staff-ai-180",
    date: "2026.09",
    title: "AI 활용 업무 자동화 실기연수",
    subtitle: "내 업무 도구를 직접 만듭니다",
    audience: "교육지원청 직원(행정직·장학사)",
    duration: "180분 · 실습",
    tags: ["바이브코딩", "JB업무ON", "개인정보 마스킹", "크롬 확장"],
    summary: "업무를 단계로 펼쳐 자동화할 곳을 고르고, JB업무ON 실습과 마스킹 도구·확장 프로그램 제작까지 해 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-staff-ai-180/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-staff-ai-180/slides.pdf", download: "AI활용_업무자동화_실기연수_180분.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-staff-ai-180/practice.zip", download: "실습파일_180분.zip" }
    ]
  },
  {
    id: "2026-staff-ai-90",
    date: "2026.09",
    title: "AI 활용 교직원 연수",
    subtitle: "뒤섞인 파일 29개를 보고서 한 개로",
    audience: "교직원 전체",
    duration: "90분 · 실습",
    tags: ["JB업무ON", "파일 정리", "HTML 추첨기"],
    summary: "JB업무ON으로 파일명 정리·엑셀 병합·PDF 통합을 실습하고, AI로 추첨기를 만들어 배포합니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-staff-ai-90/slides.html" },
      { type: "pdf", label: "강의안 PDF", href: "lectures/2026-staff-ai-90/slides.pdf", download: "AI활용_교직원연수_90분.pdf" },
      { type: "zip", label: "실습파일", href: "lectures/2026-staff-ai-90/practice.zip", download: "실습파일_90분.zip" }
    ]
  },
  {
    id: "2026-vibecoding",
    date: "2026.07",
    title: "바이브코딩으로 업무도구 만들기",
    subtitle: "이론 → HTML → Console → 확장 프로그램",
    audience: "교직원",
    duration: "180분 · 실습",
    tags: ["바이브코딩", "메타 프롬프트", "크롬 확장"],
    summary: "대화로 코드를 만드는 바이브코딩의 개념과 메타 프롬프트를 익히고, 업무도구를 직접 만들어 봅니다.",
    files: [
      { type: "slides", label: "강의안 보기", href: "lectures/2026-vibecoding/slides.html" }
    ]
  }
];
