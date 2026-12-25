/* ==========================================================================
   WOO GAME · 성우 & 은우 놀이터 — portal interactions
   ========================================================================== */
(function () {
  "use strict";

  var PLAY_URL = "./monggeul.html";
  var CAT_URL = "./cat-care.html";
  var MATH_URL = "./math-play.html";
  var CLAW_URL = "./claw-machine.html";
  var MART_URL = "./mart.html";
  var FEED_URL = "./feed-animals.html";
  var SCHOOL_URL = "./school-life.html";
  var CUBE_URL = "./cube-puzzle.html";
  var RACE_URL = "./racing.html";
  var JUMP_URL = "./jump-map.html";
  var BREAK_URL = "./board-break.html";
  var CHESS_URL = "./chess.html";
  var CHRISTMAS_URL = "./christmas.html";

  var PEOPLE = {
    eunwoo: {
      id: "eunwoo",
      name: "은우",
      emoji: "🐣",
      role: "놀이터 길잡이 · 막내",
      img: "assets/img/char-eunwoo.webp",
      tag: "동그란 안경 너머로 새 몽글을 제일 먼저 발견하는 막내예요. 노란색을 좋아하고, 주머니에는 늘 몽글 알이 한 알씩 들어 있어요.",
      stats: [
        ["레벨", "7"],
        ["도감", "15 / 15"],
        ["최고 콤보", "×12"],
        ["좋아하는 색", "노랑"]
      ],
      items: [
        ["🐣", "새 몽글이 나타나면 누구보다 먼저 달려가요."],
        ["✨", "진화할 때 나는 반짝 소리를 제일 좋아해요."],
        ["🎒", "비밀 주머니에는 늘 몽글 알 하나를 숨겨 둬요."]
      ]
    },
    ari: {
      id: "ari",
      name: "아리",
      emoji: "🐱",
      role: "마스코트 · 은빛 태비",
      img: "assets/img/char-cat-mascot.webp",
      tag: "은빛 털에 검은 소용돌이 무늬가 있는 놀이터 마스코트 고양이예요. 창가 햇살을 제일 좋아하고, 몽글이가 진화할 때마다 꼬리를 살랑살랑 흔들어요.",
      stats: [
        ["레벨", "9"],
        ["오늘의 낮잠", "3번"],
        ["제일 좋아하는 것", "햇살"],
        ["특기", "꼬리 인사"]
      ],
      items: [
        ["☀️", "창가 햇살 자리를 늘 먼저 차지해요."],
        ["🐾", "게임이 잘 풀리면 앞발로 하이파이브를 해요."],
        ["🧶", "몽글 알을 굴리는 놀이를 좋아해요."]
      ]
    },
    seongwoo: {
      id: "seongwoo",
      name: "성우",
      emoji: "🎮",
      role: "놀이터 기록 담당 · 형",
      img: "assets/img/char-seongwoo.webp",
      tag: "가방을 메고 다니며 놀이터 기록을 적어 두는 형이에요. 어려운 단계도 차분하게 하나씩 풀어 가고, 새 기록이 나오면 제일 먼저 알려 줘요.",
      stats: [
        ["레벨", "11"],
        ["도감", "15 / 15"],
        ["최고 콤보", "×21"],
        ["좋아하는 색", "크림"]
      ],
      items: [
        ["📒", "오늘의 최고 점수를 가방 속 수첩에 적어 둬요."],
        ["🏆", "전설의 황금 몽글을 반짝반짝 빛나게 만들었어요."],
        ["🤝", "동생이 막히면 조용히 힌트를 건네요."]
      ]
    }
  };

  var GAMES = [
    {
      id: "monggeul",
      kind: "game",
      title: "몽글몽글 진화 놀이터",
      emoji: ["🥚", "🐣", "🍊", "🐥"],
      badge: "PLAY",
      desc: "같은 몽글끼리 만나면 한 단계씩 진화해요. 꼬마 몽글이부터 전설의 황금 몽글까지 15단계를 모아 보세요.",
      chips: ["15단계 진화", "주인공 2명", "무료"],
      href: PLAY_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "같은 몽글을 만나게 붙이면 한 단계씩 진화하는 말랑 합치기 놀이예요. 성우와 은우 중 주인공을 골라 시작할 수 있어요.",
      stats: [
        ["진화 단계", "15단계"],
        ["주인공", "성우 · 은우"],
        ["조작", "탭 / 클릭"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "가운데로 떨어지는 몽글을 놓을 곳을 골라요."],
        ["2", "같은 몽글이 만나면 한 단계 위로 진화해요."],
        ["3", "도감을 채워 전설의 황금 몽글까지 만들어요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "cat",
      kind: "game",
      title: "아리 고양이 키우기",
      emoji: ["🐱", "🐟", "🧶"],
      badge: "PLAY",
      desc: "은빛 태비 고양이 아리에게 밥을 주고, 같이 놀고, 목욕시키고, 낮잠을 재워요. 모은 냥별로 아리 방을 꾸미고 열다섯 단계로 키워 보세요.",
      chips: ["돌보기 4가지", "성장 15단계", "무료"],
      href: CAT_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "콧수염이 멋진 은빛 태비 고양이 아리를 직접 돌보는 키우기 놀이예요. 밥·놀이·목욕·낮잠으로 돌보면 친밀도가 쌓여 아기 냥이에서 몽글몽글 여왕냥까지 15단계로 자라고, 모은 냥별로 방을 꾸밀 수 있어요. 아리는 배고프거나 졸릴 뿐, 절대 아프거나 사라지지 않아요.",
      stats: [
        ["성장 단계", "15단계"],
        ["돌보기", "4가지"],
        ["방 꾸미기", "4개"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "아리를 눌러 쓰다듬고, 생선·츄르·사료를 줘요."],
        ["2", "공놀이·거품 목욕·낮잠으로 아리를 돌봐요."],
        ["3", "모은 냥별로 방석·캣타워를 사고, 도감으로 15단계 성장을 확인해요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "math",
      kind: "game",
      title: "반짝 수학 놀이터",
      emoji: ["🧮", "⭐", "➕"],
      badge: "PLAY",
      desc: "더하기·빼기·곱하기·나누기·분수·소수 여섯 단계를 한 걸음씩! 정답을 맞히면 주인공이 별을 따라 앞으로 나아가요. 10문제씩 풀고 단계마다 별을 모아 보세요.",
      chips: ["수학 6단계", "주인공 3명", "무료"],
      href: MATH_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "더하기·빼기·곱하기·나누기·분수·소수 여섯 단계를 차례대로 밟는 어린이 수학 놀이예요. 단계마다 10문제를 풀면 별 1~3개를 받고, 다음 단계가 열려요. 성우·은우·아리 중 주인공을 골라 시작할 수 있어요.",
      stats: [
        ["단계", "6단계"],
        ["한 판", "10문제"],
        ["주인공", "성우 · 은우 · 아리"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "1단계 더하기부터 6단계 소수까지 차례대로 도전해요."],
        ["2", "정답을 맞힐 때마다 주인공이 한 걸음씩 앞으로 나아가요."],
        ["3", "단계마다 최고 점수와 별을 모아 기록을 남겨요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "claw",
      kind: "game",
      title: "몽글 인형뽑기",
      emoji: ["🧸", "🦾", "🐰"],
      badge: "PLAY",
      desc: "집게를 옮겨 12가지 인형 중 하나를 잡아요. 뽑은 인형은 진열장 도감에 차곡차곡! 무료 무제한 인형뽑기.",
      chips: ["인형 12종", "도감 저장", "무료 무제한"],
      href: CLAW_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "성우·은우·아리 인형과 몽글토끼·꿀곰·삐약이까지 12가지 인형이 유리 통에 가득해요. 집게를 좌우로 옮기고 뽑기 버튼을 누르면 집게가 내려가 인형을 집어요. 똑바로 잡으면 경품구까지 쏙, 비뚤게 잡으면 흔들리다 떨어질 수 있어요.",
      stats: [
        ["인형", "12종"],
        ["조작", "버튼 / 끌기 / 키보드"],
        ["도감", "자동 저장"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "◀ ▶ 나 화면 끌기로 집게를 인형 위에 맞춰요."],
        ["2", "뽑기! 를 누르면 집게가 내려가 인형을 집어요."],
        ["3", "경품구에 떨어진 인형은 진열장 도감에 쌓여요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "mart",
      kind: "game",
      title: "몽글 마트 놀이",
      emoji: ["🛒", "🥕", "🧾"],
      badge: "PLAY",
      desc: "메모를 보고 장바구니에 담고, 계산대에서 바코드를 삐빅 찍어요. 동전·지폐나 카드로 계산하면 영수증과 별을 받는 다섯 단계 장보기!",
      chips: ["단계 5개", "주인공 3명", "무료"],
      href: MART_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "오늘의 장보기 메모를 보고 과일·간식·빵·장난감·생활용품 코너에서 물건을 골라 장바구니에 담아요. 메모에 없는 물건은 ↩️ 빼기로 빼고, 계산대에서 물건마다 바코드를 찍은 다음 동전·지폐나 카드로 계산하면 영수증과 별 1~3개를 받아요.",
      stats: [
        ["단계", "5개"],
        ["한 단계", "메모 3~6개"],
        ["주인공", "성우 · 은우 · 아리"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "메모를 보고 진열대 물건을 콕 눌러 장바구니에 담아요."],
        ["2", "모두 담으면 🛒 계산대로! 물건을 눌러 바코드를 찍어요."],
        ["3", "동전·지폐나 카드로 계산하고 영수증과 별을 받아요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "feed",
      kind: "game",
      title: "냠냠 먹이 던지기",
      emoji: ["🥕", "🐰", "🍯"],
      badge: "PLAY",
      desc: "배고픈 동물 친구들에게 좋아하는 먹이를 골라 척척 던져 줘요. 토끼·냥이·강아지·원숭이·판다·곰돌이와 함께 여섯 단계 소풍 파티까지!",
      chips: ["동물 6마리", "주인공 3명", "무료"],
      href: FEED_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "토끼·냥이·강아지·원숭이·판다·곰돌이에게 좋아하는 먹이를 던져 주는 어린이 놀이예요. 동물을 콕 누르면 먹이가 쏙 날아가고, 화면을 끌어서 던질 수도 있어요. 맞힐수록 하트와 콤보가 쌓이고, 콩콩 뛰고 걸어 다니는 친구들과 여섯 단계 소풍 파티까지 이어져요.",
      stats: [
        ["동물", "6마리"],
        ["단계", "6개"],
        ["조작", "끌기 / 탭"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "먹이를 고르고 동물을 콕 누르거나 끌어서 던져요."],
        ["2", "동물이 좋아하는 먹이를 주면 연속 콤보가 쌓여요."],
        ["3", "단계마다 별을 모아 소풍 파티까지 달려요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "school",
      kind: "game",
      title: "몽글 학교 하루",
      emoji: ["🏫", "🎒", "🍱"],
      badge: "PLAY",
      desc: "성우·은우·아리와 함께 학교 하루를 보내요. 가방 챙기기, 즐거운 수업, 맛있는 급식, 신나는 체육, 교실 정리까지 다섯 교시를 놀면서 채워요.",
      chips: ["다섯 교시", "주인공 3명", "무료"],
      href: SCHOOL_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "아침에 가방을 챙기고, 수업에서 문제를 맞히고, 급식 식판을 채워 먹고, 운동장에서 줄넘기를 하고, 교실을 정리하면 하루가 끝나요. 다섯 교시를 모두 마치면 참 잘했어요 상장과 칭찬 도장을 받아요.",
      stats: [
        ["교시", "5개"],
        ["주인공", "성우 · 은우 · 아리"],
        ["조작", "탭 / 클릭"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "연필·공책·실내화를 골라 가방에 챙겨요."],
        ["2", "수업 문제를 맞히고 식판과 줄넘기에 도전해요."],
        ["3", "교실을 정리하면 상장과 칭찬 도장을 받아요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "cube",
      kind: "game",
      title: "몽글 큐브 맞추기",
      emoji: ["🧊", "🔀", "✨"],
      badge: "PLAY",
      desc: "끌어서 돌려 보고 버튼으로 한 면씩! 살짝 섞은 2×2 꼬마 큐브부터 3×3 클래식 큐브까지, 되돌리기와 한 수 힌트가 늘 도와줘요.",
      chips: ["2×2 · 3×3", "한 수 힌트", "무료"],
      href: CUBE_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "여섯 가지 파스텔 색 스티커가 붙은 입체 큐브를 손으로 돌려 한 면씩 맞추는 어린이 퍼즐이에요. 화면을 끌면 큐브를 이리저리 돌려 볼 수 있고, 아래 버튼으로 면을 한 칸씩 돌려요. 살짝 섞기부터 가득 섞기까지 고를 수 있고, 막히면 한 수 힌트가 다음 수를 알려 줘요.",
      stats: [
        ["큐브", "2×2 · 3×3"],
        ["섞기", "살짝 · 보통 · 가득"],
        ["조작", "끌기 / 버튼 / 키보드"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "2×2 꼬마 큐브와 3×3 클래식 큐브 중에 골라요."],
        ["2", "화면을 끌어 돌려 보고, 버튼으로 한 면씩 돌려요."],
        ["3", "여섯 면을 모두 같은 색으로 맞추면 색종이가 터져요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "racing",
      kind: "game",
      title: "몽글 카트 레이싱",
      emoji: ["🏎️", "⭐", "🌈"],
      badge: "PLAY",
      desc: "성우·은우·아리와 함께 네 코스를 달려요. 별 코인을 모으고 무지개 부스터로 튀어 나가 체커 깃발까지!",
      chips: ["코스 4개", "주인공 3명", "무료"],
      href: RACE_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "햇살 공원·바다 도로·별빛 야간·무지개 서킷 네 코스를 달리는 어린이 카트 레이싱이에요. 길의 별 코인을 모으고 무지개 부스터를 쓰면 잠깐 빨라지며 부딪혀도 괜찮아요. 콘이나 물웅덩이에 부딪히면 잠깐 돌며 느려질 뿐, 멈추지 않고 결승선까지 갈 수 있어요.",
      stats: [
        ["코스", "4개"],
        ["주인공", "성우 · 은우 · 아리"],
        ["조작", "버튼 · 키보드 · 드래그"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "코스를 고르면 3·2·1 하고 출발해요."],
        ["2", "◀ ▶ 버튼이나 ← → 키로 차를 움직여요."],
        ["3", "별 코인과 ⚡ 부스터를 모아 결승선까지 달려요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "jump",
      kind: "game",
      title: "몽글 구름 점프맵",
      emoji: ["☁️", "⛰️", "🏁"],
      badge: "PLAY",
      desc: "구름과 발판을 콩콩 밟고 위로 올라가요. 초원 언덕부터 축하 불꽃 피날레까지 열다섯 코스, 체크포인트와 별을 모아 정상 깃발을 만져요.",
      chips: ["열다섯 코스", "주인공 3명", "무료"],
      href: JUMP_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "위로만 올라가는 어린이 점프맵이에요. 발판을 왼쪽·오른쪽으로 옮겨 가며 점프해 정상 깃발을 만지면 클리어예요. 넘어져도 체크포인트에서 다시 출발하고, 스프링 구름은 훨씬 높이 튕겨 줘요. 해돋이·사탕·회전목마·눈꽃·조개 해변·풍선·버섯·수정·우주·불꽃까지 열다섯 가지 놀이터를 지나 정상에 닿아요. 성우·은우·아리 중 주인공을 골라 시작할 수 있어요.",
      stats: [
        ["코스", "15개"],
        ["발판", "12~20개"],
        ["주인공", "성우 · 은우 · 아리"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "◀ ▶ 로 움직이고 점프로 발판을 밟아 올라가요."],
        ["2", "체크포인트를 지나면 넘어져도 그 자리에서 다시 시작해요."],
        ["3", "별을 모으고 정상 깃발을 만지면 별 1~3개를 받아요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "break",
      kind: "game",
      title: "몽글 송판 격파",
      emoji: ["🥋", "🪵", "⭐"],
      badge: "PLAY",
      desc: "가운데를 노려 쩍! 움직이는 막대가 노란 칸에 왔을 때 치면 송판이 와르르. 얇은 송판부터 전설의 황금 송판까지 열 단계!",
      chips: ["열 단계", "주인공 3명", "무료"],
      href: BREAK_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "도장에서 송판을 깨는 어린이 격파 놀이예요. 움직이는 막대가 노란 칸 한가운데에 왔을 때 쩍! 하고 치면 한 번에 다 깨지는 '완벽 격파'가 나와요. 단계마다 5~7개의 송판 묶음이 차례로 나오고, 한 묶음에 세 번까지 도전할 수 있어요. 얼음·벽돌·파란띠·폭풍·대리석·크리스탈을 지나 전설의 황금 송판까지 열 단계예요. 성우·은우·아리 중 주인공을 골라 시작해요.",
      stats: [
        ["단계", "10개"],
        ["한 단계", "송판 더미 5~7개"],
        ["주인공", "성우 · 은우 · 아리"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "움직이는 막대가 노란 칸에 오면 Space·탭으로 쩍!"],
        ["2", "한가운데를 맞히면 완벽 격파로 송판이 통째로 깨져요."],
        ["3", "별 1~3개를 모아 다음 단계를 열어요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "chess",
      kind: "game",
      title: "몽글 체스",
      emoji: ["♟️", "👑", "♞"],
      badge: "PLAY",
      desc: "AI와 대결하거나 둘이서 번갈아 두는 어린이 체스! 기물을 누르면 갈 수 있는 칸이 반짝이고, 힌트와 한 수 무르기가 도와줘요.",
      chips: ["AI 3단계", "둘이서 두기", "무료"],
      href: CHESS_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "성우·은우·아리와 함께 두는 어린이 체스예요. AI와 대결(쉬움·보통·어려움)하거나 한 기기에서 둘이서 번갈아 둘 수 있어요. 기물을 누르면 갈 수 있는 칸이 반짝이고, 힌트 버튼과 한 수 무르기 버튼이 계속 도와줘요. 캐슬링, 앙파상, 폰 승격, 체크·체크메이트·무승부까지 정식 체스 규칙으로 진행돼요.",
      stats: [
        ["모드", "AI · 둘이서"],
        ["AI 실력", "쉬움 · 보통 · 어려움"],
        ["규칙", "정식 체스"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "내 기물을 누르면 갈 수 있는 칸이 반짝여요. 반짝이는 칸을 누르면 한 수!"],
        ["2", "막히면 💡 힌트, 잘못 뒀으면 ↩️ 한 수 무르기로 되돌려요."],
        ["3", "상대 왕을 체크메이트하면 승리! 승·무·패 기록이 저장돼요."]
      ],
      cta: "▶ 바로 플레이"
    },
    {
      id: "christmas",
      kind: "game",
      title: "몽글 크리스마스 선물 대작전",
      emoji: ["🎄", "🎁", "🪀"],
      badge: "PLAY",
      desc: "쏟아지는 크리스마스 선물을 썰매 바구니로 받아요! 반짝이는 보라색 요요를 잡으면 잭팟, 사탕 지팡이 피버와 다섯 단계 불꽃 피날레까지!",
      chips: ["다섯 단계", "주인공 3명", "무료"],
      href: CHRISTMAS_URL,
      status: "지금 바로 플레이",
      role: "지금 놀 수 있는 게임",
      panelTag:
        "눈 내리는 크리스마스 마을에서 성우·은우·아리 주인공이 산타 모자를 쓰고 썰매 바구니로 선물을 받아요. 빨강·초록·금빛 선물에 반짝이는 보라색 요요(100점 잭팟!), 사탕 지팡이는 5초 피버 타임이에요. 눈덩이·고드름에 맞으면 하트가 하나 줄고, 점수가 오르면 반짝 트리 광장·루돌프 하늘길·오로라 언덕·불꽃 피날레로 배경이 바뀌어요.",
      stats: [
        ["단계", "5단계"],
        ["조작", "끌기 · 버튼 · 키보드 · 마우스"],
        ["주인공", "성우 · 은우 · 아리"],
        ["이용료", "무료"]
      ],
      items: [
        ["1", "썰매를 좌우로 움직여 떨어지는 선물을 받아요."],
        ["2", "반짝이는 보라색 요요를 잡으면 100점 잭팟! 콤보가 쌓여요."],
        ["3", "사탕 지팡이 피버로 2배 점수를 노리고, 눈덩이·고드름은 피해요."]
      ],
      cta: "▶ 바로 플레이"
    }
  ];

  var BOOTHS = [
    {
      id: "monggeul",
      icon: "🐣",
      label: "몽글몽글 진화 놀이터",
      status: "지금 바로 입장",
      link: PLAY_URL
    },
    {
      id: "cat",
      icon: "🐱",
      label: "아리 고양이 키우기",
      status: "지금 바로 입장",
      link: CAT_URL
    },
    {
      id: "math",
      icon: "🧮",
      label: "반짝 수학 놀이터",
      status: "지금 바로 입장",
      link: MATH_URL
    },
    {
      id: "claw",
      icon: "🧸",
      label: "몽글 인형뽑기",
      status: "지금 바로 입장",
      link: CLAW_URL
    },
    {
      id: "mart",
      icon: "🛒",
      label: "몽글 마트 놀이",
      status: "지금 바로 입장",
      link: MART_URL
    },
    {
      id: "feed",
      icon: "🥕",
      label: "냠냠 먹이 던지기",
      status: "지금 바로 입장",
      link: FEED_URL
    },
    {
      id: "school",
      icon: "🏫",
      label: "몽글 학교 하루",
      status: "지금 바로 입장",
      link: SCHOOL_URL
    },
    {
      id: "cube",
      icon: "🧊",
      label: "몽글 큐브 맞추기",
      status: "지금 바로 입장",
      link: CUBE_URL
    },
    {
      id: "racing",
      icon: "🏎️",
      label: "몽글 카트 레이싱",
      status: "지금 바로 입장",
      link: RACE_URL
    },
    {
      id: "jump",
      icon: "☁️",
      label: "몽글 구름 점프맵",
      status: "지금 바로 입장",
      link: JUMP_URL
    },
    {
      id: "break",
      icon: "🥋",
      label: "몽글 송판 격파",
      status: "지금 바로 입장",
      link: BREAK_URL
    },
    {
      id: "chess",
      icon: "♟️",
      label: "몽글 체스",
      status: "지금 바로 입장",
      link: CHESS_URL
    },
    {
      id: "christmas",
      icon: "🎄",
      label: "몽글 크리스마스 선물 대작전",
      status: "지금 바로 입장",
      link: CHRISTMAS_URL
    }
  ];

  var state = {
    selected: { type: "game", id: "monggeul" },
    toastTimer: 0
  };

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function findGame(id) {
    for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i];
    return null;
  }

  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.classList.remove("is-on");
    }, 2400);
  }

  /* ---------- clock ---------- */
  var clockFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  var dateFmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  var weekFmt = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", weekday: "short" });

  function tickClock() {
    var el = $("#kst-clock");
    if (el) el.textContent = clockFmt.format(new Date()) + " KST";
  }

  function stampSceneDate() {
    var el = $("#scene-date");
    if (!el) return;
    var now = new Date();
    var parts = dateFmt.formatToParts(now);
    var map = {};
    parts.forEach(function (p) {
      map[p.type] = p.value;
    });
    el.textContent = map.year + "-" + map.month + "-" + map.day + " (" + weekFmt.format(now).replace("요일", "") + ")";
  }

  /* ---------- theme ---------- */
  function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    var btn = $("#theme-toggle");
    if (btn) {
      var dark = mode === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "밝은 화면으로 전환" : "어두운 화면으로 전환");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#0d1b24" : "#eaf7ff");
    try {
      localStorage.setItem("woo-game-theme", mode);
    } catch (e) {}
  }

  /* ---------- render: booths ---------- */
  function renderBooths() {
    var host = $("#booths");
    if (!host) return;
    host.textContent = "";
    host.classList.toggle("booths--nine", BOOTHS.length === 9);
    host.classList.toggle("booths--dense", BOOTHS.length >= 10);
    host.classList.toggle("booths--wide", BOOTHS.length > 10);
    var scene = $(".scene");
    if (scene) scene.classList.toggle("scene--tall", BOOTHS.length > 10);
    BOOTHS.forEach(function (b) {
      var wrap = h("div", "booth" + (b.link ? "" : " booth--soon"));
      wrap.dataset.id = b.id;

      var main = h("button", "booth__main");
      main.type = "button";
      main.setAttribute("aria-pressed", "false");

      main.appendChild(h("span", "booth__icon", b.icon));
      main.appendChild(h("span", "booth__label", b.label));

      var st = h("span", "booth__status");
      var dot = h("i", b.link ? "" : "t-gold");
      st.appendChild(dot);
      st.appendChild(document.createTextNode(b.status));
      main.appendChild(st);

      main.addEventListener("click", function () {
        select({ type: "booth", id: b.id });
        if (!b.link) toast("새 게임을 준비하고 있어요. 조금만 기다려 주세요!");
      });

      wrap.appendChild(main);

      if (b.link) {
        var go = h("a", "booth__go", "▶ 입장");
        go.href = b.link;
        go.setAttribute("aria-label", b.label + " 바로 입장");
        wrap.appendChild(go);
      }

      host.appendChild(wrap);
    });
    syncActive();
  }

  /* ---------- render: figures ---------- */
  function renderFigures() {
    var host = $("#figures");
    if (!host) return;
    host.textContent = "";
    ["eunwoo", "ari", "seongwoo"].forEach(function (id) {
      var p = PEOPLE[id];
      var btn = h("button", "figure");
      btn.type = "button";
      btn.dataset.id = id;
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", p.name + " 소개 보기");

      var media = h("span", "figure__media");
      var img = document.createElement("img");
      img.src = p.img;
      img.alt = p.name + " 캐릭터";
      img.width = 700;
      img.height = 1400;
      img.loading = "eager";
      media.appendChild(img);

      var plate = h("span", "figure__plate");
      plate.appendChild(h("span", "figure__name", p.name));
      plate.appendChild(h("span", "figure__role", id === "ari" ? p.role : p.role.split(" · ")[0]));

      btn.appendChild(media);
      btn.appendChild(plate);
      btn.addEventListener("click", function () {
        select({ type: "person", id: id });
      });
      host.appendChild(btn);
    });
    syncActive();
  }

  /* ---------- render: game cards ---------- */
  function renderGames() {
    var host = $("#games-grid");
    if (!host) return;
    host.textContent = "";
    GAMES.forEach(function (g) {
      var card = h("article", "game-card" + (g.soon ? " game-card--soon" : ""));
      card.dataset.id = g.id;

      var art = h("div", "game-card__art");
      art.setAttribute("aria-hidden", "true");
      (g.emoji || []).forEach(function (e) {
        art.appendChild(h("em", null, e));
      });
      var badge = h("span", "game-card__badge" + (g.soon ? " game-card__badge--soon" : ""), g.badge);
      art.appendChild(badge);
      card.appendChild(art);

      var body = h("div", "game-card__body");
      body.appendChild(h("h3", "game-card__title", g.title));
      body.appendChild(h("p", "game-card__desc", g.desc));

      var chips = h("div", "game-card__chips");
      (g.chips || []).forEach(function (c) {
        chips.appendChild(h("span", "chip", c));
      });
      body.appendChild(chips);

      var cta = h("div", "game-card__cta");
      if (g.soon) {
        var b = h("button", "btn btn--ghost", "준비 중이에요");
        b.type = "button";
        b.addEventListener("click", function () {
          select({ type: "game", id: g.id });
          toast(g.title + " 게임을 만들고 있어요!");
        });
        cta.appendChild(b);
      } else {
        var a = h("a", "btn btn--primary", g.cta || "▶ 바로 플레이");
        a.href = g.href;
        a.setAttribute("aria-label", g.title + " 바로 플레이");
        a.addEventListener("click", function () {
          select({ type: "game", id: g.id });
        });
        cta.appendChild(a);
        var info = h("button", "btn btn--ghost btn--sm", "소개 보기");
        info.type = "button";
        info.style.marginTop = "6px";
        info.addEventListener("click", function () {
          select({ type: "game", id: g.id });
          var panel = $("#panel");
          if (panel) panel.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        cta.appendChild(info);
      }
      body.appendChild(cta);
      card.appendChild(body);
      host.appendChild(card);
    });
  }

  /* ---------- render: panel ---------- */
  function panelActions(playGame) {
    var box = h("div", "panel__actions");
    if (playGame) {
      var play = h("a", "btn btn--primary", "게임 플레이하기 (" + playGame.title + ")");
      play.href = playGame.href;
      box.appendChild(play);
    } else {
      var soonBtn = h("button", "btn btn--ghost", "준비 중이에요 · 게임 목록 보기");
      soonBtn.type = "button";
      soonBtn.addEventListener("click", function () {
        var games = $("#games");
        if (games) games.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      box.appendChild(soonBtn);
    }
    var list = h("a", "btn btn--ghost", "게임 목록 보기");
    list.href = "#games";
    box.appendChild(list);
    return box;
  }

  function renderPanel() {
    var panel = $("#panel");
    if (!panel) return;
    panel.textContent = "";

    var sel = state.selected;
    var isPerson = sel.type === "person";
    var person = isPerson ? PEOPLE[sel.id] : null;
    var booth = sel.type === "booth" ? BOOTHS.filter(function (b) { return b.id === sel.id; })[0] : null;
    var game = sel.type === "game" ? findGame(sel.id) : booth && booth.link ? findGame(booth.id) : null;

    var eyebrow = h("span", "panel__eyebrow", isPerson ? "Player" : booth && !booth.link ? "Coming soon" : "Game booth");

    if (isPerson) {
      var av = h("div", "panel__avatar");
      var im = document.createElement("img");
      im.src = person.img;
      im.alt = "";
      av.appendChild(im);
      panel.appendChild(av);
    } else {
      var av2 = h("div", "panel__avatar");
      av2.appendChild(h("span", null, booth ? booth.icon : game && game.soon ? "🧩" : "🐣"));
      panel.appendChild(av2);
    }

    panel.appendChild(eyebrow);

    if (isPerson) {
      panel.appendChild(h("h2", "panel__title", person.name));
      panel.appendChild(h("p", "panel__role", person.role));
      panel.appendChild(h("p", "panel__tag", person.tag));

      var stats = h("div", "panel__stats");
      person.stats.forEach(function (s) {
        var box = h("div", "panel__stat");
        box.appendChild(h("span", null, s[0]));
        box.appendChild(h("strong", null, s[1]));
        stats.appendChild(box);
      });
      panel.appendChild(stats);

      panel.appendChild(h("div", "panel__subhead", "이런 걸 좋아해요"));
      var items = h("div", "panel__items");
      person.items.forEach(function (it) {
        var row = h("div", "panel__item");
        row.appendChild(h("em", null, it[0]));
        row.appendChild(h("span", null, it[1]));
        items.appendChild(row);
      });
      panel.appendChild(items);

      panel.appendChild(panelActions(findGame("monggeul")));
      panel.appendChild(
        h(
          "p",
          "panel__foot",
          isPerson && person.id === "ari"
            ? "아리는 놀이터 마스코트예요. 고양이 키우기와 여러 게임에서 만날 수 있어요."
            : "성우와 은우는 이 놀이터의 주인공이에요. 게임에서 만나요!"
        )
      );
      return;
    }

    // booth or game
    if (booth && !booth.link) {
      var soonGame = GAMES.filter(function (g) { return g.soon; });
      panel.appendChild(h("h2", "panel__title", booth.label));
      panel.appendChild(h("p", "panel__role", "다음 놀이를 준비하고 있어요"));
      panel.appendChild(
        h(
          "p",
          "panel__tag",
          "성우와 은우가 새 게임을 만들고 있어요. 완성되면 이 자리에서 바로 열 수 있어요. 그동안 몽글몽글 진화 놀이터에서 먼저 놀아 보세요!"
        )
      );

      var stats2 = h("div", "panel__stats");
      [["지금 플레이", GAMES.filter(function (g) { return !g.soon; }).length + "개"], ["준비 중", soonGame.length + "개"], ["업데이트", "곧"], ["이용료", "무료"]].forEach(function (s) {
        var box = h("div", "panel__stat");
        box.appendChild(h("span", null, s[0]));
        box.appendChild(h("strong", null, s[1]));
        stats2.appendChild(box);
      });
      panel.appendChild(stats2);

      panel.appendChild(h("div", "panel__subhead", "준비 중인 게임"));
      var items2 = h("div", "panel__items");
      soonGame.forEach(function (g) {
        var row = h("div", "panel__item");
        row.appendChild(h("em", null, g.emoji ? g.emoji[0] : "🎮"));
        row.appendChild(h("span", null, g.title + " · " + g.status));
        items2.appendChild(row);
      });
      panel.appendChild(items2);

      panel.appendChild(panelActions(findGame("monggeul")));
      panel.appendChild(h("p", "panel__foot", "새 게임 소식은 이 페이지에서 가장 먼저 알려 드려요."));
      return;
    }

    if (!game) return;

    panel.appendChild(h("h2", "panel__title", game.title));
    panel.appendChild(h("p", "panel__role", game.role));
    panel.appendChild(h("p", "panel__tag", game.panelTag));

    var stats3 = h("div", "panel__stats");
    game.stats.forEach(function (s) {
      var box = h("div", "panel__stat");
      box.appendChild(h("span", null, s[0]));
      box.appendChild(h("strong", null, s[1]));
      stats3.appendChild(box);
    });
    panel.appendChild(stats3);

    panel.appendChild(h("div", "panel__subhead", game.soon ? "이렇게 놀아요" : "놀이 방법"));
    var items3 = h("div", "panel__items");
    game.items.forEach(function (it) {
      var row = h("div", "panel__item");
      row.appendChild(h("em", null, it[0]));
      row.appendChild(h("span", null, it[1]));
      items3.appendChild(row);
    });
    panel.appendChild(items3);

    panel.appendChild(panelActions(game.soon ? null : game));
    panel.appendChild(
      h("p", "panel__foot", game.soon ? "완성되면 이 자리에서 바로 입장할 수 있어요." : "휴대폰·태블릿·컴퓨터 모두에서 플레이할 수 있어요.")
    );
  }

  function syncActive() {
    var sel = state.selected;
    document.querySelectorAll(".booth").forEach(function (el) {
      var on = sel.type === "booth" && el.dataset.id === sel.id;
      el.classList.toggle("is-active", on);
      var main = el.querySelector(".booth__main");
      if (main) main.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll(".game-card").forEach(function (el) {
      var on = sel.type === "game" && el.dataset.id === sel.id;
      el.classList.toggle("is-active", on);
    });
    document.querySelectorAll(".figure").forEach(function (el) {
      var on = sel.type === "person" && el.dataset.id === sel.id;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function select(sel) {
    state.selected = sel;
    syncActive();
    renderPanel();
  }

  /* ---------- boot ---------- */
  function boot() {
    try {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    } catch (e) {}

    renderBooths();
    renderFigures();
    renderGames();
    renderPanel();
    tickClock();
    stampSceneDate();
    setInterval(tickClock, 1000);

    var themeBtn = $("#theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        toast(next === "dark" ? "저녁 놀이터로 바꿨어요" : "낮 놀이터로 바꿨어요");
      });
    }

    var refreshBtn = $("#refresh-btn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", function () {
        refreshBtn.classList.add("is-spinning");
        setTimeout(function () {
          refreshBtn.classList.remove("is-spinning");
        }, 720);
        renderBooths();
        renderFigures();
        renderGames();
        renderPanel();
        tickClock();
        toast("놀이터를 새로 열었어요");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
