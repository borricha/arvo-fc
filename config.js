// ARVO FC 팀 설정
// api: Apps Script 웹 앱 주소(https://script.google.com/macros/s/.../exec)를 따옴표 안에 붙여넣으세요.
//      비워 두면 시트 연결 없이 이 브라우저에만 저장하는 로컬 모드로 열려요.
window.FC_CONFIG = {
  api: 'https://script.google.com/macros/s/AKfycbzJFUUWpigUdWIfokIG0C5PSdi6g1PYpP1FQPkBueUQrZFRQFuHrX37BqO1BxPJDLMG/exec',
  id: 'arvo-fc',                 // 같은 github.io 주소의 다른 팀 사이트와 브라우저 저장 공간을 나누는 이름
  team: { name: 'ARVO FC', title: 'ARVO FC 매니저', kit: '' },
  logo: 'logo.png',              // 머리글·탭 아이콘·홈 화면 아이콘
  extra: true,                   // 등번호 · 공격포인트 기록 사용
  theme: {
    light: { head: '#4a8dc8', accent: '#2b74b8' },
    dark: { head: '#1e4f7b', accent: '#3a87cf' }
  }
};
