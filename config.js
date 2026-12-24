// ARVO FC 팀 설정
// api: Apps Script 웹 앱 주소(https://script.google.com/macros/s/.../exec)를 따옴표 안에 붙여넣으세요.
//      비워 두면 시트 연결 없이 이 브라우저에만 저장하는 로컬 모드로 열려요.
window.FC_CONFIG = {
  api: 'https://script.google.com/macros/s/AKfycbzJFUUWpigUdWIfokIG0C5PSdi6g1PYpP1FQPkBueUQrZFRQFuHrX37BqO1BxPJDLMG/exec',
  id: 'arvo-fc',                 // 같은 github.io 주소의 다른 팀 사이트와 브라우저 저장 공간을 나누는 이름
  team: { name: 'ARVO FC', title: 'ARVO FC 매니저', kit: '파란색' },   // kit: 우리 유니폼 기본색 (공지 멘트에서 처음 골라져 있는 색)
  logo: 'logo.png',              // 머리글·탭 아이콘·홈 화면 아이콘
  extra: true,                   // 등번호 · 공격포인트 기록 사용
  staff: ['김용준', '김동섭', '이경민'],   // 구분 '운영진' 기본값 (사이트 선수 수정에서 바꾸면 그쪽이 우선)
  // 출생연도(두 자리). 선수 이름 뒤에 (96)처럼 보임. 선수 수정에서 바꾸면 그쪽이 우선
  born: {
    '김범수': '96', '오석현': '96', '왕성빈': '96', '김용준': '97', '최민수': '00',
    '김광록': '97', '김시연': '99', '최원석': '96', '최훈식': '02', '정성렬': '97',
    '김장훈': '96', '황보철': '90', '노시준': '96', '김영훈': '94', '김진수': '96',
    '전현영': '02', '배세현': '98', '최지호': '98', '박선용': '00', '이경민': '96',
    '최재우': '99', '전진수': '94', '최진원': '97', '이준성': '96', '김동섭': '96',
    '우성택': '98', '이현익': '00'
  },
  duties: true,                  // 스쿼드 메이커에 물 담당 · 쿼터별 촬영/레프리 칸
  since: '2026-12-13',           // 이 날짜 전 경기는 출석표·출석률·기록 점검에서 뺌 (사이트 데이터 탭에서 바꿀 수 있음)
  // 영상 탭: 채널 영상 제목 'YYYYMMDD 구장 1Q'의 날짜·구장이 경기 기록과 맞으면 그 경기에 붙임
  //   예전 영상은 videos.json, 새 영상은 영상 탭의 '새 영상 확인' 버튼이 시트 '영상' 탭에 더함
  youtube: {
    channelId: 'UCvEGqI2lj6TGLcyIFcg-tyw',
    channel: 'https://www.youtube.com/@arvoroi_fc',
    alias: { '가디': '서울디지털' },      // 영상 제목 구장 줄임말 → 경기 기록 구장 이름 (글자 순서로 안 맞는 것만)
    exclude: ['로이fc', '관악fc']           // 제목에 이 팀 이름이 있으면 다른 팀 영상으로 보고 뺌
  },
  theme: {
    light: { head: '#4a8dc8', accent: '#2b74b8', bar: '#0f3a6b' },
    dark: { head: '#1e4f7b', accent: '#3a87cf', bar: '#0b2340' }
  },
  // 첫 화면에 예정 경기 목록과 일정 추가 버튼
  schedule: true
};
