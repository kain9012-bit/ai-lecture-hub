/*
  바이브코딩 실습자료 목록 — 실습 덱과 함께 만들어 통째로 덮어씁니다.
  tool: prep(준비) · html(HTML 웹앱) · ext(크롬 확장 프로그램) · gas(구글 앱스크립트) · more(더 나아가기)
*/
window.PRACTICES = {
  updated: "2026.12.18",
  start: "practices/index.html",
  items: [
    {"id": "prep-jbai-key", "tool": "prep", "level": 0, "title": "전북AI API 키 발급받기", "short": "내 API 키를 만들고 안전하게 보관합니다", "href": "practices/prep-jbai-key.html", "need": "공문 요약기 · 확장 요약 · 시트 의견 분류"},
    {"id": "prep-gemini-key", "tool": "prep", "level": 0, "title": "구글 Gemini API 키 발급받기", "short": "AI Studio에서 키를 만들고 보관합니다", "href": "practices/prep-gemini-key.html", "need": "구글 Gemini API 붙이기"},
    {"id": "html-deadline", "tool": "html", "level": 1.2, "title": "처리기한 계산기 만들기", "short": "접수일을 넣으면 처리기한과 남은 날이 나옵니다", "href": "practices/html-deadline.html"},
    {"id": "html-team", "tool": "html", "level": 1.6, "title": "조 편성·추첨기 만들기", "short": "명단을 붙여 넣으면 조를 나누고 뽑습니다", "href": "practices/html-team.html"},
    {"id": "html-design", "tool": "html", "level": 2.0, "title": "원하는 디자인으로 바꾸기", "short": "만든 화면을 기관 색과 글꼴로 다듬습니다", "href": "practices/html-design.html"},
    {"id": "html-merge-excel", "tool": "html", "level": 2.4, "title": "회신 엑셀 20개를 한 표로 합칩니다", "short": "엑셀을 끌어다 놓으면 한 표와 합계가 나옵니다", "href": "practices/html-merge-excel.html"},
    {"id": "html-notice", "tool": "html", "level": 2.6, "title": "명단으로 개인별 안내문 만들기", "short": "사람마다 이름만 바뀌는 안내문을 찍어 냅니다", "href": "practices/html-notice.html"},
    {"id": "html-fix", "tool": "html", "level": 2.8, "title": "AI가 만든 화면 오류 고치기", "short": "안 되는 화면을 본 그대로 말해 고칩니다", "href": "practices/html-fix.html"},
    {"id": "html-print", "tool": "html", "level": 3.0, "title": "확인서 A4로 한 번에 인쇄하기", "short": "명단으로 확인서를 만들어 한 장씩 인쇄합니다", "href": "practices/html-print.html"},
    {"id": "html-slides", "tool": "html", "level": 3.2, "title": "HTML로 발표자료 만들기", "short": "보고 내용을 넘기는 발표 화면으로 만듭니다", "href": "practices/html-slides.html"},
    {"id": "html-deploy", "tool": "html", "level": 3.4, "title": "웹에 올려 링크로 공유하기", "short": "만든 html을 인터넷 주소로 열게 합니다", "href": "practices/html-deploy.html"},
    {"id": "html-dashboard", "tool": "html", "level": 3.8, "title": "엑셀로 차트 대시보드 만들기", "short": "엑셀을 넣으면 핵심 숫자와 차트가 나옵니다", "href": "practices/html-dashboard.html"},
    {"id": "html-jbai", "tool": "html", "level": 4.2, "title": "전북AI API로 공문 요약기 만들기", "short": "붙여 넣은 공문을 AI가 요약합니다", "href": "practices/html-jbai.html"},
    {"id": "html-gemini", "tool": "html", "level": 4.3, "title": "구글 Gemini API 붙이기", "short": "같은 요약기를 Gemini로 바꿔 봅니다", "href": "practices/html-gemini.html"},
    {"id": "ext-install", "tool": "ext", "level": 1.0, "title": "확장 프로그램 설치하기 (크롬·엣지)", "short": "만든 확장 프로그램을 크롬과 엣지에 올립니다", "href": "practices/ext-install.html", "guide": true},
    {"id": "ext-highlight", "tool": "ext", "level": 1.8, "title": "화면의 단어 형광펜", "short": "정해 둔 단어를 웹 화면에서 칠합니다", "href": "practices/ext-highlight.html"},
    {"id": "ext-read", "tool": "ext", "level": 2.4, "title": "화면 읽기 편하게 바꾸기", "short": "글자 크기·줄 간격을 단추 하나로 바꿉니다", "href": "practices/ext-read.html"},
    {"id": "ext-board", "tool": "ext", "level": 2.8, "title": "게시판 목록을 엑셀로", "short": "화면의 목록 표를 엑셀 파일로 받습니다", "href": "practices/ext-board.html"},
    {"id": "ext-fill", "tool": "ext", "level": 3.4, "title": "반복 입력 자동 채우기", "short": "연습용 양식의 같은 칸을 한 번에 채웁니다", "href": "practices/ext-fill.html"},
    {"id": "ext-context", "tool": "ext", "level": 3.8, "title": "오른쪽 클릭으로 글 정리", "short": "고른 글을 오른쪽 클릭 한 번으로 정리합니다", "href": "practices/ext-context.html"},
    {"id": "ext-jbai", "tool": "ext", "level": 4.4, "title": "확장에 전북AI 요약 붙이기", "short": "보고 있는 화면의 글을 AI가 요약합니다", "href": "practices/ext-jbai.html"},
    {"id": "gas-sheet-button", "tool": "gas", "level": 2.0, "title": "시트 메뉴 하나로 정리하기", "short": "메뉴 한 번에 응답 시트가 정리됩니다", "href": "practices/gas-sheet-button.html"},
    {"id": "gas-make-survey", "tool": "gas", "level": 2.6, "title": "설문 자동 만들기와 연결", "short": "설문을 만들고 응답을 시트로 모읍니다", "href": "practices/gas-make-survey.html"},
    {"id": "gas-mail-merge", "tool": "gas", "level": 3.0, "title": "시트 명단으로 메일 한 번에", "short": "사람마다 다른 내용으로 메일을 보냅니다", "href": "practices/gas-mail-merge.html"},
    {"id": "gas-notify", "tool": "gas", "level": 3.2, "title": "응답 오면 메일 알림", "short": "설문 응답이 들어오면 바로 알려 줍니다", "href": "practices/gas-notify.html"},
    {"id": "gas-remind", "tool": "gas", "level": 3.4, "title": "미응답 독촉 메일", "short": "아직 안 낸 사람에게만 메일을 보냅니다", "href": "practices/gas-remind.html"},
    {"id": "gas-webapp", "tool": "gas", "level": 3.8, "title": "웹 주소로 보는 대시보드", "short": "시트 결과를 웹 주소로 공유합니다", "href": "practices/gas-webapp.html"},
    {"id": "gas-trigger", "tool": "gas", "level": 4.2, "title": "정해진 시간에 자동 집계", "short": "매일 아침 저절로 집계합니다", "href": "practices/gas-trigger.html"},
    {"id": "gas-jbai", "tool": "gas", "level": 4.6, "title": "시트 의견을 전북AI로 분류", "short": "서술형 응답을 AI가 분류합니다", "href": "practices/gas-jbai.html"},
    {"id": "more-desktop-cli", "tool": "more", "level": 0, "title": "웹채팅 다음: 데스크톱 앱과 CLI 설치하기", "short": "폴더째 맡기는 Claude · Codex · Antigravity 도구를 윈도우에 설치하는 방법", "href": "practices/more-desktop-cli.html"},
    {"id": "more-skills", "tool": "more", "level": 0, "title": "스킬: 만들고 설치하기", "short": "매번 붙여 넣던 지침을 SKILL.md 하나로 만들어 Claude · Codex에 설치하는 방법", "href": "practices/more-skills.html"},
    {"id": "more-mcp", "tool": "more", "level": 0, "title": "MCP: 연결하고 만들기", "short": "AI를 다른 프로그램 · 자료와 잇는 MCP를 데스크톱 앱과 CLI에 설치하는 방법", "href": "practices/more-mcp.html"},
    {"id": "more-plugins", "tool": "more", "level": 0, "title": "플러그인: 설치하고 만들기", "short": "스킬 · MCP · 명령을 한 번에 묶은 플러그인을 설치하고 직접 만들어 나누는 방법", "href": "practices/more-plugins.html"}
  ]
};
