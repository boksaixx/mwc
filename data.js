/*
 * MWC 필수 영어 문장 데이터
 * 각 문장: [영어, 한국어 뜻, 한글 발음 힌트, 중요도(1=필수, 2=중요, 3=있으면 좋음), 메모(선택)]
 *
 * 자리표시자 (설정 화면에서 한 번 바꾸면 모든 문장에 자동 반영)
 *   {VP}  부사장님 영어 호칭 (예: Mr. Kim)      {VPK} 한국어 호칭 (예: 김 부사장님)   {VPP} 발음 (예: 미스터 킴)
 *   {ME}  내 영어 이름 (예: Bok)                 {MEP} 발음 (예: 복)
 *   {HALL} 부스 홀 번호 (예: 3)
 *
 * 새 문장은 각 상황의 "맨 끝"에 추가하세요. 순서가 바뀌면 학습 기록이 섞여요.
 */
window.MWC_DATA = {
  version: 2,
  categories: [
    {
      id: "survive",
      name: "못 알아들을 때",
      desc: "가장 먼저 익힐 생존 문장. 모르면 되묻고, 확인하고, 넘기면 돼요.",
      phrases: [
        ["Sorry, could you say that again?","죄송해요, 다시 한번 말씀해 주시겠어요?","쏘리, 쿠쥬 쎄이 댓 어게인?",1],
        ["Could you speak a little more slowly, please?","조금만 천천히 말씀해 주시겠어요?","쿠쥬 스픽 어 리를 모어 슬로울리, 플리즈?",1],
        ["Sorry, I didn't catch that.","죄송해요, 못 알아들었어요.","쏘리, 아이 디든 캐치 댓",1],
        ["Just to confirm, three o'clock, right?","확인차 여쭤볼게요, 3시 맞죠?","저스트 투 컨펌, 쓰리 어클락, 라잇?",1,"숫자, 시간, 장소는 꼭 이렇게 되물어 확인하세요"],
        ["Could you type it on my phone?","제 휴대폰에 입력해 주시겠어요?","쿠쥬 타입 잇 온 마이 폰?",1,"메모 앱을 열어 건네면서"],
        ["Let me get a colleague who can help you.","도와드릴 수 있는 동료를 불러올게요.","렛 미 겟 어 칼리그 후 캔 헬프 유",1,"어려운 질문엔 이 한마디면 충분해요"],
        ["I'm not the right person for that, but let me find someone who is.","제가 답할 수 있는 부분은 아니지만, 담당자를 찾아 드릴게요.","아임 낫 더 라잇 퍼슨 포 댓, 벗 렛 미 파인드 썸원 후 이즈",1],
        ["One moment, please. I'll be right back.","잠시만요. 금방 돌아올게요.","원 모먼트, 플리즈. 아일 비 라잇 백",1],
        ["I'm not sure. Let me check and get back to you.","확실하지 않아요. 확인하고 다시 말씀드릴게요.","아임 낫 슈어. 렛 미 체크 앤 겟 백 투 유",1],
        ["Sorry, my English is not very good.","죄송해요, 제가 영어를 잘 못해요.","쏘리, 마이 잉글리시 이즈 낫 베리 굿",1],
        ["Good, thanks. How about you?","좋아요, 고마워요. 그쪽은요?","굿, 땡스. 하우 어바웃 유?",1,"How are you? / How's it going? 에 대한 대답"],
        ["Excuse me.","실례합니다. / 잠시만요.","익스큐즈 미",1],
        ["Yes, of course.","네, 물론이죠.","예스, 오브 코스",1],
        ["Thank you very much.","정말 감사합니다.","땡큐 베리 머치",1],
        ["No problem.","괜찮아요. / 문제없어요.","노 프라블럼",2],
        ["Got it.","알겠어요.","갓 잇",2],
        ["That's right.","맞아요.","댓츠 라잇",2],
        ["Could you spell that for me?","철자를 불러 주시겠어요?","쿠쥬 스펠 댓 포 미?",2,"이름, 회사명 받을 때"],
        ["Could you show me on the map?","지도에서 보여 주시겠어요?","쿠쥬 쇼 미 온 더 맵?",2],
        ["Here you are.","여기 있어요. (건네면서)","히어 유 아",1,"배지·여권·명함을 보여 달라고 할 때"],
        ["Yes, everything's fine, thank you.","네, 다 괜찮아요. 고마워요.","예스, 에브리띵즈 파인, 땡큐",1,"Is everything okay? 에 대한 대답"],
        ["Sure, how can I help?","네, 무엇을 도와드릴까요?","슈어, 하우 캔 아이 헬프?",1],
        ["What does that mean?","그게 무슨 뜻이에요?","왓 더즈 댓 민?",1],
        ["Could you say that in a different way?","다른 말로 설명해 주시겠어요?","쿠쥬 쎄이 댓 인 어 디퍼런트 웨이?",2],
        ["Let me write it down.","적어 둘게요.","렛 미 라잇 잇 다운",2],
        ["Is it okay if I use a translation app?","번역 앱을 써도 될까요?","이즈 잇 오케이 이프 아이 유즈 어 트랜슬레이션 앱?",1],
        ["Let me double-check.","다시 한번 확인해 볼게요.","렛 미 더블 체크",1],
        ["I'm sorry for the confusion.","혼란을 드려 죄송해요.","아임 쏘리 포 더 컨퓨전",2]
      ]
    },
    {
      id: "booth",
      name: "부스 응대",
      desc: "방문객 맞이부터 안내, 데모 연결, 배지 스캔, 배웅까지.",
      phrases: [
        ["Hi, welcome to LG U+!","안녕하세요, LG유플러스에 오신 걸 환영합니다!","하이, 웰컴 투 엘지 유플러스!",1],
        ["Please feel free to look around.","편하게 둘러보세요.","플리즈 필 프리 투 룩 어라운드",1],
        ["Are you looking for anyone in particular?","특별히 찾으시는 분 계세요?","아 유 루킹 포 애니원 인 파티큘러?",1],
        ["Do you have a meeting scheduled with us?","저희와 미팅 약속이 있으세요?","두 유 해브 어 미팅 스케줄드 위드 어스?",1],
        ["May I ask which company you're with?","어느 회사에서 오셨는지 여쭤봐도 될까요?","메이 아이 애스크 위치 컴퍼니 유어 위드?",1],
        ["May I have your name, please?","성함을 알려 주시겠어요?","메이 아이 해브 유어 네임, 플리즈?",1],
        ["Let me check. Please wait here for a moment.","확인해 볼게요. 여기서 잠시만 기다려 주세요.","렛 미 체크. 플리즈 웨잇 히어 포 어 모먼트",1],
        ["Someone will be right with you.","담당자가 곧 올 거예요.","썸원 윌 비 라잇 위드 유",1],
        ["Please have a seat.","앉으세요.","플리즈 해브 어 씻",1],
        ["Can I get you something to drink? We have coffee, tea, and water.","마실 것 드릴까요? 커피, 차, 물이 있어요.","캔 아이 겟 유 썸띵 투 드링크? 위 해브 커피, 티, 앤 워터",1],
        ["Would you like to see a demo?","데모 보시겠어요?","우쥬 라익 투 씨 어 데모?",1],
        ["One of our specialists will walk you through it.","저희 전문가가 안내해 드릴 거예요.","원 오브 아워 스페셜리스츠 윌 워크 유 쓰루 잇",1],
        ["Here's our brochure.","저희 브로슈어예요.","히어즈 아워 브로슈어",1],
        ["This way, please.","이쪽으로 오세요.","디스 웨이, 플리즈",1],
        ["May I scan your badge?","배지를 스캔해도 될까요?","메이 아이 스캔 유어 배지?",1,"방문객 정보 수집. 부스 성과로 남아요"],
        ["Could you leave your business card? We'll follow up with you.","명함을 남겨 주시겠어요? 저희가 연락드릴게요.","쿠쥬 리브 유어 비즈니스 카드? 위일 팔로우 업 위드 유",1],
        ["Thank you for stopping by.","들러 주셔서 감사합니다.","땡큐 포 스타핑 바이",1],
        ["Are you interested in anything in particular?","특별히 관심 있는 게 있으세요?","아 유 인터레스티드 인 애니띵 인 파티큘러?",2],
        ["The demo takes about five minutes.","데모는 5분 정도 걸려요.","더 데모 테익스 어바웃 파이브 미닛츠",2],
        ["Sorry, the demo is full right now. Could you wait a few minutes?","죄송해요, 지금 데모가 꽉 찼어요. 몇 분만 기다려 주시겠어요?","쏘리, 더 데모 이즈 풀 라잇 나우. 쿠쥬 웨잇 어 퓨 미닛츠?",2],
        ["You can scan this QR code for more information.","이 QR코드를 찍으시면 자세한 정보를 보실 수 있어요.","유 캔 스캔 디스 큐알 코드 포 모어 인포메이션",2],
        ["Our meeting rooms are by appointment only.","회의실은 예약하신 분만 이용하실 수 있어요.","아워 미팅 룸즈 아 바이 어포인트먼트 온리",2],
        ["It's over there, on the left.","저쪽 왼편에 있어요.","잇츠 오버 데어, 온 더 레프트",2,"화장실, 회의실 위치를 물을 때. 오른쪽은 on the right"],
        ["Enjoy the rest of the show!","남은 전시 즐겁게 보세요!","인조이 더 레스트 오브 더 쇼!",2],
        ["Would you like me to take a picture for you?","사진 찍어 드릴까요?","우쥬 라익 미 투 테익 어 픽처 포 유?",3],
        ["Sorry, I'll be right with you.","죄송해요, 금방 갈게요.","쏘리, 아일 비 라잇 위드 유",1,"다른 손님 응대 중일 때"],
        ["Do you have a minute? Let me show you our latest demo.","잠깐 시간 괜찮으세요? 저희 최신 데모를 보여 드릴게요.","두 유 해브 어 미닛? 렛 미 쇼 유 아워 레이티스트 데모",2],
        ["Please take one.","하나 가져가세요.","플리즈 테익 원",2,"기념품, 브로슈어를 권할 때"],
        ["We're closing for today. Please come back tomorrow.","오늘은 마감이에요. 내일 다시 와 주세요.","위어 클로징 포 투데이. 플리즈 컴 백 투모로우",2],
        ["The booth opens at nine tomorrow.","부스는 내일 9시에 열어요.","더 부스 오픈즈 앳 나인 투모로우",2],
        ["Are you here for the meeting with {VP}?","부사장님과 미팅 때문에 오셨어요?","아 유 히어 포 더 미팅 위드 {VPP}?",1],
        ["Please follow me.","저를 따라오세요.","플리즈 팔로우 미",1],
        ["Please be careful with the demo equipment.","데모 장비는 조심히 다뤄 주세요.","플리즈 비 케어풀 위드 더 데모 이큅먼트",2]
      ]
    },
    {
      id: "vp",
      name: "부사장님 의전",
      desc: "소개, 대기, 동선 안내, 시간 관리, 일정 변경 사과. 호칭은 설정에서 바꾸세요.",
      phrases: [
        ["Let me introduce {VP}, our Executive Vice President and head of B2B business.","{VPK}을 소개해 드릴게요. B2B 사업을 총괄하시는 부사장님이세요.","렛 미 인트로듀스 {VPP}, 아워 이그제큐티브 바이스 프레지던트 앤 헤드 오브 비투비 비즈니스",1,"의전의 첫 문장. 꼭 입에 붙이세요"],
        ["{VP} is looking forward to meeting you.","부사장님께서 만나 뵙기를 기대하고 계세요.","{VPP} 이즈 루킹 포워드 투 미팅 유",1],
        ["{VP} is on the way and will be here in about five minutes.","부사장님께서 오시는 중이고, 5분 정도 후에 도착하세요.","{VPP} 이즈 온 더 웨이 앤 윌 비 히어 인 어바웃 파이브 미닛츠",1],
        ["Sorry to keep you waiting. {VP} is running a few minutes late.","기다리게 해서 죄송해요. 부사장님께서 몇 분 늦어지고 계세요.","쏘리 투 킵 유 웨이팅. {VPP} 이즈 러닝 어 퓨 미닛츠 레잇",1],
        ["{VP} will speak in Korean, and our interpreter will translate.","부사장님께서는 한국어로 말씀하시고, 통역사가 통역해 드릴 거예요.","{VPP} 윌 스픽 인 코리안, 앤 아워 인터프리터 윌 트랜슬레잇",1],
        ["Please, after you.","먼저 가시죠. / 먼저 들어가세요.","플리즈, 애프터 유",1,"문, 엘리베이터 앞에서 손님에게 길을 양보할 때"],
        ["Shall we head to the meeting room?","회의실로 가실까요?","쉘 위 헤드 투 더 미팅 룸?",1],
        ["Let me show you around our booth.","저희 부스를 안내해 드릴게요.","렛 미 쇼 유 어라운드 아워 부스",1],
        ["I'm sorry to interrupt, but we need to wrap up in five minutes.","말씀 중에 죄송하지만, 5분 후에 마무리해야 해요.","아임 쏘리 투 인터럽트, 벗 위 니드 투 랩 업 인 파이브 미닛츠",1,"의전 담당자가 가장 많이 쓰는 문장"],
        ["I'm afraid we have to leave for our next meeting.","아쉽지만 다음 미팅 때문에 이제 가 봐야 할 것 같아요.","아임 어프레이드 위 해브 투 리브 포 아워 넥스트 미팅",1],
        ["Would you mind if we took a quick photo together?","같이 사진 한 장 찍어도 될까요?","우쥬 마인드 이프 위 툭 어 퀵 포토 투게더?",1],
        ["I'm very sorry, but {VP}'s schedule has changed.","정말 죄송하지만, 부사장님 일정이 변경되었어요.","아임 베리 쏘리, 벗 {VPP}즈 스케줄 해즈 체인지드",1],
        ["Would tomorrow morning work for you instead?","대신 내일 오전은 괜찮으세요?","우드 투모로우 모닝 워크 포 유 인스테드?",1],
        ["The car is waiting at the entrance.","차가 입구에서 기다리고 있어요.","더 카 이즈 웨이팅 앳 디 엔트런스",1],
        ["Thank you for making time for us today.","오늘 시간 내 주셔서 감사합니다.","땡큐 포 메이킹 타임 포 어스 투데이",1],
        ["{VP} is in a meeting right now.","부사장님께서는 지금 미팅 중이세요.","{VPP} 이즈 인 어 미팅 라잇 나우",2],
        ["Please have a seat here.","이쪽에 앉으세요.","플리즈 해브 어 씻 히어",2,"손님 자리를 안내할 때. 상석은 보통 문에서 먼 쪽"],
        ["Could {VP} say a few words?","부사장님께서 잠깐 인사 말씀을 하셔도 될까요?","쿠드 {VPP} 쎄이 어 퓨 워즈?",2],
        ["{VP} would like to visit your booth.","부사장님께서 귀사 부스를 방문하고 싶어 하세요.","{VPP} 우드 라익 투 비짓 유어 부스",2],
        ["Here is {VP}'s business card.","부사장님 명함입니다.","히어 이즈 {VPP}즈 비즈니스 카드",2],
        ["We'll send you a summary of today's meeting.","오늘 미팅 내용을 정리해서 보내 드릴게요.","위일 센드 유 어 써머리 오브 투데이즈 미팅",2],
        ["May I take your coat?","외투 받아 드릴까요?","메이 아이 테익 유어 코트?",3],
        ["Let me check {VP}'s schedule.","부사장님 일정을 확인해 볼게요.","렛 미 체크 {VPP}즈 스케줄",1],
        ["{VP} has about twenty minutes for this meeting.","부사장님께서 이 미팅에 20분 정도 시간이 있으세요.","{VPP} 해즈 어바웃 트웬티 미닛츠 포 디스 미팅",1,"미팅 시작 전에 미리 시간을 알려 두면 끊기가 쉬워요"],
        ["Could we push the meeting back fifteen minutes?","미팅을 15분 늦출 수 있을까요?","쿠드 위 푸시 더 미팅 백 피프틴 미닛츠?",1],
        ["We're stuck in traffic. We'll be about ten minutes late.","차가 막혀서 10분 정도 늦을 것 같아요.","위어 스턱 인 트래픽. 위일 비 어바웃 텐 미닛츠 레잇",1],
        ["We're on our way. We'll be there in five minutes.","가는 중이에요. 5분 후에 도착해요.","위어 온 아워 웨이. 위일 비 데어 인 파이브 미닛츠",1],
        ["{VP} has to take an urgent call. Please give us a moment.","부사장님께서 급한 전화를 받으셔야 해요. 잠시만 기다려 주세요.","{VPP} 해즈 투 테익 언 어전트 콜. 플리즈 기브 어스 어 모먼트",2],
        ["{VP} will join you after the keynote.","부사장님께서 기조연설 끝나고 합류하실 거예요.","{VPP} 윌 조인 유 애프터 더 키노트",2],
        ["Could we start a few minutes early?","몇 분 일찍 시작할 수 있을까요?","쿠드 위 스타트 어 퓨 미닛츠 얼리?",2],
        ["Is there a quiet place where {VP} can rest?","부사장님께서 잠깐 쉬실 조용한 곳이 있을까요?","이즈 데어 어 콰이엇 플레이스 웨어 {VPP} 캔 레스트?",2],
        ["Could you take a photo of us, please?","저희 사진 좀 찍어 주시겠어요?","쿠쥬 테익 어 포토 오브 어스, 플리즈?",1],
        ["We'd like to give you a small gift from Korea.","한국에서 가져온 작은 선물을 드리고 싶어요.","위드 라익 투 기브 유 어 스몰 기프트 프롬 코리아",1],
        ["It's a traditional Korean gift. We hope you like it.","한국 전통 선물이에요. 마음에 드셨으면 좋겠어요.","잇츠 어 트래디셔널 코리안 기프트. 위 호프 유 라익 잇",2],
        ["{VP} really enjoyed the conversation.","부사장님께서 대화가 정말 즐거우셨대요.","{VPP} 리얼리 인조이드 더 컨버세이션",2],
        ["Could you send us the photos later?","사진은 나중에 보내 주시겠어요?","쿠쥬 센드 어스 더 포토즈 레이터?",2]
      ]
    },
    {
      id: "relay",
      name: "말씀 전달하기",
      desc: "통역사가 없을 때 부사장님 말씀을 짧게 전하거나, 통역을 부를 때.",
      phrases: [
        ["{VP} says thank you for coming.","부사장님께서 와 주셔서 감사하다고 하세요.","{VPP} 쎄즈 땡큐 포 커밍",1],
        ["Let me ask {VP}. One moment, please.","부사장님께 여쭤볼게요. 잠시만요.","렛 미 애스크 {VPP}. 원 모먼트, 플리즈",1],
        ["Let me call our interpreter.","통역사를 부를게요.","렛 미 콜 아워 인터프리터",1],
        ["Our interpreter will be here in a minute.","통역사가 곧 올 거예요.","아워 인터프리터 윌 비 히어 인 어 미닛",1],
        ["Could you say that again, so I can tell {VP} correctly?","부사장님께 정확히 전달하려고 하는데, 다시 한번 말씀해 주시겠어요?","쿠쥬 쎄이 댓 어게인, 쏘 아이 캔 텔 {VPP} 커렉틀리?",1],
        ["{VP} would like to know more about your company.","부사장님께서 귀사에 대해 더 알고 싶어 하세요.","{VPP} 우드 라익 투 노우 모어 어바웃 유어 컴퍼니",1],
        ["{VP} would like to ask if you have time for a short meeting.","부사장님께서 짧게 미팅할 시간이 있으신지 여쭤보세요.","{VPP} 우드 라익 투 애스크 이프 유 해브 타임 포 어 쇼트 미팅",1],
        ["{VP} agrees.","부사장님께서도 동의하세요.","{VPP} 어그리즈",2],
        ["{VP} would like to discuss this further after the show.","부사장님께서 전시 이후에 더 논의하고 싶어 하세요.","{VPP} 우드 라익 투 디스커스 디스 퍼더 애프터 더 쇼",2],
        ["{VP} would like to invite you to dinner.","부사장님께서 저녁 식사에 초대하고 싶어 하세요.","{VPP} 우드 라익 투 인바잇 유 투 디너",2],
        ["{VP} hopes to see you in Seoul.","부사장님께서 서울에서 뵙기를 바라세요.","{VPP} 호웁스 투 씨 유 인 서울",2],
        ["Let me explain this to {VP} in Korean.","부사장님께 한국어로 설명드릴게요.","렛 미 익스플레인 디스 투 {VPP} 인 코리안",1],
        ["{VP} would like to thank you for your hospitality.","부사장님께서 환대에 감사드린다고 하세요.","{VPP} 우드 라익 투 땡큐 포 유어 하스피탤리티",2],
        ["{VP} would like to know when you're visiting Korea.","부사장님께서 언제 한국에 오시는지 궁금해하세요.","{VPP} 우드 라익 투 노우 웬 유어 비지팅 코리아",2],
        ["{VP} is asking about the price.","부사장님께서 가격을 물어보세요.","{VPP} 이즈 애스킹 어바웃 더 프라이스",2]
      ]
    },
    {
      id: "visit",
      name: "타사 부스·외부 미팅",
      desc: "부사장님 모시고 파트너사 부스나 호텔 미팅에 갈 때.",
      phrases: [
        ["Hello, we're from LG U+. We have a meeting at ten with Ms. Garcia.","안녕하세요, LG유플러스에서 왔어요. 10시에 가르시아 님과 미팅이 있어요.","헬로, 위어 프롬 엘지 유플러스. 위 해브 어 미팅 앳 텐 위드 미즈 가르시아",1,"시간과 상대 이름만 바꿔 말하세요"],
        ["Our Executive Vice President, {VP}, is here for the meeting.","저희 부사장님께서 미팅 때문에 오셨어요.","아워 이그제큐티브 바이스 프레지던트, {VPP}, 이즈 히어 포 더 미팅",1],
        ["Could you let them know we've arrived?","저희가 도착했다고 전해 주시겠어요?","쿠쥬 렛 뎀 노우 위브 어라이브드?",1],
        ["Could you tell me where this booth is?","이 부스가 어디 있는지 알려 주시겠어요? (지도를 보여주며)","쿠쥬 텔 미 웨어 디스 부스 이즈?",1],
        ["Which hall is it in?","몇 홀에 있어요?","위치 홀 이즈 잇 인?",1],
        ["Is it far from here? How long does it take to walk?","여기서 멀어요? 걸어서 얼마나 걸려요?","이즈 잇 파 프롬 히어? 하우 롱 더즈 잇 테익 투 워크?",1,"MWC 전시장은 끝에서 끝까지 걸어서 15분 넘게 걸려요"],
        ["We're a little early. We'll wait here.","조금 일찍 왔어요. 여기서 기다릴게요.","위어 어 리를 얼리. 위일 웨잇 히어",2],
        ["Thank you for having us.","초대해 주셔서 감사합니다.","땡큐 포 해빙 어스",1],
        ["Thank you for the tour. It was very impressive.","안내 감사합니다. 정말 인상 깊었어요.","땡큐 포 더 투어. 잇 워즈 베리 임프레시브",1],
        ["Could we get a copy of the presentation?","발표 자료를 받을 수 있을까요?","쿠드 위 겟 어 카피 오브 더 프레젠테이션?",2],
        ["We have to go to our next meeting. Thank you again.","다음 미팅에 가야 해서요. 다시 한번 감사합니다.","위 해브 투 고 투 아워 넥스트 미팅. 땡큐 어게인",1],
        ["Do we need a special pass for this area?","이 구역은 별도 출입증이 필요한가요?","두 위 니드 어 스페셜 패스 포 디스 에어리아?",2],
        ["The meeting is at the hotel, not at the venue.","미팅은 전시장이 아니라 호텔에서 있어요.","더 미팅 이즈 앳 더 호텔, 낫 앳 더 베뉴",2]
      ]
    },
    {
      id: "ops",
      name: "부스 운영·스태프",
      desc: "현지 스태프 지시, VIP 대비, 언론·경쟁사 응대.",
      phrases: [
        ["Could you take care of this guest, please?","이 손님 좀 맡아 주시겠어요?","쿠쥬 테익 케어 오브 디스 게스트, 플리즈?",1,"현지 스태프·호스트에게"],
        ["Please take this guest to the meeting room.","이 손님을 회의실로 안내해 주세요.","플리즈 테익 디스 게스트 투 더 미팅 룸",1],
        ["Can you find someone who can explain this demo?","이 데모 설명할 수 있는 사람 좀 찾아 줄래요?","캔 유 파인드 썸원 후 캔 익스플레인 디스 데모?",1],
        ["A VIP is arriving in ten minutes.","10분 후에 VIP가 도착해요.","어 브이아이피 이즈 어라이빙 인 텐 미닛츠",1],
        ["Please keep this area clear.","이 구역은 비워 두세요.","플리즈 킵 디스 에어리아 클리어",1],
        ["Please scan the badges of all visitors.","모든 방문객의 배지를 스캔해 주세요.","플리즈 스캔 더 배지즈 오브 올 비지터스",1],
        ["For press inquiries, please contact our PR team.","언론 문의는 저희 홍보팀에 해 주세요.","포 프레스 인콰이어리즈, 플리즈 컨택트 아워 피알 팀",1],
        ["I'm sorry, I can't comment on that.","죄송하지만, 그 부분은 말씀드리기 어려워요.","아임 쏘리, 아이 캔트 카멘트 온 댓",1,"기자나 경쟁사가 민감한 질문을 할 때"],
        ["Please let me know when the guest arrives.","손님이 도착하면 알려 주세요.","플리즈 렛 미 노우 웬 더 게스트 어라이브즈",1],
        ["We're running out of brochures. Could you bring more?","브로슈어가 떨어져 가요. 더 가져다줄래요?","위어 러닝 아웃 오브 브로슈어즈. 쿠쥬 브링 모어?",2],
        ["May I ask which media outlet you're with?","어느 매체에서 오셨는지 여쭤봐도 될까요?","메이 아이 애스크 위치 미디어 아웃렛 유어 위드?",2],
        ["Sorry, no filming in this area, please.","죄송하지만, 이 구역은 영상 촬영이 안 돼요.","쏘리, 노 필밍 인 디스 에어리아, 플리즈",2],
        ["Who's in charge of the demo today?","오늘 데모 담당이 누구예요?","후즈 인 차지 오브 더 데모 투데이?",2],
        ["Let's take breaks in turns.","교대로 쉬세요.","렛츠 테익 브레익스 인 턴즈",2],
        ["Let's have a quick meeting at 8:30 tomorrow.","내일 8시 반에 잠깐 회의해요.","렛츠 해브 어 퀵 미팅 앳 에잇 써티 투모로우",2],
        ["Good morning, everyone. Let's go over today's schedule.","다들 좋은 아침이에요. 오늘 일정 같이 볼게요.","굿 모닝, 에브리원. 렛츠 고 오버 투데이즈 스케줄",1,"매일 아침 브리핑 시작"],
        ["We have three VIP meetings today.","오늘 VIP 미팅이 세 개 있어요.","위 해브 쓰리 브이아이피 미팅스 투데이",1],
        ["{VP} will arrive at ten.","부사장님께서 10시에 오세요.","{VPP} 윌 어라이브 앳 텐",1],
        ["Please check the guest list at the reception desk.","접수 데스크에서 손님 명단을 확인해 주세요.","플리즈 체크 더 게스트 리스트 앳 더 리셉션 데스크",1],
        ["Is meeting room A free at two?","2시에 A 회의실 비어 있어요?","이즈 미팅 룸 에이 프리 앳 투?",1],
        ["Please book meeting room B for three p.m.","오후 3시에 B 회의실 예약해 주세요.","플리즈 북 미팅 룸 비 포 쓰리 피엠",1],
        ["Please prepare coffee and water in the meeting room.","회의실에 커피와 물을 준비해 주세요.","플리즈 프리페어 커피 앤 워터 인 더 미팅 룸",1],
        ["Please don't leave the booth empty.","부스를 비워 두지 마세요.","플리즈 돈트 리브 더 부스 엠티",2],
        ["If anyone asks about pricing, please call me.","누가 가격을 물어보면 저를 불러 주세요.","이프 애니원 애스크스 어바웃 프라이싱, 플리즈 콜 미",2],
        ["Please tidy up the meeting room between meetings.","미팅 사이사이 회의실을 정리해 주세요.","플리즈 타이디 업 더 미팅 룸 비트윈 미팅스",2],
        ["How many badges did we scan today?","오늘 배지 몇 개 스캔했어요?","하우 매니 배지즈 디드 위 스캔 투데이?",2],
        ["Please send me the list of today's visitors.","오늘 방문객 명단을 보내 주세요.","플리즈 센드 미 더 리스트 오브 투데이즈 비지터스",2],
        ["Good job today. See you tomorrow at eight.","오늘 수고했어요. 내일 8시에 봐요.","굿 잡 투데이. 씨 유 투모로우 앳 에잇",1],
        ["Please wear your badge at all times.","배지는 항상 착용해 주세요.","플리즈 웨어 유어 배지 앳 올 타임즈",3],
        ["The doors open in ten minutes.","10분 후에 개장해요.","더 도어즈 오픈 인 텐 미닛츠",1],
        ["Let's do a quick check before the doors open.","개장 전에 빠르게 점검합시다.","렛츠 두 어 퀵 체크 비포 더 도어즈 오픈",2],
        ["Can someone cover the reception desk?","누가 접수 데스크 좀 봐 줄래요?","캔 썸원 커버 더 리셉션 데스크?",2]
      ]
    },
    {
      id: "setup",
      name: "부스 설치·철수",
      desc: "개막 전 설치 날과 마지막 철수 날, 시공사·업체와 대화.",
      phrases: [
        ["We're the LG U+ team. Our booth is in Hall {HALL}.","저희는 LG유플러스 팀이에요. 부스는 {HALL}홀이에요.","위어 디 엘지 유플러스 팀. 아워 부스 이즈 인 홀 {HALL}",1],
        ["Who's the project manager for our booth?","저희 부스 시공 책임자가 누구예요?","후즈 더 프로젝트 매니저 포 아워 부스?",1],
        ["When will the booth be ready?","부스는 언제 완성돼요?","웬 윌 더 부스 비 레디?",1],
        ["We need this finished by six p.m. today.","오늘 오후 6시까지 끝나야 해요.","위 니드 디스 피니시드 바이 씩스 피엠 투데이",1],
        ["Could you move this a little to the left?","이거 조금 왼쪽으로 옮겨 주시겠어요?","쿠쥬 무브 디스 어 리를 투 더 레프트?",1],
        ["Our delivery hasn't arrived yet. Could you check?","저희 배송품이 아직 안 왔어요. 확인해 주시겠어요?","아워 딜리버리 해즌트 어라이브드 옛. 쿠쥬 체크?",1],
        ["Can we test the power and the internet now?","지금 전기와 인터넷을 테스트할 수 있을까요?","캔 위 테스트 더 파워 앤 디 인터넷 나우?",1],
        ["This doesn't match the design. Could you fix it?","디자인과 달라요. 고쳐 주시겠어요?","디스 더즌트 매치 더 디자인. 쿠쥬 픽스 잇?",1],
        ["Thank you for all your hard work.","수고 많으셨어요.","땡큐 포 올 유어 하드 워크",1],
        ["The screen should be here, not there.","화면은 저기가 아니라 여기에 있어야 해요.","더 스크린 슈드 비 히어, 낫 데어",2],
        ["Where should we store the boxes?","박스는 어디에 보관하면 돼요?","웨어 슈드 위 스토어 더 박시즈?",2],
        ["The demo needs a wired internet connection.","데모에는 유선 인터넷이 필요해요.","더 데모 니즈 어 와이어드 인터넷 커넥션",2],
        ["Please clean the booth before eight tomorrow morning.","내일 아침 8시 전에 부스를 청소해 주세요.","플리즈 클린 더 부스 비포 에잇 투모로우 모닝",2],
        ["Can we leave our things here overnight? Is it secure?","밤새 짐을 두고 가도 될까요? 안전한가요?","캔 위 리브 아워 띵즈 히어 오버나잇? 이즈 잇 씨큐어?",2],
        ["Please lock the storage room.","창고 문을 잠가 주세요.","플리즈 락 더 스토리지 룸",2],
        ["Please be careful. This equipment is fragile.","조심해 주세요. 깨지기 쉬운 장비예요.","플리즈 비 케어풀. 디스 이큅먼트 이즈 프래절",2],
        ["What time can we start packing up on the last day?","마지막 날 몇 시부터 철수할 수 있어요?","왓 타임 캔 위 스타트 패킹 업 온 더 라스트 데이?",2],
        ["Please ship these boxes back to Korea.","이 박스들은 한국으로 보내 주세요.","플리즈 쉽 디즈 박시즈 백 투 코리아",2]
      ]
    },
    {
      id: "phone",
      name: "전화·문자·이메일",
      desc: "전화는 짧게 하고 문자로 받기. 문자·이메일은 이 틀을 복사해 쓰면 돼요.",
      phrases: [
        ["Hello, this is {ME} from LG U+.","여보세요, LG유플러스의 {ME}입니다.","헬로, 디스 이즈 {MEP} 프롬 엘지 유플러스",1],
        ["I'm calling to confirm our meeting tomorrow at ten.","내일 10시 미팅 확인차 전화드렸어요.","아임 콜링 투 컨펌 아워 미팅 투모로우 앳 텐",1],
        ["Sorry, the connection is bad. Could you say that again?","죄송해요, 연결이 안 좋아요. 다시 말씀해 주시겠어요?","쏘리, 더 커넥션 이즈 배드. 쿠쥬 쎄이 댓 어게인?",1],
        ["Could you send that by text message? It's easier for me.","문자로 보내 주시겠어요? 그게 저한테 더 편해요.","쿠쥬 센드 댓 바이 텍스트 메시지? 잇츠 이지어 포 미",1,"전화가 어려우면 이 문장으로 문자로 돌리세요"],
        ["I'll call you back in five minutes.","5분 후에 다시 전화드릴게요.","아일 콜 유 백 인 파이브 미닛츠",1],
        ["I'd like to make a reservation for six people at eight tonight.","오늘 밤 8시에 6명 예약하고 싶어요.","아이드 라익 투 메익 어 레저베이션 포 씩스 피플 앳 에잇 투나잇",1],
        ["Hi, I booked a car for seven thirty. Where are you now?","안녕하세요, 7시 반에 차를 예약했는데요. 지금 어디세요?","하이, 아이 북트 어 카 포 세븐 써티. 웨어 아 유 나우?",1],
        ["We're waiting at the north entrance.","북쪽 입구에서 기다리고 있어요.","위어 웨이팅 앳 더 노스 엔트런스",1],
        ["We're running about ten minutes late. Sorry for the inconvenience.","10분 정도 늦어질 것 같아요. 불편을 드려 죄송해요.","위어 러닝 어바웃 텐 미닛츠 레잇. 쏘리 포 디 인컨비니언스",1,"문자로 보내기 좋은 문장"],
        ["Thank you for meeting with us today. It was a pleasure.","오늘 만나 주셔서 감사합니다. 즐거운 시간이었어요.","땡큐 포 미팅 위드 어스 투데이. 잇 워즈 어 플레저",1,"미팅 후 감사 문자·이메일 첫 줄"],
        ["Could I speak to Mr. Lopez, please?","로페즈 님과 통화할 수 있을까요?","쿠드 아이 스픽 투 미스터 로페즈, 플리즈?",2,"상대 이름만 바꾸세요"],
        ["Could you ask them to call me back?","저한테 다시 전화 달라고 전해 주시겠어요?","쿠쥬 애스크 뎀 투 콜 미 백?",2],
        ["The name is LG U+. L, G, U, plus.","이름은 LG유플러스예요. 엘, 지, 유, 플러스.","더 네임 이즈 엘지 유플러스. 엘, 지, 유, 플러스",2],
        ["Sorry, I have to hang up now. I'll text you.","죄송해요, 지금 끊어야 해요. 문자 드릴게요.","쏘리, 아이 해브 투 행 업 나우. 아일 텍스트 유",2],
        ["Could you let me know a time that works for you?","편한 시간을 알려 주시겠어요?","쿠쥬 렛 미 노우 어 타임 댓 웍스 포 유?",2],
        ["Please find the attached file.","첨부 파일 확인 부탁드려요.","플리즈 파인드 디 어태치트 파일",2,"이메일용"],
        ["Looking forward to seeing you.","뵙기를 기대하겠습니다.","루킹 포워드 투 씽 유",2,"이메일 끝인사 앞에"],
        ["Best regards,","감사합니다. (이메일 마무리 인사)","베스트 리가즈",2,"이메일 맨 끝, 이름 바로 위에"]
      ]
    },
    {
      id: "biz",
      name: "회사·솔루션 소개",
      desc: "짧게 소개하고, 자세한 설명은 전문가에게 넘기면 돼요. (올해 전시 내용에 맞게 단어를 바꾸세요)",
      phrases: [
        ["LG U+ is one of the three major mobile carriers in Korea.","LG유플러스는 한국 3대 통신사 중 하나예요.","엘지 유플러스 이즈 원 오브 더 쓰리 메이저 모바일 캐리어스 인 코리아",1],
        ["I'm managing our B2B booth here.","저는 여기 B2B 부스 운영을 맡고 있어요.","아임 매니징 아워 비투비 부스 히어",1],
        ["We provide AI and network solutions for enterprise customers.","저희는 기업 고객에게 AI와 네트워크 솔루션을 제공해요.","위 프로바이드 에이아이 앤 네트워크 솔루션스 포 엔터프라이즈 커스터머스",1],
        ["Our specialist can tell you more about it.","저희 전문가가 더 자세히 설명해 드릴 수 있어요.","아워 스페셜리스트 캔 텔 유 모어 어바웃 잇",1],
        ["Would you like to set up a meeting with our team?","저희 팀과 미팅을 잡으시겠어요?","우쥬 라익 투 셋 업 어 미팅 위드 아워 팀?",1],
        ["We're looking for global partners.","저희는 글로벌 파트너를 찾고 있어요.","위어 루킹 포 글로벌 파트너스",1],
        ["I'll send you more information by email.","자세한 자료는 이메일로 보내 드릴게요.","아일 센드 유 모어 인포메이션 바이 이메일",1],
        ["This year, we're focusing on AI for business.","올해는 기업용 AI에 집중하고 있어요.","디스 이어, 위어 포커싱 온 에이아이 포 비즈니스",2],
        ["Here, you can see our AI contact center solution.","여기서 저희 AI 컨택센터 솔루션을 보실 수 있어요.","히어, 유 캔 씨 아워 에이아이 컨택트 센터 솔루션",2],
        ["This is our smart factory solution.","이건 저희 스마트팩토리 솔루션이에요.","디스 이즈 아워 스마트 팩토리 솔루션",2],
        ["This is a private 5G network for factories.","이건 공장용 5G 특화망이에요.","디스 이즈 어 프라이빗 파이브지 네트워크 포 팩토리즈",2],
        ["We also run large data centers in Korea.","저희는 한국에서 대형 데이터센터도 운영해요.","위 올쏘 런 라지 데이터 센터스 인 코리아",2],
        ["It helps companies cut costs and work more efficiently.","기업이 비용을 줄이고 더 효율적으로 일하도록 도와줘요.","잇 헬프스 컴퍼니즈 컷 코스츠 앤 워크 모어 이피션틀리",2],
        ["We'd love to explore partnership opportunities with you.","귀사와 협력 기회를 찾아보고 싶어요.","위드 러브 투 익스플로어 파트너십 아퍼튜니티즈 위드 유",2],
        ["What kind of business are you in?","어떤 사업을 하세요?","왓 카인드 오브 비즈니스 아 유 인?",2],
        ["Which solution interests you most?","어떤 솔루션에 가장 관심 있으세요?","위치 솔루션 인터레스츠 유 모스트?",2],
        ["Many Korean companies are already using it.","이미 많은 한국 기업이 쓰고 있어요.","매니 코리안 컴퍼니즈 아 올레디 유징 잇",3],
        ["Please try it yourself.","직접 해 보세요.","플리즈 트라이 잇 유어셀프",1],
        ["Let me introduce you to the person in charge.","담당자를 소개해 드릴게요.","렛 미 인트로듀스 유 투 더 퍼슨 인 차지",1],
        ["What exactly are you looking for?","정확히 어떤 걸 찾으세요?","왓 이그잭틀리 아 유 루킹 포?",2],
        ["Do you have a specific project in mind?","생각하시는 구체적인 프로젝트가 있으세요?","두 유 해브 어 스페시픽 프로젝트 인 마인드?",2],
        ["Our team will prepare a proposal for you.","저희 팀이 제안서를 준비해 드릴게요.","아워 팀 윌 프리페어 어 프로포절 포 유",2],
        ["We're open to working with partners in Europe.","유럽 파트너와 협력하는 데 열려 있어요.","위어 오픈 투 워킹 위드 파트너스 인 유럽",2]
      ]
    },
    {
      id: "meeting",
      name: "미팅 진행",
      desc: "미팅 잡기와 변경, 시작과 마무리, 후속 연락.",
      phrases: [
        ["Nice to meet you. I'm {ME} from LG U+.","만나서 반가워요. LG유플러스의 {ME}입니다.","나이스 투 밋 유. 아임 {MEP} 프롬 엘지 유플러스",1],
        ["Thank you for coming today.","오늘 와 주셔서 감사합니다.","땡큐 포 커밍 투데이",1],
        ["Here's my business card.","제 명함입니다.","히어즈 마이 비즈니스 카드",1],
        ["We have a meeting at two.","2시에 미팅이 있어요.","위 해브 어 미팅 앳 투",1],
        ["Our booth is in Hall {HALL}.","저희 부스는 {HALL}홀에 있어요.","아워 부스 이즈 인 홀 {HALL}",1],
        ["Would three o'clock work for you?","3시 괜찮으세요?","우드 쓰리 어클락 워크 포 유?",1],
        ["Could we move the meeting to a later time?","미팅을 조금 뒤로 미룰 수 있을까요?","쿠드 위 무브 더 미팅 투 어 레이터 타임?",1],
        ["Sorry, we're running a little late.","죄송해요, 조금 늦어지고 있어요.","쏘리, 위어 러닝 어 리를 레잇",1],
        ["Shall we get started?","시작할까요?","쉘 위 겟 스타티드?",1],
        ["Thank you for your time.","시간 내 주셔서 감사합니다.","땡큐 포 유어 타임",1],
        ["We'll follow up by email.","이메일로 후속 연락 드릴게요.","위일 팔로우 업 바이 이메일",1],
        ["Let's keep in touch.","계속 연락해요.","렛츠 킵 인 터치",1],
        ["The meeting will take about thirty minutes.","미팅은 30분 정도 걸려요.","더 미팅 윌 테익 어바웃 써티 미닛츠",2],
        ["Let's start with a quick introduction.","간단한 소개부터 할게요.","렛츠 스타트 위드 어 퀵 인트로덕션",2],
        ["Who should we contact after the show?","전시 끝나고 누구에게 연락드리면 될까요?","후 슈드 위 컨택트 애프터 더 쇼?",2],
        ["Could you send us a calendar invite?","일정 초대를 보내 주시겠어요?","쿠쥬 센드 어스 어 캘린더 인바잇?",2],
        ["Shall we wrap up here?","여기서 마무리할까요?","쉘 위 랩 업 히어?",2],
        ["Let's continue the discussion after MWC.","MWC 끝나고 이어서 논의해요.","렛츠 컨티뉴 더 디스커션 애프터 엠더블유씨",2],
        ["Let me introduce my colleagues.","제 동료들을 소개해 드릴게요.","렛 미 인트로듀스 마이 칼리그즈",1],
        ["This is our team leader for the AI business.","이분은 저희 AI 사업 팀장님이세요.","디스 이즈 아워 팀 리더 포 디 에이아이 비즈니스",2],
        ["Do you have any questions?","질문 있으세요?","두 유 해브 애니 퀘스천스?",1],
        ["We'll check internally and get back to you.","내부적으로 확인하고 다시 연락드릴게요.","위일 체크 인터널리 앤 겟 백 투 유",1,"바로 답하기 어려운 질문엔 이렇게"],
        ["Could you send us more details by email?","자세한 내용은 이메일로 보내 주시겠어요?","쿠쥬 센드 어스 모어 디테일즈 바이 이메일?",1],
        ["Is this time still okay for you?","이 시간 아직 괜찮으세요?","이즈 디스 타임 스틸 오케이 포 유?",1],
        ["Sorry, something came up. Could we reschedule?","죄송해요, 일이 생겼어요. 일정을 다시 잡을 수 있을까요?","쏘리, 썸띵 케임 업. 쿠드 위 리스케줄?",1],
        ["Could you give us a moment to discuss internally?","저희끼리 잠깐 논의할 시간을 주시겠어요?","쿠쥬 기브 어스 어 모먼트 투 디스커스 인터널리?",2]
      ]
    },
    {
      id: "small",
      name: "스몰토크",
      desc: "미팅 전후, 이동 중에 어색함을 깨는 짧은 대화.",
      phrases: [
        ["How's the show going so far?","전시 어떠세요?","하우즈 더 쇼 고잉 쏘 파?",1],
        ["Is this your first time at MWC?","MWC는 처음이세요?","이즈 디스 유어 퍼스트 타임 앳 엠더블유씨?",1],
        ["It's my first time here.","저는 여기가 처음이에요.","잇츠 마이 퍼스트 타임 히어",1],
        ["It's really busy today, isn't it?","오늘 정말 붐비네요, 그렇죠?","잇츠 리얼리 비지 투데이, 이즌잇?",1],
        ["Where are you based?","어디에서 일하세요? (회사가 어디예요?)","웨어 아 유 베이스트?",2],
        ["I'm based in Seoul.","저는 서울에서 일해요.","아임 베이스트 인 서울",2],
        ["When did you get to Barcelona?","바르셀로나에는 언제 오셨어요?","웬 디쥬 겟 투 바르셀로나?",2],
        ["How long are you staying?","얼마나 계세요?","하우 롱 아 유 스테잉?",2],
        ["The weather is great today.","오늘 날씨 정말 좋네요.","더 웨더 이즈 그레잇 투데이",2],
        ["Have you seen any interesting booths?","재미있는 부스 보셨어요?","해뷰 씬 애니 인터레스팅 부스즈?",2],
        ["Have you ever been to Korea?","한국에 가 보신 적 있어요?","해뷰 에버 빈 투 코리아?",2],
        ["I hope you have a great show.","좋은 전시 되시길 바라요.","아이 호프 유 해브 어 그레잇 쇼",2],
        ["Have you tried any good Spanish food?","맛있는 스페인 음식 드셔 보셨어요?","해뷰 트라이드 애니 굿 스패니시 푸드?",3],
        ["You should visit Korea sometime.","언제 한번 한국에 오세요.","유 슈드 비짓 코리아 썸타임",3],
        ["How was your flight?","비행은 어떠셨어요?","하우 워즈 유어 플라잇?",1],
        ["Have a good evening!","좋은 저녁 되세요!","해브 어 굿 이브닝!",1],
        ["See you tomorrow!","내일 봬요!","씨 유 투모로우!",1],
        ["Have a safe trip back.","조심히 돌아가세요.","해브 어 세이프 트립 백",1],
        ["Are you enjoying Barcelona?","바르셀로나 즐겁게 보내고 계세요?","아 유 인조잉 바르셀로나?",2],
        ["The flight was long, but I'm okay.","비행이 길었지만 괜찮아요.","더 플라잇 워즈 롱, 벗 아임 오케이",2],
        ["It's a little cold today.","오늘 좀 춥네요.","잇츠 어 리를 콜드 투데이",2],
        ["Did you sleep well?","잘 주무셨어요?","디쥬 슬립 웰?",2]
      ]
    },
    {
      id: "event",
      name: "리셉션·네트워킹",
      desc: "저녁 리셉션, 파티, 행사장에서 처음 보는 사람과 인사하고 부사장님께 소개하기.",
      phrases: [
        ["Hi, I don't think we've met. I'm {ME} from LG U+.","안녕하세요, 처음 뵙는 것 같아요. LG유플러스의 {ME}입니다.","하이, 아이 돈트 띵크 위브 멧. 아임 {MEP} 프롬 엘지 유플러스",1],
        ["Which company are you with?","어느 회사에 계세요?","위치 컴퍼니 아 유 위드?",1],
        ["May I introduce you to {VP}?","부사장님께 소개해 드려도 될까요?","메이 아이 인트로듀스 유 투 {VPP}?",1],
        ["It was great talking to you.","이야기 나눠서 즐거웠어요.","잇 워즈 그레잇 토킹 투 유",1],
        ["Excuse me, I need to go and check on {VP}.","실례지만, 부사장님을 챙겨 드려야 해서요.","익스큐즈 미, 아이 니드 투 고 앤 체크 온 {VPP}",1,"대화를 자연스럽게 끝낼 때"],
        ["Here's my card. Let's stay in touch.","제 명함이에요. 계속 연락해요.","히어즈 마이 카드. 렛츠 스테이 인 터치",1],
        ["We're here for the reception. Is this the right place?","리셉션 때문에 왔는데, 여기 맞나요?","위어 히어 포 더 리셉션. 이즈 디스 더 라잇 플레이스?",1],
        ["Are we on the guest list? LG U+, two people.","손님 명단에 저희 있나요? LG유플러스, 두 명이요.","아 위 온 더 게스트 리스트? 엘지 유플러스, 투 피플",1],
        ["What brings you to MWC?","MWC에는 어떤 일로 오셨어요?","왓 브링즈 유 투 엠더블유씨?",2],
        ["Could I get something non-alcoholic?","무알코올 음료 있을까요?","쿠드 아이 겟 썸띵 논알코홀릭?",2],
        ["I'll introduce you to our specialist tomorrow at the booth.","내일 부스에서 저희 전문가를 소개해 드릴게요.","아일 인트로듀스 유 투 아워 스페셜리스트 투모로우 앳 더 부스",2],
        ["Is there a coat check?","외투 맡기는 곳 있나요?","이즈 데어 어 코트 체크?",3],
        ["What a great event!","정말 멋진 행사네요!","왓 어 그레잇 이벤트!",3]
      ]
    },
    {
      id: "dining",
      name: "식사·접대",
      desc: "예약 확인, 주문, 계산, 손님 대접.",
      phrases: [
        ["We have a reservation for five under LG U+.","LG유플러스 이름으로 5명 예약했어요.","위 해브 어 레저베이션 포 파이브 언더 엘지 유플러스",1],
        ["A table for four, please.","4명 자리 부탁해요.","어 테이블 포 포, 플리즈",1],
        ["Could we see the menu, please?","메뉴 좀 볼 수 있을까요?","쿠드 위 씨 더 메뉴, 플리즈?",1],
        ["What do you recommend?","뭘 추천하세요?","왓 두 유 레커멘드?",1],
        ["Is there anything you don't eat?","못 드시는 음식 있으세요?","이즈 데어 애니띵 유 돈트 잇?",1,"손님 접대 전에 꼭 물어보세요"],
        ["Could we have the check, please?","계산서 주시겠어요?","쿠드 위 해브 더 체크, 플리즈?",1],
        ["Can I pay by card?","카드로 계산할 수 있나요?","캔 아이 페이 바이 카드?",1],
        ["Could I get a receipt, please?","영수증 주시겠어요?","쿠드 아이 겟 어 리씻, 플리즈?",1,"출장비 정산용. receipt의 p는 소리 안 나요"],
        ["Do you have any food allergies?","음식 알레르기 있으세요?","두 유 해브 애니 푸드 앨러지즈?",2],
        ["Could we have some water, please?","물 좀 주시겠어요?","쿠드 위 해브 썸 워터, 플리즈?",2],
        ["Please, enjoy your meal.","맛있게 드세요.","플리즈, 인조이 유어 밀",2],
        ["Cheers!","건배!","치어스!",2],
        ["Dinner is on us tonight.","오늘 저녁은 저희가 대접할게요.","디너 이즈 온 어스 투나잇",2],
        ["Thank you for a wonderful evening.","멋진 저녁 감사합니다.","땡큐 포 어 원더풀 이브닝",2],
        ["Could we have a private room?","룸(별실) 있을까요?","쿠드 위 해브 어 프라이빗 룸?",3],
        ["Card, please.","카드로 할게요.","카드, 플리즈",1,"Cash or card? 에 대한 대답"],
        ["Could we order now?","지금 주문해도 될까요?","쿠드 위 오더 나우?",2],
        ["Could you recommend a good restaurant near here?","근처에 괜찮은 식당 추천해 주시겠어요?","쿠쥬 레커멘드 어 굿 레스토랑 니어 히어?",2],
        ["Is service included?","봉사료 포함인가요?","이즈 서비스 인클루디드?",2,"스페인은 팁이 필수는 아니에요"],
        ["Could we have a table by the window?","창가 자리로 주실 수 있나요?","쿠드 위 해브 어 테이블 바이 더 윈도우?",3],
        ["Everything was delicious.","전부 맛있었어요.","에브리띵 워즈 딜리셔스",1],
        ["Could we have a few more minutes?","조금만 더 시간을 주시겠어요? (주문 전)","쿠드 위 해브 어 퓨 모어 미닛츠?",2]
      ]
    },
    {
      id: "arrive",
      name: "출국·도착·호텔",
      desc: "공항 픽업, 기사님, 부사장님 호텔 체크인, 배지 수령.",
      phrases: [
        ["Hi, are you here to pick up the LG U+ team?","안녕하세요, LG유플러스 일행 픽업 오신 분인가요?","하이, 아 유 히어 투 픽 업 디 엘지 유플러스 팀?",1],
        ["We have five people and eight suitcases.","일행은 5명, 캐리어는 8개예요.","위 해브 파이브 피플 앤 에잇 숫케이시즈",1],
        ["Could you help us with the luggage?","짐 좀 도와주시겠어요?","쿠쥬 헬프 어스 위드 더 러기지?",1],
        ["Please take us to the hotel first.","먼저 호텔로 가 주세요.","플리즈 테익 어스 투 더 호텔 퍼스트",1],
        ["Please pick us up at the hotel at seven thirty tomorrow morning.","내일 아침 7시 반에 호텔로 데리러 와 주세요.","플리즈 픽 어스 업 앳 더 호텔 앳 세븐 써티 투모로우 모닝",1],
        ["Could I have your phone number, just in case?","혹시 모르니 전화번호 주시겠어요?","쿠드 아이 해브 유어 폰 넘버, 저스트 인 케이스?",1],
        ["Thank you. We're coming.","감사합니다. 지금 가요.","땡큐. 위어 커밍",1,"Your car is here. 에 대한 대답"],
        ["We're checking in for {VP}. The reservation is under LG U+.","부사장님 체크인하려고요. LG유플러스 이름으로 예약돼 있어요.","위어 체킹 인 포 {VPP}. 더 레저베이션 이즈 언더 엘지 유플러스",1],
        ["Could we check in early?","일찍 체크인할 수 있을까요?","쿠드 위 체크 인 얼리?",1],
        ["Where can I pick up my MWC badge?","MWC 배지는 어디서 받아요?","웨어 캔 아이 픽 업 마이 엠더블유씨 배지?",1],
        ["What's the Wi-Fi password?","와이파이 비밀번호가 뭐예요?","왓츠 더 와이파이 패스워드?",1],
        ["Is the room ready? {VP} would like to rest before dinner.","방 준비됐나요? 부사장님께서 저녁 전에 쉬고 싶어 하세요.","이즈 더 룸 레디? {VPP} 우드 라익 투 레스트 비포 디너",2],
        ["Could you send the luggage up to the room?","짐을 방으로 올려 주시겠어요?","쿠쥬 센드 더 러기지 업 투 더 룸?",2],
        ["Could {VP} have a quiet room on a high floor?","부사장님께 높은 층 조용한 방을 주실 수 있을까요?","쿠드 {VPP} 해브 어 콰이엇 룸 온 어 하이 플로어?",2],
        ["Is breakfast included?","조식 포함인가요?","이즈 브렉퍼스트 인클루디드?",2],
        ["Could I get a wake-up call at six?","6시에 모닝콜 해 주시겠어요?","쿠드 아이 겟 어 웨이크업 콜 앳 씩스?",2],
        ["Could you print this for me?","이것 좀 출력해 주시겠어요?","쿠쥬 프린트 디스 포 미?",2],
        ["Is there a meeting room we can use in the hotel?","호텔에 저희가 쓸 수 있는 회의실 있나요?","이즈 데어 어 미팅 룸 위 캔 유즈 인 더 호텔?",2],
        ["The air conditioning in the room isn't working.","방 에어컨이 안 돼요.","디 에어 컨디셔닝 인 더 룸 이즌트 워킹",2],
        ["Do you have a plug adapter?","플러그 어댑터 있어요?","두 유 해브 어 플러그 어댑터?",3]
      ]
    },
    {
      id: "move",
      name: "이동·호텔",
      desc: "택시, 전시장 길 찾기, 호텔.",
      phrases: [
        ["To Fira Gran Via, please.","피라 그란비아(MWC 전시장)로 가 주세요.","투 피라 그란 비아, 플리즈",1,"MWC 전시장 이름"],
        ["Please take me to this address.","이 주소로 가 주세요. (휴대폰 화면을 보여주며)","플리즈 테익 미 투 디스 어드레스",1],
        ["How long will it take?","얼마나 걸려요?","하우 롱 윌 잇 테익?",1],
        ["How much is it?","얼마예요?","하우 머치 이즈 잇?",1],
        ["Where is Hall {HALL}?","{HALL}홀이 어디예요?","웨어 이즈 홀 {HALL}?",1],
        ["Where's the nearest restroom?","가장 가까운 화장실이 어디예요?","웨어즈 더 니어리스트 레스트룸?",1],
        ["Where is the taxi stand?","택시 승강장이 어디예요?","웨어 이즈 더 택시 스탠드?",1],
        ["Could you call a taxi for us?","택시 좀 불러 주시겠어요?","쿠쥬 콜 어 택시 포 어스?",1],
        ["I have a reservation under {ME}.","{ME} 이름으로 예약했어요.","아이 해브 어 레저베이션 언더 {MEP}",1,"호텔 체크인"],
        ["Where is the north entrance?","북쪽 입구가 어디예요?","웨어 이즈 더 노스 엔트런스?",2],
        ["Is there a shuttle bus to the venue?","전시장 가는 셔틀버스 있나요?","이즈 데어 어 셔틀 버스 투 더 베뉴?",2],
        ["We need a large taxi for six people.","6명이 탈 큰 택시가 필요해요.","위 니드 어 라지 택시 포 씩스 피플",2],
        ["Please stop here.","여기서 세워 주세요.","플리즈 스탑 히어",2],
        ["What time is breakfast?","아침 식사는 몇 시예요?","왓 타임 이즈 브렉퍼스트?",2],
        ["Could you keep our luggage?","짐 좀 맡아 주시겠어요?","쿠쥬 킵 아워 러기지?",2],
        ["Could I have a late check-out?","늦게 체크아웃할 수 있을까요?","쿠드 아이 해브 어 레잇 체크아웃?",3],
        ["Please wait here. We'll be back in ten minutes.","여기서 기다려 주세요. 10분 후에 돌아올게요.","플리즈 웨잇 히어. 위일 비 백 인 텐 미닛츠",1,"기사님께"],
        ["Which way is the exit?","출구가 어느 쪽이에요?","위치 웨이 이즈 디 엑싯?",1],
        ["Could you open the trunk, please?","트렁크 좀 열어 주시겠어요?","쿠쥬 오픈 더 트렁크, 플리즈?",2],
        ["Could you take the fastest route?","가장 빠른 길로 가 주시겠어요?","쿠쥬 테익 더 패스티스트 루트?",2],
        ["Where is the metro station?","지하철역이 어디예요?","웨어 이즈 더 메트로 스테이션?",2],
        ["Does this train go to Fira?","이 열차 피라(전시장) 가나요?","더즈 디스 트레인 고 투 피라?",2]
      ]
    },
    {
      id: "emergency",
      name: "긴급·문제",
      desc: "분실, 도난, 아플 때, 부스 장비 문제. 바르셀로나는 소매치기가 많아요.",
      phrases: [
        ["Please help me.","도와주세요.","플리즈 헬프 미",1],
        ["I lost my badge.","출입 배지를 잃어버렸어요.","아이 로스트 마이 배지",1],
        ["I lost my passport.","여권을 잃어버렸어요.","아이 로스트 마이 패스포트",1],
        ["My wallet was stolen.","지갑을 도난당했어요.","마이 월릿 워즈 스톨런",1],
        ["Please call the police.","경찰을 불러 주세요.","플리즈 콜 더 폴리스",1],
        ["I need a doctor.","의사가 필요해요.","아이 니드 어 닥터",1],
        ["Please call an ambulance.","구급차를 불러 주세요.","플리즈 콜 언 앰뷸런스",1],
        ["Where is the information desk?","안내 데스크가 어디예요?","웨어 이즈 디 인포메이션 데스크?",1],
        ["The screen isn't working. Could you help us?","화면이 안 나와요. 도와주시겠어요?","더 스크린 이즌트 워킹. 쿠쥬 헬프 어스?",1,"부스 장비 문제"],
        ["There's no power at our booth.","저희 부스에 전기가 안 들어와요.","데어즈 노 파워 앳 아워 부스",2],
        ["The Wi-Fi isn't working.","와이파이가 안 돼요.","더 와이파이 이즌트 워킹",2],
        ["Who should I contact about this?","이 문제는 누구에게 연락해야 하나요?","후 슈드 아이 컨택트 어바웃 디스?",2],
        ["Where is the first aid room?","응급 처치실이 어디예요?","웨어 이즈 더 퍼스트 에이드 룸?",2],
        ["Is there a pharmacy nearby?","근처에 약국 있나요?","이즈 데어 어 파머시 니어바이?",2],
        ["My phone is dead. Can I charge it here?","휴대폰이 꺼졌어요. 여기서 충전할 수 있나요?","마이 폰 이즈 데드. 캔 아이 차지 잇 히어?",3],
        ["I don't feel well.","몸이 안 좋아요.","아이 돈트 필 웰",1],
        ["{VP} isn't feeling well. Is there a doctor nearby?","부사장님께서 몸이 안 좋으세요. 근처에 의사가 있나요?","{VPP} 이즌트 필링 웰. 이즈 데어 어 닥터 니어바이?",1],
        ["I left my bag in the taxi.","택시에 가방을 두고 내렸어요.","아이 레프트 마이 백 인 더 택시",1],
        ["Where is the nearest hospital?","가장 가까운 병원이 어디예요?","웨어 이즈 더 니어리스트 하스피털?",2],
        ["Our flight was canceled. What should we do?","비행기가 취소됐어요. 어떻게 해야 하나요?","아워 플라잇 워즈 캔슬드. 왓 슈드 위 두?",2],
        ["Where is the lost and found?","분실물 센터가 어디예요?","웨어 이즈 더 로스트 앤 파운드?",1]
      ]
    },
    {
      id: "hear",
      name: "자주 듣게 될 말",
      desc: "상대가 나에게 하는 말이에요. 알아듣는 게 목표예요. 메모에 짧은 대답이 있어요.",
      phrases: [
        ["How are you doing?","잘 지내세요? (인사)","하우 아 유 두잉?",1,"답: Good, thanks. How about you?"],
        ["What does your company do?","회사가 무슨 일을 하나요?","왓 더즈 유어 컴퍼니 두?",1,"답: We provide AI and network solutions for enterprise customers."],
        ["Could you scan my badge?","제 배지 좀 스캔해 주시겠어요?","쿠쥬 스캔 마이 배지?",1,"답: Yes, of course."],
        ["Do you have a card?","명함 있으세요?","두 유 해브 어 카드?",1,"답: Here's my business card."],
        ["We're here for the two o'clock meeting.","2시 미팅 때문에 왔어요.","위어 히어 포 더 투 어클락 미팅",1,"답: Welcome! Please have a seat."],
        ["Can we set up a meeting?","미팅을 잡을 수 있을까요?","캔 위 셋 업 어 미팅?",1,"답: Of course. Would three o'clock work for you?"],
        ["How much does it cost?","가격이 얼마예요?","하우 머치 더즈 잇 코스트?",1,"답: Our specialist can tell you more about it."],
        ["Is this commercially available?","이거 지금 상용화된 건가요?","이즈 디스 커머셜리 어베일러블?",1,"답: Let me get a colleague who can help you."],
        ["Who can I talk to about a partnership?","협력 관련해서 누구와 얘기하면 되나요?","후 캔 아이 토크 투 어바웃 어 파트너십?",1,"답: Could you leave your business card? We'll follow up with you."],
        ["Do you speak English?","영어 하세요?","두 유 스픽 잉글리시?",1,"답: A little. Let me get a colleague who can help you."],
        ["Who's in charge here?","여기 책임자가 누구예요?","후즈 인 차지 히어?",1,"답: I'm managing our B2B booth here."],
        ["Is {VP} available?","부사장님 지금 시간 되세요?","이즈 {VPP} 어베일러블?",1,"답: {VP} is in a meeting right now."],
        ["Sorry, which hall are you in again?","죄송한데, 몇 홀이라고 하셨죠?","쏘리, 위치 홀 아 유 인 어게인?",2,"답: Hall {HALL}."],
        ["What's LG U+ showing this year?","올해 LG유플러스는 뭘 전시해요?","왓츠 엘지 유플러스 쇼잉 디스 이어?",2,"답: This year, we're focusing on AI for business."],
        ["Mind if I take a photo?","사진 찍어도 될까요?","마인드 이프 아이 테익 어 포토?",2,"답: Sure, go ahead."],
        ["Is this a live demo?","이거 실제로 작동하는 데모예요?","이즈 디스 어 라이브 데모?",2,"답: Yes, it is."],
        ["Sorry, we're running late.","죄송해요, 저희가 늦어지고 있어요.","쏘리, 위어 러닝 레잇",2,"답: No problem."],
        ["Can we grab a coffee later?","이따 커피 한잔할까요?","캔 위 그랩 어 커피 레이터?",2,"답: Sure. When are you free?"],
        ["Where's the restroom?","화장실이 어디예요?","웨어즈 더 레스트룸?",2,"답: It's over there, on the left."],
        ["Where's your booth?","부스가 어디예요?","웨어즈 유어 부스?",1,"답: Hall {HALL}."],
        ["Can you show me around?","좀 둘러보게 안내해 주실래요?","캔 유 쇼 미 어라운드?",1,"답: Of course. This way, please."],
        ["We'd like to meet your boss.","상사분을 만나 뵙고 싶어요.","위드 라익 투 밋 유어 보스",1,"답: Let me check {VP}'s schedule."],
        ["Can I see your badge, please?","배지 좀 보여 주시겠어요?","캔 아이 씨 유어 배지, 플리즈?",1,"답: Here you are."],
        ["Is everything okay?","다 괜찮으세요?","이즈 에브리띵 오케이?",1,"답: Yes, everything's fine, thank you."],
        ["Your car is here.","차가 도착했어요.","유어 카 이즈 히어",1,"답: Thank you. We're coming."],
        ["Do you have a reservation?","예약하셨어요?","두 유 해브 어 레저베이션?",1,"답: Yes, under LG U+."],
        ["What's the name on the reservation?","예약자 이름이 뭐예요?","왓츠 더 네임 온 더 레저베이션?",1,"답: LG U+."],
        ["Cash or card?","현금이에요, 카드예요?","캐시 오어 카드?",1,"답: Card, please."],
        ["Sorry to bother you, but do you have a minute?","방해해서 죄송한데, 잠깐 시간 되세요?","쏘리 투 바더 유, 벗 두 유 해브 어 미닛?",2,"답: Sure, how can I help?"],
        ["Do you have a meeting room available?","쓸 수 있는 회의실 있어요?","두 유 해브 어 미팅 룸 어베일러블?",2,"답: Let me check."],
        ["This area is for exhibitors only.","여기는 전시 참가사만 들어갈 수 있어요.","디스 에어리아 이즈 포 이그지비터스 온리",2,"답: I'm an exhibitor. Here's my badge."],
        ["Can I leave this with you?","이거 맡겨도 될까요? / 드리고 가도 될까요?","캔 아이 리브 디스 위드 유?",2,"답: Of course."],
        ["How was the show today?","오늘 전시 어땠어요?","하우 워즈 더 쇼 투데이?",2,"답: Very busy, but good."],
        ["You'll need to sign for this.","이거 받으시려면 서명이 필요해요.","유일 니드 투 사인 포 디스",2,"답: Sure. Where should I sign?"],
        ["Is there anyone here who speaks Spanish?","여기 스페인어 하는 분 있어요?","이즈 데어 애니원 히어 후 스픽스 스패니시?",3,"답: Sorry, let me check."]
      ]
    }
  ],

  /* 듣기용 상황 대화. [화자, 영어, 한국어]  B = 나, 그 외 = 상대방 */
  dialogues: [
    {
      id: "d1", title: "부스 첫 응대",
      lines: [
        ["B","Hi, welcome to LG U+!","안녕하세요, LG유플러스에 오신 걸 환영합니다!"],
        ["A","Hi there. So, what does your company do, exactly?","안녕하세요. 그래서, 회사가 정확히 뭘 하는 곳이에요?"],
        ["B","We provide AI and network solutions for enterprise customers.","기업 고객에게 AI와 네트워크 솔루션을 제공해요."],
        ["A","Oh, interesting. Could I see a demo?","오, 흥미롭네요. 데모 볼 수 있을까요?"],
        ["B","Of course. One of our specialists will walk you through it. One moment, please.","물론이죠. 저희 전문가가 안내해 드릴 거예요. 잠시만요."],
        ["B","May I scan your badge?","배지를 스캔해도 될까요?"],
        ["A","Sure, go ahead.","네, 하세요."]
      ]
    },
    {
      id: "d2", title: "못 알아들었을 때 넘기기",
      lines: [
        ["A","Do you guys have anything for logistics companies in Europe? We're looking at private networks for our warehouses.","혹시 유럽 물류 회사용 솔루션 있어요? 저희 창고에 쓸 전용망을 알아보고 있거든요."],
        ["B","Sorry, could you speak a little more slowly, please?","죄송해요, 조금만 천천히 말씀해 주시겠어요?"],
        ["A","Sure, sorry. Private networks. For warehouses. In Europe.","아, 죄송해요. 전용망이요. 창고용. 유럽에서요."],
        ["B","I'm not the right person for that, but let me find someone who is.","제가 답할 수 있는 부분은 아니지만, 담당자를 찾아 드릴게요."],
        ["A","That would be great, thanks.","그러면 좋겠네요, 고마워요."],
        ["B","Please have a seat. Can I get you something to drink?","앉으세요. 마실 것 드릴까요?"]
      ]
    },
    {
      id: "d3", title: "미팅 일정 잡기",
      lines: [
        ["A","Can we set up a meeting with your team sometime this week?","이번 주 중에 팀과 미팅 잡을 수 있을까요?"],
        ["B","Of course. Would three o'clock tomorrow work for you?","물론이죠. 내일 3시 괜찮으세요?"],
        ["A","Three works. Where should we meet?","3시 좋아요. 어디서 볼까요?"],
        ["B","Our booth is in Hall {HALL}. We'll meet in our meeting room.","저희 부스는 {HALL}홀에 있어요. 저희 회의실에서 뵐게요."],
        ["B","Just to confirm, three o'clock tomorrow, right?","확인차 여쭤볼게요, 내일 3시 맞죠?"],
        ["A","That's right. Here's my card.","맞아요. 제 명함이에요."],
        ["B","Thank you. Here's my business card. See you tomorrow.","감사합니다. 제 명함입니다. 내일 뵐게요."]
      ]
    },
    {
      id: "d4", title: "부사장님 소개",
      lines: [
        ["B","Thank you for coming today. Let me introduce {VP}, our Executive Vice President and head of B2B business.","오늘 와 주셔서 감사합니다. B2B 사업을 총괄하시는 부사장님을 소개해 드릴게요."],
        ["A","It's a pleasure to meet you. Thank you for making the time.","만나 뵙게 되어 영광입니다. 시간 내 주셔서 감사해요."],
        ["B","{VP} will speak in Korean, and our interpreter will translate.","부사장님께서는 한국어로 말씀하시고, 통역사가 통역해 드릴 거예요."],
        ["A","No problem at all.","전혀 문제없어요."],
        ["B","Please have a seat here. Can I get you something to drink?","이쪽에 앉으세요. 마실 것 드릴까요?"],
        ["A","Just some water would be great, thanks.","물이면 좋겠어요, 고마워요."]
      ]
    },
    {
      id: "d5", title: "미팅 끊고 이동하기",
      lines: [
        ["B","I'm sorry to interrupt, but we need to wrap up in five minutes.","말씀 중에 죄송하지만, 5분 후에 마무리해야 해요."],
        ["A","Oh, of course. I know you have a busy schedule.","아, 그럼요. 일정이 바쁘신 거 알아요."],
        ["B","Would you mind if we took a quick photo together?","같이 사진 한 장 찍어도 될까요?"],
        ["A","Not at all.","그럼요."],
        ["B","Thank you for making time for us today. We'll send you a summary of today's meeting.","오늘 시간 내 주셔서 감사합니다. 오늘 미팅 내용을 정리해서 보내 드릴게요."],
        ["B","I'm afraid we have to leave for our next meeting.","아쉽지만 다음 미팅 때문에 가 봐야 할 것 같아요."],
        ["A","Thanks for coming by. Let's keep in touch.","와 주셔서 고마워요. 계속 연락해요."]
      ]
    },
    {
      id: "d6", title: "부사장님 지각, 일정 변경 사과",
      lines: [
        ["A","Hi, we're here for the two o'clock meeting with {VP}.","안녕하세요, 부사장님과 2시 미팅 때문에 왔어요."],
        ["B","Welcome. Sorry to keep you waiting. {VP} is running a few minutes late.","어서 오세요. 기다리게 해서 죄송해요. 부사장님께서 몇 분 늦어지고 계세요."],
        ["A","That's fine. How long do you think it'll be?","괜찮아요. 얼마나 걸릴 것 같아요?"],
        ["B","{VP} is on the way and will be here in about five minutes.","부사장님께서 오시는 중이고, 5분 정도 후에 도착하세요."],
        ["A","No worries, we'll wait.","걱정 마세요, 기다릴게요."],
        ["B","Please have a seat. Can I get you something to drink? We have coffee, tea, and water.","앉으세요. 마실 것 드릴까요? 커피, 차, 물이 있어요."]
      ]
    },
    {
      id: "d7", title: "통역사 없이 말씀 전달",
      lines: [
        ["A","Could you ask {VP} if there's a chance to visit your headquarters in Seoul?","부사장님께 서울 본사를 방문할 수 있을지 여쭤봐 주시겠어요?"],
        ["B","Could you say that again, so I can tell {VP} correctly?","부사장님께 정확히 전달하려고 하는데, 다시 한번 말씀해 주시겠어요?"],
        ["A","Sure. Visit. Your headquarters. In Seoul.","네. 방문이요. 본사. 서울에 있는."],
        ["B","Let me ask {VP}. One moment, please.","부사장님께 여쭤볼게요. 잠시만요."],
        ["B","{VP} says thank you, and hopes to see you in Seoul.","부사장님께서 감사하다고 하시고, 서울에서 뵙기를 바라세요."],
        ["A","Wonderful. I'll email you to arrange it.","좋네요. 일정 잡으려고 이메일 드릴게요."]
      ]
    },
    {
      id: "d8", title: "현지 스태프에게 VIP 준비 지시",
      lines: [
        ["B","A VIP is arriving in ten minutes. Please keep this area clear.","10분 후에 VIP가 도착해요. 이 구역은 비워 두세요."],
        ["A","Okay. Should I bring them straight to the meeting room?","알겠어요. 바로 회의실로 모시면 될까요?"],
        ["B","Yes. Please take this guest to the meeting room, and let me know when the guest arrives.","네. 회의실로 안내해 주시고, 손님이 도착하면 알려 주세요."],
        ["A","Got it. Also, we're running low on brochures.","알겠어요. 그리고 브로슈어가 거의 떨어졌어요."],
        ["B","Could you bring more from the storage room?","창고에서 더 가져다줄래요?"],
        ["A","Sure, I'll do it right now.","네, 지금 바로 할게요."]
      ]
    },
    {
      id: "d9", title: "기자·경쟁사 질문",
      lines: [
        ["A","Hi, I'm a reporter. Can you tell me how many customers are using this solution?","안녕하세요, 기자예요. 이 솔루션 고객이 몇 곳인지 알려 주실 수 있어요?"],
        ["B","May I ask which media outlet you're with?","어느 매체에서 오셨는지 여쭤봐도 될까요?"],
        ["A","I'm with a tech magazine from Germany.","독일 IT 잡지에서 왔어요."],
        ["B","I'm sorry, I can't comment on that. For press inquiries, please contact our PR team.","죄송하지만, 그 부분은 말씀드리기 어려워요. 언론 문의는 홍보팀에 해 주세요."],
        ["A","Okay, do you have a contact?","알겠어요, 연락처 있어요?"],
        ["B","Here's our brochure. The contact is on the back.","브로슈어 드릴게요. 연락처는 뒷면에 있어요."]
      ]
    },
    {
      id: "d10", title: "택시 타기",
      lines: [
        ["A","Hola! Where to?","안녕하세요! 어디로 가세요?"],
        ["B","To Fira Gran Via, please. The north entrance.","피라 그란비아로 가 주세요. 북쪽 입구요."],
        ["A","Okay. Traffic is heavy this week, because of the congress.","네. 이번 주는 행사 때문에 차가 많이 막혀요."],
        ["B","How long will it take?","얼마나 걸려요?"],
        ["A","Maybe twenty, twenty-five minutes.","한 20분, 25분쯤이요."],
        ["B","Can I pay by card?","카드로 계산할 수 있나요?"],
        ["A","Yes, card is fine.","네, 카드 돼요."]
      ]
    },
    {
      id: "d11", title: "고객 저녁 접대",
      lines: [
        ["B","Hello. We have a reservation for five under LG U+.","안녕하세요. LG유플러스 이름으로 5명 예약했어요."],
        ["A","Yes, right this way.","네, 이쪽으로 오세요."],
        ["B","Is there anything you don't eat?","못 드시는 음식 있으세요?"],
        ["A","I don't eat pork, but everything else is fine. What do you recommend?","돼지고기는 안 먹지만 나머지는 다 괜찮아요. 뭘 추천하세요?"],
        ["B","The seafood here is famous. Dinner is on us tonight.","여기 해산물이 유명해요. 오늘 저녁은 저희가 대접할게요."],
        ["A","That's very kind of you. Cheers!","정말 친절하시네요. 건배!"],
        ["B","Cheers! Thank you for a wonderful evening.","건배! 멋진 저녁 감사해요."]
      ]
    },
    {
      id: "d12", title: "배지 분실",
      lines: [
        ["B","Excuse me. I lost my badge. Where is the information desk?","실례합니다. 배지를 잃어버렸어요. 안내 데스크가 어디예요?"],
        ["A","It's near the south entrance. Do you have your passport with you?","남쪽 입구 근처에 있어요. 여권 갖고 계세요?"],
        ["B","Yes, I do.","네, 있어요."],
        ["A","Okay. They can print a new one for you there.","좋아요. 거기서 새로 출력해 줄 거예요."],
        ["B","Thank you very much.","정말 감사합니다."]
      ]
    },
    {
      id: "d13", title: "공항 픽업, 기사님과",
      lines: [
        ["A","Hi! Are you the LG U+ group? I'm your driver.","안녕하세요! LG유플러스 일행이세요? 기사예요."],
        ["B","Yes, hi! We have five people and eight suitcases.","네, 안녕하세요! 일행은 5명, 캐리어는 8개예요."],
        ["A","No problem. The van is just outside. Let me help you with those.","문제없어요. 밴이 바로 밖에 있어요. 짐 도와드릴게요."],
        ["B","Thank you. Please take us to the hotel first.","감사합니다. 먼저 호텔로 가 주세요."],
        ["A","Sure. It's about thirty minutes from here.","네. 여기서 30분 정도 걸려요."],
        ["B","Please pick us up at the hotel at seven thirty tomorrow morning. Could I have your phone number, just in case?","내일 아침 7시 반에 호텔로 데리러 와 주세요. 혹시 모르니 전화번호 주시겠어요?"],
        ["A","Of course. I'll text it to you now.","그럼요. 지금 문자로 보내 드릴게요."]
      ]
    },
    {
      id: "d14", title: "부사장님 호텔 체크인",
      lines: [
        ["B","Hello. We're checking in for {VP}. The reservation is under LG U+.","안녕하세요. 부사장님 체크인하려고요. LG유플러스 이름으로 예약돼 있어요."],
        ["A","Welcome. May I see the passport, please?","어서 오세요. 여권 좀 보여 주시겠어요?"],
        ["B","Here you are. Is the room ready? {VP} would like to rest before dinner.","여기 있어요. 방 준비됐나요? 부사장님께서 저녁 전에 쉬고 싶어 하세요."],
        ["A","Yes, it's ready. It's a quiet room on the twelfth floor.","네, 준비됐어요. 12층 조용한 방이에요."],
        ["B","Thank you. Could you send the luggage up to the room?","감사합니다. 짐을 방으로 올려 주시겠어요?"],
        ["A","Of course. Breakfast is from seven to eleven on the first floor.","그럼요. 조식은 1층에서 7시부터 11시까지예요."]
      ]
    },
    {
      id: "d15", title: "부스 설치 날, 시공사와",
      lines: [
        ["B","Hi, who's the project manager for our booth?","안녕하세요, 저희 부스 시공 책임자가 누구예요?"],
        ["A","That's me. I'm Marco. How can I help?","저예요. 마르코예요. 뭘 도와드릴까요?"],
        ["B","The screen should be here, not there. This doesn't match the design.","화면은 저기가 아니라 여기에 있어야 해요. 디자인과 달라요."],
        ["A","Ah, I see. We'll move it this afternoon.","아, 그렇네요. 오늘 오후에 옮길게요."],
        ["B","We need this finished by six p.m. today. Can we test the power and the internet now?","오늘 오후 6시까지 끝나야 해요. 지금 전기와 인터넷 테스트할 수 있을까요?"],
        ["A","The power is ready, but the internet will be connected tomorrow morning.","전기는 됐는데, 인터넷은 내일 아침에 연결돼요."],
        ["B","Okay. The demo needs a wired internet connection. Please check it by nine.","알겠어요. 데모에 유선 인터넷이 필요해요. 9시까지 확인해 주세요."]
      ]
    },
    {
      id: "d16", title: "아침 스태프 브리핑",
      lines: [
        ["B","Good morning, everyone. Let's go over today's schedule.","다들 좋은 아침이에요. 오늘 일정 같이 볼게요."],
        ["B","We have three VIP meetings today. {VP} will arrive at ten.","오늘 VIP 미팅이 세 개 있어요. 부사장님께서 10시에 오세요."],
        ["A","Which meeting room should we use?","어느 회의실을 쓰면 돼요?"],
        ["B","Please book meeting room B for three p.m., and prepare coffee and water.","오후 3시에 B 회의실 예약하고, 커피와 물을 준비해 주세요."],
        ["A","Got it. What if someone asks about pricing?","알겠어요. 누가 가격을 물어보면요?"],
        ["B","If anyone asks about pricing, please call me. And please don't leave the booth empty.","누가 가격을 물어보면 저를 불러 주세요. 그리고 부스를 비워 두지 마세요."]
      ]
    },
    {
      id: "d17", title: "파트너사 부스 방문",
      lines: [
        ["B","Hello, we're from LG U+. We have a meeting at ten with Ms. Garcia.","안녕하세요, LG유플러스에서 왔어요. 10시에 가르시아 님과 미팅이 있어요."],
        ["A","Welcome! Let me check. Yes, I see it here.","어서 오세요! 확인해 볼게요. 네, 여기 있네요."],
        ["B","Our Executive Vice President, {VP}, is here for the meeting. Could you let them know we've arrived?","저희 부사장님께서 미팅 때문에 오셨어요. 저희가 도착했다고 전해 주시겠어요?"],
        ["A","Of course. Please have a seat. She'll be with you in a moment.","그럼요. 앉으세요. 곧 오실 거예요."],
        ["A","Can I get you anything? Coffee, water?","뭐 드릴까요? 커피, 물?"],
        ["B","Just some water, please. Thank you for having us.","물만 주세요. 초대해 주셔서 감사합니다."]
      ]
    },
    {
      id: "d18", title: "전화로 미팅 확인",
      lines: [
        ["A","Hello?","여보세요?"],
        ["B","Hello, this is {ME} from LG U+. I'm calling to confirm our meeting tomorrow at ten.","여보세요, LG유플러스 {ME}입니다. 내일 10시 미팅 확인차 전화드렸어요."],
        ["A","Oh, hi! Actually, could we move it to eleven? Something came up in the morning.","아, 안녕하세요! 사실 11시로 옮길 수 있을까요? 오전에 일이 생겨서요."],
        ["B","Sorry, the connection is bad. Could you send that by text message? It's easier for me.","죄송해요, 연결이 안 좋아요. 문자로 보내 주시겠어요? 그게 저한테 더 편해요."],
        ["A","Sure, no problem. I'll text you right now.","네, 문제없어요. 지금 바로 문자 드릴게요."],
        ["B","Thank you. I'll check with {VP} and get back to you.","감사합니다. 부사장님께 확인하고 다시 연락드릴게요."]
      ]
    },
    {
      id: "d19", title: "식당 전화 예약",
      lines: [
        ["A","Hola, good evening. How can I help you?","안녕하세요. 무엇을 도와드릴까요?"],
        ["B","Hello. I'd like to make a reservation for six people at eight tonight.","안녕하세요. 오늘 밤 8시에 6명 예약하고 싶어요."],
        ["A","Eight o'clock, six people. Let me check. Yes, we have a table. What's the name?","8시, 6명이요. 확인해 볼게요. 네, 자리 있어요. 성함이 어떻게 되세요?"],
        ["B","The name is LG U+. L, G, U, plus.","이름은 LG유플러스예요. 엘, 지, 유, 플러스."],
        ["A","Perfect. Could I have a phone number?","좋아요. 전화번호 주시겠어요?"],
        ["B","Could I send it by text message? It's easier for me.","문자로 보내 드려도 될까요? 그게 저한테 더 편해요."],
        ["A","Of course. See you tonight.","그럼요. 오늘 밤에 뵐게요."]
      ]
    },
    {
      id: "d20", title: "차가 막혀 늦을 때",
      lines: [
        ["A","Hi, it's Daniel. Are you still coming for the two o'clock meeting?","안녕하세요, 다니엘이에요. 2시 미팅 아직 오시는 거죠?"],
        ["B","Yes. Sorry, we're stuck in traffic. We'll be about ten minutes late.","네. 죄송해요, 차가 막혀서요. 10분 정도 늦을 것 같아요."],
        ["A","No worries. Take your time.","괜찮아요. 천천히 오세요."],
        ["B","Thank you for understanding. {VP} has about twenty minutes for this meeting after we arrive.","이해해 주셔서 감사해요. 도착하면 부사장님께서 이 미팅에 20분 정도 시간이 있으세요."],
        ["A","That's fine. See you soon.","괜찮아요. 이따 봬요."]
      ]
    },
    {
      id: "d21", title: "리셉션에서 인사하고 소개하기",
      lines: [
        ["B","Hi, I don't think we've met. I'm {ME} from LG U+.","안녕하세요, 처음 뵙는 것 같아요. LG유플러스의 {ME}입니다."],
        ["A","Nice to meet you! I'm Sarah, with a telecom operator in the UK.","반가워요! 저는 사라예요. 영국 통신사에서 일해요."],
        ["B","Nice to meet you, Sarah. May I introduce you to {VP}?","반가워요, 사라. 부사장님께 소개해 드려도 될까요?"],
        ["A","I'd love that.","좋아요."],
        ["B","{VP}, this is Sarah from the UK. Sarah, this is {VP}, our Executive Vice President.","부사장님, 영국에서 오신 사라 님이세요. 사라, 이분은 저희 부사장님이세요."],
        ["A","It's an honor to meet you.","만나 뵙게 되어 영광이에요."],
        ["B","Here's my card. Let's stay in touch.","제 명함이에요. 계속 연락해요."]
      ]
    },
    {
      id: "d22", title: "VIP 부스 투어 안내",
      lines: [
        ["B","Welcome. Let me show you around our booth.","어서 오세요. 저희 부스를 안내해 드릴게요."],
        ["B","Here, you can see our AI contact center solution. One of our specialists will walk you through it.","여기서 AI 컨택센터 솔루션을 보실 수 있어요. 저희 전문가가 안내해 드릴 거예요."],
        ["A","Thank you. Is this already in use in Korea?","고마워요. 이거 한국에서 이미 쓰이고 있나요?"],
        ["B","Yes. Many Korean companies are already using it. Our specialist can tell you more about it.","네. 이미 많은 한국 기업이 쓰고 있어요. 저희 전문가가 더 자세히 설명해 드릴 거예요."],
        ["A","Great. And what's over there?","좋네요. 저쪽은 뭐예요?"],
        ["B","This is our smart factory solution. This way, please.","저건 스마트팩토리 솔루션이에요. 이쪽으로 오세요."]
      ]
    },
    {
      id: "d23", title: "부사장님 컨디션이 안 좋을 때",
      lines: [
        ["B","Excuse me. {VP} isn't feeling well. Is there a doctor nearby?","실례합니다. 부사장님께서 몸이 안 좋으세요. 근처에 의사가 있나요?"],
        ["A","There's a medical center near the main entrance. Do you need a wheelchair?","정문 근처에 의무실이 있어요. 휠체어가 필요하세요?"],
        ["B","No, thank you. Is there a quiet place where {VP} can rest?","아뇨, 괜찮아요. 부사장님께서 잠깐 쉬실 조용한 곳이 있을까요?"],
        ["A","Yes, there's a lounge right over there. I'll take you.","네, 바로 저쪽에 라운지가 있어요. 모셔다드릴게요."],
        ["B","Thank you very much. Please help me.","정말 감사합니다. 도와주세요."]
      ]
    },
    {
      id: "d24", title: "철수 날, 배송 업체와",
      lines: [
        ["A","Hi, we're here to pick up your boxes.","안녕하세요, 박스 가지러 왔어요."],
        ["B","Thank you. Please ship these boxes back to Korea.","감사합니다. 이 박스들은 한국으로 보내 주세요."],
        ["A","Okay. How many boxes in total?","알겠어요. 박스가 총 몇 개예요?"],
        ["B","Twelve. Please be careful. This equipment is fragile.","12개예요. 조심해 주세요. 깨지기 쉬운 장비예요."],
        ["A","No problem. You'll need to sign for this.","걱정 마세요. 여기 서명이 필요해요."],
        ["B","Sure. Thank you for all your hard work.","네. 수고 많으셨어요."]
      ]
    }
  ],

  /* MWC까지 단계별 계획. 각 단계 기간에 해당 상황 문장이 먼저 나와요 */
  plan: [
    {"until":"2026-12-20","title":"1단계 · 버티는 영어","focus":["survive","booth","hear"],"goal":"못 알아들어도 당황하지 않고 되묻고 넘기기, 부스 손님 맞기"},
    {"until":"2027-01-10","title":"2단계 · 의전 영어","focus":["vp","relay","visit"],"goal":"부사장님 소개, 대기, 이동, 미팅 끊기, 타사 방문"},
    {"until":"2027-01-31","title":"3단계 · 부스 운영","focus":["ops","setup","meeting","phone"],"goal":"스태프 지시, 시공사 대화, 미팅 진행, 전화와 문자"},
    {"until":"2027-02-14","title":"4단계 · 사람 만나기","focus":["biz","event","small","dining"],"goal":"회사 소개, 리셉션 인사, 식사 접대"},
    {"until":"2027-02-24","title":"5단계 · 출장 실전","focus":["arrive","move","emergency"],"goal":"공항, 호텔, 이동, 사고 대처 + 대화 듣기로 실전 감각"},
    {"until":"2099-12-31","title":"마지막 점검","focus":[],"goal":"필수 문장 전부 복습, 현장 카드 확인, 대화 전체 듣기"}
  ]
};
