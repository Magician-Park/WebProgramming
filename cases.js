const fieldMedia = (() => {
  const films = [
    ["A-2iZnkZ9Fo", "roof", "10:30", "충격현장 !! 우레탄에 다 속았습니다 옥상방수", ""],
    ["wSZ9GYbHfoA", "roof", "09:51", "준공검사-슬라브 지붕 방수공법의 비교해 보세요. \"평택 남부문화예술회관\"", "평택 남부문화예술회관"],
    ["lQAzrXGMaAk", "roof", "10:38", "139편 태백 일반주택 건물 옥상 _ \"사모님도 할수있는 루프가드 옥상방수 셀프시공\" 사례를 소개합니다.", "태백 일반주택"],
    ["frrHIi2P1YI", "wall", "03:01", "ALC블록! 낙하하는 무기입니다! (feat. 만수동 금호APT)", "만수동 금호아파트"],
    ["VmghBW3ZedI", "wall", "08:52", "충격!! 아파트 외벽. 무너지지 않은게 다행", "아파트 주방창"],
    ["RK4e4IPsM9w", "wall", "10:08", "옥상남 루프가드 김진수 22편 -\"ALC 벽체 누수! 해결 방법이 있습니다!\"", "인천 H아파트"],
    ["Vy4Rze32DPk", "floor", "09:20", "팬티가드 바닥공사를 함부로 해서 생긴 일", ""],
    ["lHHShmBjngA", "floor", "06:06", "도대체 무엇에 쓰는 물건 인고?", ""],
    ["4mUDoZ0Jqx4", "floor", "09:05", "3무(無) 1(通) 1통 모르면 손님 다 떨어집니다", "인천 상가"],
    ["36cPU5Ue2kc", "roof", "10:06", "탑층세대누수원인 여기를 제대로 잡아야 합니다", "마산 대동아파트"],
    ["ISUK2pOaM4U", "roof", "01:37", "(주)펜테크 파라펫 시공방법 영상", "번동삼성아파트"],
    ["MaaetyKECRM", "roof", "02:50", "(주)펜테크 파라펫 시공영상", "부평 동원6차"],
    ["5wDimuh709A", "floor", "08:40", "까다로운 학교 방수 3회 연속 시공 비결? 루프가드 품질입니다! (feat. 서해 삼육고)", "서해삼육고"],
    ["Q53Yk9m1zrI", "wall", "09:08", "미국이라고 다 좋은가요? 미국 드라이비트의 문제점!", "미국 털사"],
    ["p4hQ7C6Scuk", "wall", "08:31", "골치아픈 드라이비트 외벽, 완벽 방수공사!", "교회 외벽"],
    ["Pkct9eI18U4", "roof", "19:22", "뭐? 지은지 60년이 넘은 주택이라고?! 루프가드로 보수가 돼??", "종로구 부암동"],
    ["yrR0ezoFB0Q", "wall", "06:50", "작업공간이 안나온다고요? 그래서 루프가드가 딱이었습니다", "골목 타일 외벽"],
    ["rB2B1vz7nBY", "floor", "08:33", "\"타일 방수 깔끔하게 처리하는 방법\" 부천대우테크노파크", "부천대우테크노파크"],
    ["QBQfyFJxImQ", "wall", "13:34", "현명한 목사님의 선택!!!", "삼척 장호교회"],
    ["9_TeIpvfIEc", "wall", "09:02", "적벽돌에 제발 발수제좀 뿌리지 마세요", "여수 성암교회"],
    ["FCAdFuHo1nE", "floor", "01:11", "(주)펜테크_나라장터종합쇼핑몰 도막형바닥재 스텐실 시공영상", "서울 창서초등학교"],
    ["dzRLmCX-Hfs", "roof", "06:35", "아파트 관리비 쓸데가 없네요", "마포 아파트"],
    ["IXmismGm7_Q", "roof", "10:30", "부산 가야반도 보라빌아파트 슁글 준공영상 \"시공사 및 감리 인터뷰 / 드론 영상\"", "부산 가야반도 보라빌"],
    ["7xTBTR9cNz8", "roof", "05:38", "부산 용호동 LG 메트로시티 아파트 Before VS After!", "부산 LG 메트로시티"],
    ["L6ZxXGyxnkU", "roof", "09:03", "잠실 리OO아파트 시공전후 점검영상 \"금속기와의 심각한 누수를 완벽하게 방수합니다.\"", "잠실 리첸시아"],
    ["D3QtLHcFpRU", "roof", "05:28", "누수해결 솔루션의 핵심단계는 함침입니다 금속기와 박공지붕 시공과정 공개", "금속기와 박공지붕"],
    ["MAEPgp0Gw-Y", "roof", "09:32", "옥상남 루프가드 김진수 79편 - 경기도 언어 교육 연수원, “반영구라던 칼라 강판 지붕누수 어찌 하오리까?”", "경기언어교육연수원"],
    ["byK9A3CIBiQ", "roof", "10:03", "샌드위치 패널 지붕 누수 - 루프가드 공법으로 완벽 방수 \"OO보급대 시공전, 시공후\"", "보급대"],
    ["B-rcjBJYnp0", "roof", "09:06", "옥상남 루프가드 김진수 71편 - “루프가드 방수공법! 칼라 강판 지붕에도 딱이야!”", "강원 삼척"],
    ["ntsHWE8hDDk", "wall", "01:47", "일반수성페인트 vs 루프가드 방수페인트 내오염도 비교", "한양아파트"],
    ["V4QDc69Y6RM", "wall", "00:13", "프리미엄 방수페인트 월터가드", ""],
    ["TZEl1Kzfe8k", "company", "06:41", "돈 보다 약속이 중요했습니다ㅣ펜테크 루프가드 월터가드 방수페인트 수출", "베트남 짜빈대"],
    ["ACqCK0UZCUY", "wall", "06:37", "재도장 1급 수성페인트 포기한 이유 ｜ 용인 김량장동 금호어울림 재도장", "용인 금호어울림"],
    ["sOnqqD5pO6A", "floor", "11:40", "폭로합니다 에폭시 추방!! 폴리우레아는 다릅니다", "서초 동산마을 공영주차장"],
    ["wRLu0gqleZE", "roof", "11:05", "143편 _ 폴리우레아 옥상방수 시리즈 1/3탄(인천환경공단)_ \"폴리우레아에 대한 지식이 쑥쑥 상승\"", "인천환경공단"],
    ["m5jXJ_SRzWg", "roof", "09:25", "심각하네요 제발 아스팔트시트 이걸 방수랍시고 하지마세요", "남동부수도사업소"],
    ["b615Dmhrm4k", "air", "01:50", "AI시대 재도장 건물 유지 보수 시장 판 바꾼다", "서울 몬드리안 호텔"],
    ["n2dcunpMXis", "air", "01:52", "아파트 누수·균열, 이제 AI가 찾습니다｜펜테크 10월 전시 공개", ""],
    ["SAQTZVQ9Ebg", "air", "03:33", "천장에서 물이샌다 원인은 어디에 에어레카 세대 누수현장 점검V4", "경기 시흥"],
    ["X99L_lvLhLU", "air", "00:18", "외벽 균열 보수 재도장에 AI에어레카 실전투입", ""],
    ["gWuzqYtswSY", "air", "03:05", "누수 잡는 AI 실제 현장 공개", ""],
    ["d66RO7ebl5M", "air", "00:29", "건축물 균열 보수 관리 감독을 정의하는 새로운 기준 에어레카", ""],
    ["d1NM9DVGdPw", "air", "16:26", "#에어레카 미래기술 에어레카& 협약사 초청 송년회", ""],
    ["0SZ92Ap7gpQ", "air", "01:29", "건물외벽의 균열진단 AI모델 개발을 위한 업무약정식", ""],
    ["EJSu142axtE", "floor", "09:51", "주차장 끼익~ 소리가 왜 날까?", "지하주차장"],
    ["K12KtaUPbeA", "floor", "08:49", "비둘기 공영주차장 “이렇게 험한 바닥이” “이렇게 깔끔하게” 미끄럼방지 바닥재(MMA)", "비둘기 공영주차장"]
  ];
  const labels = { roof:'지붕방수', wall:'외벽보수&방수', floor:'바닥재', air:'에어레카(검사)' };
  const topics = [
    ['roof','루프가드','옥상이 샌다','7xTBTR9cNz8','탑층세대 누수원인, 여기를 제대로 잡아야 합니다',[
      '기존 방수층이 안정적이면 철거 없이 덮어 시공합니다. 공사 기간과 건축폐기물 비용이 줄어듭니다.',
      '일반 도막방수 내구 3~5년, 루프가드 10년 이상 (펜테크 비교표).',
      '차열 상도 열화상 비교에서 표면 온도 약 15℃ 차이 (외부 31.5℃, 1시간 노출).']],
    ['wall','월터가드','외벽에 금이 갔다','ntsHWE8hDDk','',[
      '외벽 재도장 주기가 기존 5년에서 8~10년으로 늘어납니다.',
      '미세 균열 위에서도 끊기지 않는 방수막을 만듭니다. 6공정.',
      '드론 촬영과 AI 분석으로 균열 위치·길이·심각도를 확인해 보수 범위의 과잉·누락을 막습니다.']],
    ['floor','펜터가드','주차장 바닥이 미끄럽다','EJSu142axtE','',[
      '시공 후 약 1일 내 차량 통행. 3공정.',
      'VOC가 거의 없는 조성이라 시공 중·후 냄새 민원이 적습니다.',
      '혹한기를 제외하면 겨울에도 시공하고, 일반 에폭시 바닥보다 소음이 줄어듭니다.']],
    ['floor','로드가드','학교 앞이 미끄럽다','K12KtaUPbeA','',[
      'MMA 레진과 내마모 골재로 만든 미끄럼방지 포장입니다.',
      '아스팔트면은 단일 공정, 콘크리트면은 2공정입니다.',
      '횡단보도·어린이보호구역·경사 보행로·학교 주변 보도에 적용합니다.']],
    ['roof','폴리우레아','방수층이 들뜬다','wRLu0gqleZE','폴리우레아 옥상방수 시리즈 1/3탄 (인천환경공단) “폴리우레아에 대한 지식이 쑥쑥 상승”',[
      '분사 후 20~30초 경화. 5공정.',
      '이음새 없는 스프레이 도막을 만듭니다.',
      '광주시민체육관 야외 수영장, 호원고 지하주차장, 남동럭비경기장 스탠드, 인천환경관리공단 옥상에 시공했습니다.']],
    ['air','드론 · AI 균열 진단','어디서 새는지 모르겠다','gWuzqYtswSY','경험에 데이터를 더하다',[
      '드론으로 촬영하고 AI가 균열의 위치·길이·심각도를 분석합니다.',
      '보수 범위의 과잉·누락을 막고 시공 전·후 비교 리포트를 남깁니다.',
      '2025년 7월 산학협력 업무협약을 맺고 2026년 11월 19일 넥스비전랩과 에어레카를 공식 출범했습니다.']]
  ];
  const find = id => films.find(f => f[0] === id);
  const player = ([id,,duration,title]) => `
    <div class="film-player">
      <button type="button" data-film="${id}">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" loading="lazy" alt="">
        <span class="film-play">▶</span><span class="film-duration">${duration}</span>
      </button>
    </div>`;
  const external = id => `<a class="film-external yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">YouTube에서 보기</a>`;
  const bullets = points => `<ul>${points.map(point => `<li>${point}</li>`).join('')}</ul>`;
  const quote = key => `<a class="quote" href="contact.html?part=${key}#form">${({roof:'지붕',wall:'외벽',floor:'바닥',air:'진단'})[key]} 견적 문의하기</a>`;
  const more = key => `<a class="film-more" href="videos.html#${key}">관련 영상 더 보기</a>`;
  function bind(root) {
    root.querySelectorAll('[data-film]').forEach(button => {
      button.setAttribute('aria-label', find(button.dataset.film)[3]+' 재생');
      button.querySelector('img').onerror = e => { e.target.hidden = true; };
      // 로컬 파일에는 YouTube 삽입 플레이어에 필요한 HTTP 출처가 없다.
      if (location.protocol === 'file:') {
        button.title = 'YouTube에서 보기 (새 탭)';
        button.onclick = () => window.open('https://www.youtube.com/watch?v=' + button.dataset.film, '_blank', 'noopener,noreferrer');
        return;
      }
      button.onclick = () => {
        const previous = root.querySelector('.film-player iframe');
        if (previous) {
          previous.previousElementSibling.hidden = false;
          previous.remove();
        }
        const frame = document.createElement('iframe');
        frame.title = find(button.dataset.film)[3];
        frame.src = 'https://www.youtube-nocookie.com/embed/'+button.dataset.film+'?autoplay=1&playsinline=1&rel=0&enablejsapi=1';
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        button.hidden = true;
        button.after(frame);
        frame.focus();
      };
    });
  }
  return { films, topics, labels, player, external, bind, bullets, more, quote, find };
})();
