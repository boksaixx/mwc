/*
 * MWC 필수 영어 문장 데이터
 * 각 문장: [영어, 한국어 뜻, 한글 발음 힌트, 중요도(1=필수, 2=중요, 3=있으면 좋음), 메모(선택)]
 * 문장 안의 이름·홀 번호 등은 실제 정보로 바꿔 쓰면 됩니다.
 */
window.MWC_DATA = {
  categories: [
    {
      id: "basic",
      name: "생존 기본",
      desc: "못 알아들었을 때, 시간을 벌 때 쓰는 말. 가장 먼저 외우세요.",
      phrases: [
        ["Sorry, could you say that again?", "죄송해요, 다시 한번 말씀해 주시겠어요?", "쏘리, 쿠쥬 쎄이 댓 어게인?", 1],
        ["Could you speak a little more slowly, please?", "조금만 천천히 말씀해 주시겠어요?", "쿠쥬 스픽 어 리를 모어 슬로울리, 플리즈?", 1],
        ["My English is not very good.", "제가 영어를 잘 못해요.", "마이 잉글리시 이즈 낫 베리 굿", 1],
        ["Just a moment, please.", "잠시만 기다려 주세요.", "저스트 어 모먼트, 플리즈", 1],
        ["Let me get my colleague.", "제 동료를 불러올게요.", "렛 미 겟 마이 칼리그", 1, "영어 대응이 어려울 때 가장 안전한 한마디"],
        ["Could you write it down for me?", "적어 주시겠어요?", "쿠쥬 라잇 잇 다운 포 미?", 1],
        ["I'll use a translation app. One moment.", "번역 앱을 쓸게요. 잠시만요.", "아일 유즈 어 트랜슬레이션 앱. 원 모먼트", 1],
        ["I'm not sure. Let me check.", "잘 모르겠어요. 확인해 볼게요.", "아임 낫 슈어. 렛 미 체크", 1],
        ["I'm sorry for the wait.", "기다리게 해서 죄송해요.", "아임 쏘리 포 더 웨잇", 1],
        ["Excuse me.", "실례합니다. / 잠시만요.", "익스큐즈 미", 1],
        ["Yes, of course.", "네, 물론이죠.", "예스, 오브 코스", 1],
        ["Thank you very much.", "정말 감사합니다.", "땡큐 베리 머치", 1],
        ["No problem.", "괜찮아요. / 문제없어요.", "노 프라블럼", 2],
        ["I understand.", "알겠습니다.", "아이 언더스탠드", 2],
        ["Sounds good.", "좋아요.", "사운즈 굿", 2],
        ["Is that okay?", "괜찮으세요?", "이즈 댓 오케이?", 2],
        ["Could you show me?", "보여 주시겠어요?", "쿠쥬 쇼 미?", 2]
      ]
    },
    {
      id: "booth",
      name: "부스 응대",
      desc: "방문객 맞이, 안내, 데모 연결, 배웅.",
      phrases: [
        ["Hello, welcome to the LG U+ booth.", "안녕하세요, LG유플러스 부스에 오신 것을 환영합니다.", "헬로, 웰컴 투 더 엘지 유플러스 부스", 1],
        ["Please feel free to look around.", "편하게 둘러보세요.", "플리즈 필 프리 투 룩 어라운드", 1],
        ["May I ask which company you're with?", "어느 회사에서 오셨는지 여쭤봐도 될까요?", "메이 아이 애스크 위치 컴퍼니 유어 위드?", 1],
        ["May I have your name, please?", "성함을 알려 주시겠어요?", "메이 아이 해브 유어 네임, 플리즈?", 1],
        ["Do you have an appointment?", "약속(예약)하고 오셨나요?", "두 유 해브 언 어포인트먼트?", 1],
        ["Please wait here for a moment.", "여기서 잠시만 기다려 주세요.", "플리즈 웨잇 히어 포 어 모먼트", 1],
        ["Someone will be with you shortly.", "곧 담당자가 올 거예요.", "썸원 윌 비 위드 유 쇼틀리", 1],
        ["Please have a seat.", "앉으세요.", "플리즈 해브 어 씻", 1],
        ["Would you like something to drink? We have coffee and water.", "마실 것 드릴까요? 커피와 물이 있어요.", "우쥬 라익 썸띵 투 드링크? 위 해브 커피 앤 워터", 1],
        ["Would you like to see a demo?", "데모 보시겠어요?", "우쥬 라익 투 씨 어 데모?", 1],
        ["Our expert will explain this demo.", "저희 전문가가 이 데모를 설명해 드릴 거예요.", "아워 엑스퍼트 윌 익스플레인 디스 데모", 1],
        ["Here is our brochure.", "여기 저희 브로슈어입니다.", "히어 이즈 아워 브로슈어", 1],
        ["This way, please.", "이쪽으로 오세요.", "디스 웨이, 플리즈", 1],
        ["Could you leave your business card? We'll contact you.", "명함을 남겨 주시겠어요? 연락드릴게요.", "쿠쥬 리브 유어 비즈니스 카드? 위일 컨택트 유", 1],
        ["Thank you for visiting our booth.", "저희 부스에 와 주셔서 감사합니다.", "땡큐 포 비지팅 아워 부스", 1],
        ["Are you interested in anything in particular?", "특별히 관심 있는 게 있으세요?", "아 유 인터레스티드 인 애니띵 인 파티큘러?", 2],
        ["The demo takes about five minutes.", "데모는 5분 정도 걸려요.", "더 데모 테익스 어바웃 파이브 미닛츠", 2],
        ["You can scan this QR code for more information.", "이 QR코드를 찍으시면 자세한 정보를 보실 수 있어요.", "유 캔 스캔 디스 큐알 코드 포 모어 인포메이션", 2],
        ["The meeting room is over there.", "회의실은 저쪽이에요.", "더 미팅 룸 이즈 오버 데어", 2],
        ["Sorry, this area is for scheduled meetings only.", "죄송하지만, 이 공간은 예약된 미팅 전용이에요.", "쏘리, 디스 에어리아 이즈 포 스케줄드 미팅스 온리", 2],
        ["Enjoy the rest of the show!", "남은 전시 즐겁게 보세요!", "인조이 더 레스트 오브 더 쇼!", 2],
        ["Would you like me to take a photo for you?", "사진 찍어 드릴까요?", "우쥬 라익 미 투 테익 어 포토 포 유?", 3]
      ]
    },
    {
      id: "biz",
      name: "회사·B2B 소개",
      desc: "회사를 짧게 소개하고, 자세한 설명은 전문가에게 넘기는 말. (올해 전시 주제에 맞게 단어를 바꿔 쓰세요)",
      phrases: [
        ["LG U+ is one of the three major telecom operators in Korea.", "LG유플러스는 한국 3대 통신사 중 하나예요.", "엘지 유플러스 이즈 원 오브 더 쓰리 메이저 텔레콤 오퍼레이터스 인 코리아", 1],
        ["I'm in charge of our B2B booth.", "저는 저희 B2B 부스 총괄 담당자예요.", "아임 인 차지 오브 아워 비투비 부스", 1],
        ["We provide AI and network solutions for businesses.", "저희는 기업을 위한 AI·네트워크 솔루션을 제공해요.", "위 프로바이드 에이아이 앤 네트워크 솔루션스 포 비즈니시즈", 1],
        ["Our expert can give you more details.", "자세한 내용은 저희 전문가가 설명해 드릴 수 있어요.", "아워 엑스퍼트 캔 기브 유 모어 디테일즈", 1],
        ["Would you like to arrange a meeting with our team?", "저희 팀과 미팅을 잡으시겠어요?", "우쥬 라익 투 어레인지 어 미팅 위드 아워 팀?", 1],
        ["We are looking for global partners.", "저희는 글로벌 파트너를 찾고 있어요.", "위 아 루킹 포 글로벌 파트너스", 1],
        ["I'll send you more information by email.", "자세한 자료는 이메일로 보내 드릴게요.", "아일 센드 유 모어 인포메이션 바이 이메일", 1],
        ["This year, our booth focuses on AI for business.", "올해 저희 부스는 기업용 AI에 집중하고 있어요.", "디스 이어, 아워 부스 포커시즈 온 에이아이 포 비즈니스", 2],
        ["Here, you can see our AI contact center solution.", "여기서 저희 AI 컨택센터(AICC) 솔루션을 보실 수 있어요.", "히어, 유 캔 씨 아워 에이아이 컨택트 센터 솔루션", 2],
        ["This is our smart factory solution.", "이건 저희 스마트팩토리 솔루션이에요.", "디스 이즈 아워 스마트 팩토리 솔루션", 2],
        ["This is a private 5G network for factories.", "이건 공장용 전용(5G 특화망) 네트워크예요.", "디스 이즈 어 프라이빗 파이브지 네트워크 포 팩토리즈", 2],
        ["We also run large data centers in Korea.", "저희는 한국에서 대형 데이터센터도 운영해요.", "위 올쏘 런 라지 데이터 센터스 인 코리아", 2],
        ["This solution helps companies reduce costs.", "이 솔루션은 기업의 비용 절감을 도와줘요.", "디스 솔루션 헬프스 컴퍼니즈 리듀스 코스츠", 2],
        ["We'd love to explore partnership opportunities with you.", "귀사와 협력 기회를 찾아보고 싶어요.", "위드 러브 투 익스플로어 파트너십 아퍼튜니티즈 위드 유", 2],
        ["What kind of business are you in?", "어떤 사업을 하세요?", "왓 카인드 오브 비즈니스 아 유 인?", 2],
        ["Which solution are you most interested in?", "어떤 솔루션에 가장 관심 있으세요?", "위치 솔루션 아 유 모스트 인터레스티드 인?", 2],
        ["It is already used by many Korean companies.", "이미 많은 한국 기업들이 쓰고 있어요.", "잇 이즈 올레디 유즈드 바이 매니 코리안 컴퍼니즈", 3]
      ]
    },
    {
      id: "exec",
      name: "임원 의전",
      desc: "부문장님 소개, 일정 관리, 미팅 끊고 이동하기. 이름은 실제 성함으로 바꾸세요.",
      phrases: [
        ["Let me introduce our executive.", "저희 임원을 소개해 드릴게요.", "렛 미 인트로듀스 아워 이그제큐티브", 1],
        ["This is Mr. Kim, the head of our B2B business.", "이분은 저희 B2B 사업 부문장이신 김 부문장님입니다.", "디스 이즈 미스터 킴, 더 헤드 오브 아워 비투비 비즈니스", 1, "실제 성함으로 바꾸세요 (여성이면 Ms.)"],
        ["Our executive would like to meet you.", "저희 임원께서 뵙고 싶어 하세요.", "아워 이그제큐티브 우드 라익 투 밋 유", 1],
        ["Our executive will join the meeting shortly.", "저희 임원께서 곧 미팅에 합류하실 거예요.", "아워 이그제큐티브 윌 조인 더 미팅 쇼틀리", 1],
        ["Our executive is on the way.", "저희 임원께서 오시는 중이에요.", "아워 이그제큐티브 이즈 온 더 웨이", 1],
        ["Our executive will speak in Korean, and our interpreter will translate.", "임원께서는 한국어로 말씀하시고, 통역사가 통역할 거예요.", "아워 이그제큐티브 윌 스픽 인 코리안, 앤 아워 인터프리터 윌 트랜슬레잇", 1],
        ["Sorry, our executive has a tight schedule today.", "죄송하지만, 저희 임원께서 오늘 일정이 빡빡하세요.", "쏘리, 아워 이그제큐티브 해즈 어 타잇 스케줄 투데이", 1],
        ["We have about ten minutes left.", "10분 정도 남았어요.", "위 해브 어바웃 텐 미닛츠 레프트", 1],
        ["I'm sorry to interrupt, but it's time for the next meeting.", "말씀 중에 죄송하지만, 다음 미팅 시간이에요.", "아임 쏘리 투 인터럽트, 벗 잇츠 타임 포 더 넥스트 미팅", 1, "의전 담당자가 가장 많이 쓰게 될 문장"],
        ["We need to leave for the next meeting.", "다음 미팅 때문에 이제 가 봐야 해요.", "위 니드 투 리브 포 더 넥스트 미팅", 1],
        ["Could we take a photo together?", "같이 사진 찍어도 될까요?", "쿠드 위 테익 어 포토 투게더?", 1],
        ["Shall we go to the meeting room?", "회의실로 가실까요?", "쉘 위 고 투 더 미팅 룸?", 1],
        ["Please come this way.", "이쪽으로 오세요.", "플리즈 컴 디스 웨이", 1],
        ["Let me show you around our booth.", "저희 부스를 안내해 드릴게요.", "렛 미 쇼 유 어라운드 아워 부스", 1],
        ["The car is waiting at the entrance.", "차가 입구에서 기다리고 있어요.", "더 카 이즈 웨이팅 앳 디 엔트런스", 1],
        ["Could you wait here for a moment? Our executive will be here soon.", "여기서 잠시 기다려 주시겠어요? 임원께서 곧 오실 거예요.", "쿠쥬 웨잇 히어 포 어 모먼트? 아워 이그제큐티브 윌 비 히어 쑨", 2],
        ["Our executive will give a short greeting.", "저희 임원께서 짧게 인사 말씀을 하실 거예요.", "아워 이그제큐티브 윌 기브 어 쇼트 그리팅", 2],
        ["Our executive would like to visit your booth.", "저희 임원께서 귀사 부스를 방문하고 싶어 하세요.", "아워 이그제큐티브 우드 라익 투 비짓 유어 부스", 2],
        ["Here is our executive's business card.", "저희 임원의 명함입니다.", "히어 이즈 아워 이그제큐티브즈 비즈니스 카드", 2]
      ]
    },
    {
      id: "meeting",
      name: "미팅 일정·진행",
      desc: "미팅 잡기, 변경, 시작과 마무리, 후속 연락.",
      phrases: [
        ["Nice to meet you. My name is Bok, from LG U+.", "만나서 반가워요. 저는 LG유플러스의 복입니다.", "나이스 투 밋 유. 마이 네임 이즈 복, 프롬 엘지 유플러스", 1, "이름은 본인 영어 이름으로"],
        ["Thank you for coming today.", "오늘 와 주셔서 감사합니다.", "땡큐 포 커밍 투데이", 1],
        ["Here is my business card.", "제 명함입니다.", "히어 이즈 마이 비즈니스 카드", 1],
        ["We have a meeting at 2 p.m.", "오후 2시에 미팅이 있어요.", "위 해브 어 미팅 앳 투 피엠", 1],
        ["Our booth is in Hall 3.", "저희 부스는 3홀에 있어요.", "아워 부스 이즈 인 홀 쓰리", 1, "실제 홀 번호로 바꾸세요"],
        ["Would 3 o'clock work for you?", "3시 괜찮으세요?", "우드 쓰리 어클락 워크 포 유?", 1],
        ["Could we reschedule the meeting?", "미팅 시간을 바꿀 수 있을까요?", "쿠드 위 리스케줄 더 미팅?", 1],
        ["Sorry, we are running a little late.", "죄송해요, 조금 늦어지고 있어요.", "쏘리, 위 아 러닝 어 리를 레잇", 1],
        ["Let's get started.", "시작하시죠.", "렛츠 겟 스타티드", 1],
        ["Thank you for your time.", "시간 내 주셔서 감사합니다.", "땡큐 포 유어 타임", 1],
        ["We will follow up by email.", "이메일로 후속 연락 드릴게요.", "위 윌 팔로우 업 바이 이메일", 1],
        ["Let's keep in touch.", "계속 연락해요.", "렛츠 킵 인 터치", 1],
        ["The meeting will take about 30 minutes.", "미팅은 30분 정도 걸려요.", "더 미팅 윌 테익 어바웃 써티 미닛츠", 2],
        ["The meeting will be in the meeting room at our booth.", "미팅은 저희 부스 회의실에서 할 거예요.", "더 미팅 윌 비 인 더 미팅 룸 앳 아워 부스", 2],
        ["Shall we start with introductions?", "먼저 소개부터 할까요?", "쉘 위 스타트 위드 인트로덕션스?", 2],
        ["Who is the best person to contact?", "누구에게 연락드리면 될까요?", "후 이즈 더 베스트 퍼슨 투 컨택트?", 2],
        ["Could you send me the meeting invite?", "미팅 초대장을 보내 주시겠어요?", "쿠쥬 센드 미 더 미팅 인바잇?", 2],
        ["Shall we wrap up?", "이제 마무리할까요?", "쉘 위 랩 업?", 2],
        ["Let's continue this discussion later.", "이 얘기는 나중에 계속하시죠.", "렛츠 컨티뉴 디스 디스커션 레이터", 2]
      ]
    },
    {
      id: "small",
      name: "스몰토크",
      desc: "미팅 전후, 이동 중 어색함을 깨는 가벼운 대화.",
      phrases: [
        ["How's the show going so far?", "전시 어떠세요?", "하우즈 더 쇼 고잉 쏘 파?", 1],
        ["Is this your first time at MWC?", "MWC는 처음이세요?", "이즈 디스 유어 퍼스트 타임 앳 엠더블유씨?", 1],
        ["It's my first time at MWC.", "저는 MWC가 처음이에요.", "잇츠 마이 퍼스트 타임 앳 엠더블유씨", 1],
        ["Where are you from?", "어디서 오셨어요?", "웨어 아 유 프롬?", 2],
        ["I'm from Seoul, Korea.", "저는 한국 서울에서 왔어요.", "아임 프롬 서울, 코리아", 2],
        ["When did you arrive in Barcelona?", "바르셀로나에는 언제 도착하셨어요?", "웬 디쥬 어라이브 인 바르셀로나?", 2],
        ["How long are you staying in Barcelona?", "바르셀로나에 얼마나 계세요?", "하우 롱 아 유 스테잉 인 바르셀로나?", 2],
        ["It's very busy today, isn't it?", "오늘 정말 붐비네요, 그렇죠?", "잇츠 베리 비지 투데이, 이즌잇?", 2],
        ["The weather is really nice today.", "오늘 날씨 정말 좋네요.", "더 웨더 이즈 리얼리 나이스 투데이", 2],
        ["Did you see any interesting booths?", "재미있는 부스 보셨어요?", "디쥬 씨 애니 인터레스팅 부스즈?", 2],
        ["Have you been to Korea?", "한국에 가 보셨어요?", "해뷰 빈 투 코리아?", 2],
        ["I hope you have a great show.", "좋은 전시 되시길 바라요.", "아이 호프 유 해브 어 그레잇 쇼", 2],
        ["Have you tried any Spanish food?", "스페인 음식 드셔 보셨어요?", "해뷰 트라이드 애니 스패니시 푸드?", 3],
        ["You should visit Korea sometime.", "언제 한번 한국에 오세요.", "유 슈드 비짓 코리아 썸타임", 3]
      ]
    },
    {
      id: "dining",
      name: "식사·접대",
      desc: "식당 예약 확인, 주문, 계산, 손님 접대.",
      phrases: [
        ["We have a reservation for five under LG U+.", "LG유플러스 이름으로 5명 예약했어요.", "위 해브 어 레저베이션 포 파이브 언더 엘지 유플러스", 1],
        ["A table for four, please.", "4명 자리 부탁해요.", "어 테이블 포 포, 플리즈", 1],
        ["Could we see the menu, please?", "메뉴 좀 볼 수 있을까요?", "쿠드 위 씨 더 메뉴, 플리즈?", 1],
        ["What do you recommend?", "뭘 추천하세요?", "왓 두 유 레커멘드?", 1],
        ["Could we have the check, please?", "계산서 주시겠어요?", "쿠드 위 해브 더 체크, 플리즈?", 1],
        ["Can I pay by card?", "카드로 계산할 수 있나요?", "캔 아이 페이 바이 카드?", 1],
        ["Could I get a receipt, please?", "영수증 주시겠어요?", "쿠드 아이 겟 어 리씻, 플리즈?", 1, "출장비 정산용. receipt의 p는 소리 안 남"],
        ["Is there anything you don't eat?", "못 드시는 음식 있으세요?", "이즈 데어 애니띵 유 돈트 잇?", 2],
        ["Do you have any food allergies?", "음식 알레르기 있으세요?", "두 유 해브 애니 푸드 앨러지즈?", 2],
        ["Could we have some water, please?", "물 좀 주시겠어요?", "쿠드 위 해브 썸 워터, 플리즈?", 2],
        ["Please, enjoy your meal.", "맛있게 드세요.", "플리즈, 인조이 유어 밀", 2],
        ["Cheers!", "건배!", "치어스!", 2],
        ["Dinner is on us tonight.", "오늘 저녁은 저희가 대접할게요.", "디너 이즈 온 어스 투나잇", 2],
        ["Thank you for a wonderful dinner.", "멋진 저녁 감사합니다.", "땡큐 포 어 원더풀 디너", 2],
        ["Could we have a private room?", "룸(별실) 있을까요?", "쿠드 위 해브 어 프라이빗 룸?", 3]
      ]
    },
    {
      id: "move",
      name: "이동·호텔",
      desc: "택시, 전시장 길 찾기, 호텔 체크인.",
      phrases: [
        ["To Fira Gran Via, please.", "피라 그란비아(MWC 전시장)로 가 주세요.", "투 피라 그란 비아, 플리즈", 1, "MWC 전시장 이름"],
        ["Please take me to this address.", "이 주소로 가 주세요. (휴대폰 화면을 보여주며)", "플리즈 테익 미 투 디스 어드레스", 1],
        ["How long does it take?", "얼마나 걸려요?", "하우 롱 더즈 잇 테익?", 1],
        ["How much is it?", "얼마예요?", "하우 머치 이즈 잇?", 1],
        ["Where is Hall 3?", "3홀이 어디예요?", "웨어 이즈 홀 쓰리?", 1],
        ["Where is the nearest restroom?", "가장 가까운 화장실이 어디예요?", "웨어 이즈 더 니어리스트 레스트룸?", 1],
        ["Where is the taxi stand?", "택시 승강장이 어디예요?", "웨어 이즈 더 택시 스탠드?", 1],
        ["Could you call a taxi for us?", "택시 좀 불러 주시겠어요?", "쿠쥬 콜 어 택시 포 어스?", 1],
        ["I have a reservation under the name Bok.", "복이라는 이름으로 예약했어요.", "아이 해브 어 레저베이션 언더 더 네임 복", 1, "호텔 체크인"],
        ["Where is the north entrance?", "북쪽 입구가 어디예요?", "웨어 이즈 더 노스 엔트런스?", 2],
        ["Is there a shuttle bus to the venue?", "전시장 가는 셔틀버스가 있나요?", "이즈 데어 어 셔틀 버스 투 더 베뉴?", 2],
        ["We need a large taxi for six people.", "6명이 탈 큰 택시가 필요해요.", "위 니드 어 라지 택시 포 씩스 피플", 2],
        ["Please stop here.", "여기서 세워 주세요.", "플리즈 스탑 히어", 2],
        ["What time is breakfast?", "아침 식사는 몇 시예요?", "왓 타임 이즈 브렉퍼스트?", 2],
        ["Could you keep my luggage?", "짐 좀 맡아 주시겠어요?", "쿠쥬 킵 마이 러기지?", 2],
        ["Could I have a late check-out?", "늦게 체크아웃할 수 있을까요?", "쿠드 아이 해브 어 레잇 체크아웃?", 3]
      ]
    },
    {
      id: "emergency",
      name: "긴급·문제",
      desc: "분실, 도난, 아플 때, 부스 장비 문제. 바르셀로나는 소매치기가 많아요.",
      phrases: [
        ["Please help me.", "도와주세요.", "플리즈 헬프 미", 1],
        ["I lost my badge.", "출입 배지를 잃어버렸어요.", "아이 로스트 마이 배지", 1],
        ["I lost my passport.", "여권을 잃어버렸어요.", "아이 로스트 마이 패스포트", 1],
        ["My wallet was stolen.", "지갑을 도난당했어요.", "마이 월릿 워즈 스톨런", 1],
        ["Please call the police.", "경찰을 불러 주세요.", "플리즈 콜 더 폴리스", 1],
        ["I need a doctor.", "의사가 필요해요.", "아이 니드 어 닥터", 1],
        ["Please call an ambulance.", "구급차를 불러 주세요.", "플리즈 콜 언 앰뷸런스", 1],
        ["Where is the information desk?", "안내 데스크가 어디예요?", "웨어 이즈 디 인포메이션 데스크?", 1],
        ["The screen is not working. Could you help us?", "화면이 안 나와요. 도와주시겠어요?", "더 스크린 이즈 낫 워킹. 쿠쥬 헬프 어스?", 1, "부스 장비 문제"],
        ["There's no power at our booth.", "저희 부스에 전기가 안 들어와요.", "데어즈 노 파워 앳 아워 부스", 2],
        ["The Wi-Fi is not working.", "와이파이가 안 돼요.", "더 와이파이 이즈 낫 워킹", 2],
        ["Who should I contact about this?", "이 문제는 누구에게 연락해야 하나요?", "후 슈드 아이 컨택트 어바웃 디스?", 2],
        ["Is there a pharmacy nearby?", "근처에 약국 있나요?", "이즈 데어 어 파머시 니어바이?", 2],
        ["My phone is dead. Can I charge it here?", "휴대폰이 꺼졌어요. 여기서 충전할 수 있나요?", "마이 폰 이즈 데드. 캔 아이 차지 잇 히어?", 3]
      ]
    },
    {
      id: "hear",
      name: "자주 듣게 될 말",
      desc: "상대방이 나에게 할 말. 알아듣는 게 목표예요. 메모에 짧은 대답이 있어요.",
      phrases: [
        ["What does your company do?", "회사가 무슨 일을 하나요?", "왓 더즈 유어 컴퍼니 두?", 1, "답: We provide AI and network solutions for businesses."],
        ["Could you scan my badge?", "제 배지 좀 스캔해 주시겠어요?", "쿠쥬 스캔 마이 배지?", 1, "답: Yes, of course. (방문객 정보 수집용)"],
        ["Do you have a business card?", "명함 있으세요?", "두 유 해브 어 비즈니스 카드?", 1, "답: Here is my business card."],
        ["Can we set up a meeting?", "미팅을 잡을 수 있을까요?", "캔 위 셋 업 어 미팅?", 1, "답: Of course. When are you available?"],
        ["What time works for you?", "몇 시가 괜찮으세요?", "왓 타임 웍스 포 유?", 1, "답: Would 3 o'clock work for you?"],
        ["How much does it cost?", "가격이 얼마예요?", "하우 머치 더즈 잇 코스트?", 1, "답: Our expert can give you more details."],
        ["Is this available in Europe?", "유럽에서도 쓸 수 있나요?", "이즈 디스 어베일러블 인 유럽?", 1, "답: Let me get my colleague."],
        ["Who can I talk to about a partnership?", "협력 관련해서 누구와 얘기하면 되나요?", "후 캔 아이 토크 투 어바웃 어 파트너십?", 1, "답: Could you leave your business card?"],
        ["Do you speak English?", "영어 하세요?", "두 유 스픽 잉글리시?", 1, "답: A little. Let me get my colleague."],
        ["Who's in charge here?", "여기 책임자가 누구예요?", "후즈 인 차지 히어?", 1, "답: I'm in charge of this booth."],
        ["Is your executive available?", "임원분 시간 되세요?", "이즈 유어 이그제큐티브 어베일러블?", 1, "답: Sorry, our executive has a tight schedule today."],
        ["Can I get a brochure?", "브로슈어 받을 수 있나요?", "캔 아이 겟 어 브로슈어?", 2, "답: Here is our brochure."],
        ["Where are you based?", "본사가 어디예요?", "웨어 아 유 베이스트?", 2, "답: We are based in Seoul, Korea."],
        ["Is this a live demo?", "이거 실제로 작동하는 데모예요?", "이즈 디스 어 라이브 데모?", 2, "답: Yes, it is."],
        ["Can I take a picture?", "사진 찍어도 되나요?", "캔 아이 테익 어 픽처?", 2, "답: Yes, of course."],
        ["Sorry, we're running late.", "죄송해요, 저희가 늦어지고 있어요.", "쏘리, 위어 러닝 레잇", 2, "답: No problem."],
        ["Can I have your email?", "이메일 주소 받을 수 있을까요?", "캔 아이 해브 유어 이메일?", 2, "답: Here is my business card."]
      ]
    }
  ],

  /* 듣기용 상황 대화. [화자, 영어, 한국어]  화자 A = 상대방, B = 나 */
  dialogues: [
    {
      id: "d1",
      title: "부스 첫 응대",
      lines: [
        ["B", "Hello, welcome to the LG U+ booth.", "안녕하세요, LG유플러스 부스에 오신 걸 환영합니다."],
        ["A", "Hi. What does your company do?", "안녕하세요. 회사가 무슨 일을 하나요?"],
        ["B", "We provide AI and network solutions for businesses.", "기업을 위한 AI·네트워크 솔루션을 제공해요."],
        ["A", "Interesting. Can I see a demo?", "흥미롭네요. 데모 볼 수 있을까요?"],
        ["B", "Of course. Our expert will explain this demo. Just a moment, please.", "물론이죠. 저희 전문가가 설명해 드릴 거예요. 잠시만요."],
        ["A", "Sure, thanks.", "네, 고마워요."]
      ]
    },
    {
      id: "d2",
      title: "못 알아들었을 때",
      lines: [
        ["A", "Do you have any solutions for logistics companies in Europe?", "유럽 물류 회사를 위한 솔루션이 있나요?"],
        ["B", "Sorry, could you speak a little more slowly, please?", "죄송해요, 조금만 천천히 말씀해 주시겠어요?"],
        ["A", "Sure. Solutions for logistics. In Europe.", "네. 물류용 솔루션이요. 유럽에서요."],
        ["B", "I'm not sure. Let me get my colleague.", "잘 모르겠어요. 제 동료를 불러올게요."],
        ["A", "That would be great.", "그러면 좋겠네요."]
      ]
    },
    {
      id: "d3",
      title: "미팅 일정 잡기",
      lines: [
        ["A", "Can we set up a meeting with your team?", "팀과 미팅을 잡을 수 있을까요?"],
        ["B", "Of course. Would 3 o'clock tomorrow work for you?", "물론이죠. 내일 3시 괜찮으세요?"],
        ["A", "3 o'clock is fine. Where should we meet?", "3시 좋아요. 어디서 만날까요?"],
        ["B", "The meeting will be in the meeting room at our booth. Our booth is in Hall 3.", "저희 부스 회의실에서요. 저희 부스는 3홀에 있어요."],
        ["A", "Great. Here is my business card.", "좋아요. 제 명함이에요."],
        ["B", "Thank you. Here is my business card. See you tomorrow.", "감사합니다. 제 명함입니다. 내일 뵐게요."]
      ]
    },
    {
      id: "d4",
      title: "부문장님 소개",
      lines: [
        ["B", "Thank you for coming today. Let me introduce our executive.", "오늘 와 주셔서 감사합니다. 저희 임원을 소개해 드릴게요."],
        ["B", "This is Mr. Kim, the head of our B2B business.", "이분은 저희 B2B 사업 부문장이신 김 부문장님입니다."],
        ["A", "Nice to meet you, Mr. Kim. Thank you for your time.", "만나서 반갑습니다. 시간 내 주셔서 감사합니다."],
        ["B", "Our executive will speak in Korean, and our interpreter will translate.", "임원께서는 한국어로 말씀하시고, 통역사가 통역할 거예요."],
        ["A", "No problem at all.", "전혀 문제없어요."],
        ["B", "Please have a seat. Would you like something to drink?", "앉으세요. 마실 것 드릴까요?"]
      ]
    },
    {
      id: "d5",
      title: "미팅 끊고 이동하기",
      lines: [
        ["B", "I'm sorry to interrupt, but we have about five minutes left.", "말씀 중에 죄송하지만, 5분 정도 남았어요."],
        ["A", "Oh, I see. Let's wrap up then.", "아, 그렇군요. 그럼 마무리하죠."],
        ["B", "Thank you. Could we take a photo together?", "감사합니다. 같이 사진 찍어도 될까요?"],
        ["A", "Of course.", "물론이죠."],
        ["B", "We will follow up by email. We need to leave for the next meeting.", "이메일로 후속 연락 드릴게요. 다음 미팅 때문에 가 봐야 해요."],
        ["A", "Thank you for coming. Let's keep in touch.", "와 주셔서 감사해요. 계속 연락해요."]
      ]
    },
    {
      id: "d6",
      title: "택시 타기",
      lines: [
        ["A", "Hello. Where to?", "안녕하세요. 어디로 가세요?"],
        ["B", "To Fira Gran Via, please. The north entrance.", "피라 그란비아로 가 주세요. 북쪽 입구요."],
        ["A", "Okay.", "알겠습니다."],
        ["B", "How long does it take?", "얼마나 걸려요?"],
        ["A", "About twenty minutes, depending on traffic.", "교통 상황에 따라 20분 정도요."],
        ["B", "Can I pay by card?", "카드로 계산할 수 있나요?"],
        ["A", "Yes, card is fine.", "네, 카드 돼요."]
      ]
    },
    {
      id: "d7",
      title: "고객 저녁 접대",
      lines: [
        ["B", "Hello. We have a reservation for five under LG U+.", "안녕하세요. LG유플러스 이름으로 5명 예약했어요."],
        ["A", "Yes, this way, please.", "네, 이쪽으로 오세요."],
        ["B", "Is there anything you don't eat?", "못 드시는 음식 있으세요?"],
        ["A", "No, I eat everything. What do you recommend?", "아뇨, 다 먹어요. 뭘 추천하세요?"],
        ["B", "The seafood here is famous. Dinner is on us tonight.", "여기 해산물이 유명해요. 오늘 저녁은 저희가 대접할게요."],
        ["A", "That's very kind of you. Cheers!", "정말 친절하시네요. 건배!"]
      ]
    },
    {
      id: "d8",
      title: "배지 분실",
      lines: [
        ["B", "Excuse me. I lost my badge. Where is the information desk?", "실례합니다. 배지를 잃어버렸어요. 안내 데스크가 어디예요?"],
        ["A", "It's near the south entrance. Do you have your passport?", "남쪽 입구 근처에 있어요. 여권 있으세요?"],
        ["B", "Yes, here is my passport.", "네, 여기 여권이요."],
        ["A", "Okay. They can print a new badge for you.", "좋아요. 거기서 새 배지를 출력해 줄 거예요."],
        ["B", "Thank you very much.", "정말 감사합니다."]
      ]
    }
  ]
};
