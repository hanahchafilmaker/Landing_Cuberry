// ─────────────────────────────────────────────────────────────
// 한영 자동 번역 사전 (ko → en)
//
// 랜딩의 모든 한국어 문구는 이 사전을 거쳐 영어로 바뀝니다.
//   · 키  = 화면에 나오는 한국어 원문 (띄어쓰기·줄바꿈 차이는 자동으로 흡수)
//   · 값  = 영어 화면에서 보여줄 문장. {name} 같은 자리는 컴포넌트가 채웁니다.
//   · 키가 없으면? 아래 rules(금액·길이·특허번호 등)를 먼저 시도하고,
//     그래도 없으면 한국어 원문을 그대로 보여줍니다(글자가 사라지는 일은 없습니다).
//
// 새 문구를 추가할 때는 여기에 영어 문장만 더하면 됩니다.
// 빠진 번역은 `npm run test:i18n` 이 모두 찾아냅니다.
// ─────────────────────────────────────────────────────────────

export type Vars = Record<string, string | number>;

/** 영문 화면에서 쓰는 ko → en 사전 (정적 문구 + 운영 CMS 시드 문구) */
export const en: Record<string, string> = {
  "목구멍": "Poverty Knows No Law",
  "AI 콘텐츠 스튜디오가\n실제로 납품한 작업": "Work the AI content studio\nhas actually delivered",
  "TV·웹드라마 같은 방송 작품부터 커머셜, 기업 영상까지. 작품중심·광고·기타 세 갈래로 나눠 실제 납품 작업과 제작 범위를 함께 확인하실 수 있습니다.": "From broadcast work such as TV series and web dramas to commercials and corporate films. Browse it in three views — Craft, Commercial and Other — with the scope of each project.",
  "포트폴리오 분류": "Portfolio category",
  "TV · 웹드라마": "TV · web drama",
  "커머셜 · 브랜드 필름": "Commercial · brand film",
  "기업 · 모션 · 인터뷰": "Corporate · motion · interview",
  "납품 규격(비율·해상도)은 어떻게 정하나요?": "How are the delivery specs (aspect ratio and resolution) decided?",
  "9:16·16:9, 4K·1080p 등 채널별 규격을 기획 단계에서 확정합니다. 매체 규격이 정해져 있으면 그 기준에 맞춰 제작합니다.": "We lock the channel specs (9:16, 16:9, 4K, 1080p and so on) during planning. If your media outlet already has a spec, we produce to that.",
  "수정은 몇 회까지 포함인가요?": "How many rounds of revisions are included?",
  "단발 기준 2회(1차 가편집본, 2차 최종본)가 기본입니다. 기획·스토리보드 컨펌 후 구성(장면·스토리) 변경은 재견적 대상입니다.": "Two rounds as standard (first rough cut, then final): once the plan and storyboard are approved, changes to the composition (scenes or story) require a new estimate.",
  "납품 파일은 어떤 형식으로 받나요?": "What file formats do I receive?",
  "납품 시 확정된 규격(비율·해상도·버전)으로만 출력합니다. 이후 규격 변경이나 추가 버전이 필요하면 재출력 절차를 거쳐야 하므로, 납품 전에 필요한 규격을 모두 확정해 주세요.": "We render only to the specs confirmed before delivery (ratio, resolution and version). Any later spec change or extra version requires a re-render, so please lock every spec you need before delivery.",
  "인물·캐릭터 시트는 매번 새로 만드나요?": "Do you rebuild the character sheets every time?",
  "한 번 만든 인물·배경 시트는 재사용합니다. 신규 인물·공간이 필요할 때만 시트를 새로 제작합니다.": "Character and background sheets are reused once built. New sheets are created only when a new character or location is needed.",
  "AI 생성 결과가 마음에 안 들면 어떻게 하나요?": "What if I don't like the AI-generated result?",
  "씬마다 후보 3~5개를 생성해 선택합니다. 연출·검수 담당이 컷 적합성을 함께 확인합니다.": "We generate three to five candidates per shot and select from them, with the directing and review leads checking how each cut fits.",
  "외국어 버전·더빙도 가능한가요?": "Can you produce foreign-language versions or dubbing?",
  "가능합니다. 언어별 현지화(자막·더빙)로 제작하며 한국어·영어·일본어 납품 이력이 있습니다.": "Yes. We localise per language (subtitles and dubbing) and have delivered Korean, English and Japanese versions.",
  "3D·모션그래픽도 제작하나요?": "Do you also produce 3D and motion graphics?",
  "합니다. 3D 에셋·애니메이션, 모션그래픽·AR 트래킹 합성, 인포그래픽 모션까지 제작합니다.": "We do: 3D assets and animation, motion graphics and AR tracking compositing, and animated infographics.",
  "저작권과 원본 파일은 어떻게 되나요?": "What about copyright and the source files?",
  "저작재산권은 협의된 계약 조건에 따라 의뢰사에 귀속됩니다(라이선스 음원·폰트는 라이선스 범위 내). 마스터·작업 소스는 납품일로부터 3개월 보관합니다.": "Economic copyright transfers to the client under the agreed contract terms (licensed music and fonts stay within their licence). Masters and working sources are kept for three months from the delivery date.",
  "검수는 어떻게 진행되나요?": "How does the review process work?",
  "연출과 분리된 감독 검수를 거칩니다. 글자 깨짐·타사 로고 노출·자막 오탈자·납품 규격을 전수 확인합니다.": "A director reviews the work separately from the production team, checking every frame for broken text, third-party logos, subtitle typos and delivery specs.",
  "어떤 장르를 제작해왔나요?": "Which genres have you produced?",
  "광고(커머셜)·TV·웹드라마 중심으로, 기업 홍보·브랜드 필름·가이드까지 제작했습니다.": "Mainly commercials, TV and web drama, along with corporate films, brand films and guides.",
  "기획·콘티부터 AI 실사 씬 5컷, 편집·색보정, 감독 검수까지": "Script and storyboard, five AI live-action shots, edit, grade and director review",
  "기획 · 콘티": "Script · storyboard",
  "AI 실사 씬 5컷": "5 AI live-action shots",
  "편집 · 색보정 · 자막": "Edit · grade · subtitles",
  "검수 · 9:16 세로": "Review · 9:16 vertical",
  "스토리보드부터 캐릭터 시트, 모션그래픽·사운드까지": "Storyboard, character sheets, motion graphics and sound",
  "캐릭터 시트 관리": "Character sheets",
  "모션그래픽 · 트래킹": "Motion graphics · tracking",
  "기획부터 DI·사운드·감독 검수까지 전 공정, 전담 PM 운영": "Full pipeline from planning to DI, sound and director review, with a dedicated PM",
  "기획 · 스토리보드": "Planning · storyboard",
  "인물 · 배경 시트 세트": "Character · background sheet set",
  "AI 실사 씬 7컷": "7 AI live-action shots",
  "색보정 DI · 사운드": "Colour DI · sound",
  "감독 검수 · 전담 PM": "Director review · dedicated PM",
  "세로 숏폼": "Vertical shorts",
  "세로": "Vertical",
  "DI 플레이트": "DI plate",
  "DI 가이드": "DI guide",
  "기타": "Other",
  "작품중심": "Original works",
  "폴더 필터": "Folder filter",
  "포트폴리오 검색": "Search the portfolio",
  "작품·브랜드·툴 검색 (예: 구미호, 토이팜, 모나리자)": "Search by title, brand or tool (e.g. Gumiho, Toy Farm, Mona Lisa)",
  "검색 지우기": "Clear search",
  "검색과 일치하는 작품이 없습니다.": "No projects match your search.",
  "이 분류에 공개된 영상이 없습니다.": "No published videos in this category.",
  "영상 버전 선택": "Choose a version",
  "가이드": "Guides",
  "데모 · 쇼릴": "Demo · Showreel",
  "한국어": "Korean",
  "영어": "English",
  "일본어": "Japanese",
  "납품본": "Delivery",
  "트레일러": "Trailer",
  "하이라이트": "Highlight",
  "쇼릴": "Showreel",
  "티저": "Teaser",
  "파일럿": "Pilot",
  "메이킹": "Making-of",
  "기본": "Default",
  "KO 자막": "KO subtitles",
  "EN 자막": "EN subtitles",
  "JA 자막": "JA subtitles",
  "성남시": "Seongnam City",
  "스캔팡": "ScanPang",
  "제주공모": "Jeju Contest",
  "천년의 사랑": "A Thousand Years of Love",
  "9:16": "9:16",
  "전 KBS PD": "Former KBS producer",
  "XCONDA 총괄": "Head of XCONDA",
  "AI 제작 총괄": "AI production lead",
  "감독": "Director",
  "이야기부터 완성까지,\n큐브베리의 제작진": "From story to screen,\nthe people of CubeBerry",
  "방송·드라마·애니메이션 작가부터 AI 제작·편집·라이브 콘텐츠 전문가까지. 큐브베리의 직원과 주요 제작 이력을 소개합니다.": "Meet the people of CubeBerry and their production credits — writers for broadcast, drama and animation, alongside specialists in AI production, editing and live content.",
  // Company Profile 2026 — team biographies (pages 6–9).
  "전 KBS PD · XCONDA 총괄": "Former KBS producer · Head of XCONDA",
  "전 KBS 예능·드라마 PD, 큐브베리 설립 및 콘텐츠 제작 총괄": "Former KBS entertainment and drama producer; founder of CubeBerry and head of content production",
  "XCONDA AI 제작 파이프라인 설계 · KBS미디어 AI 드라마 제작 강의": "Designed the XCONDA AI production pipeline; teaches AI drama production at KBS Media",
  "〈전설의 고향: 구미호〉 연출 · 한국AI콘텐츠크리에이터협회 부회장": "Director, Hometown of Legends: Gumiho; Vice President, Korea AI Content Creators Association",
  "AI 영상 관련 특허 발명자": "Inventor on AI video patents",
  "손수영": "Son Soo-yeong",
  "방송·드라마·애니메이션 작가": "Broadcast, drama & animation writer",
  "SBS 〈웃찾사〉 · MBC 〈출발! 비디오 여행〉 집필": "Writer on SBS People Looking for a Laugh and MBC Video Travel",
  "제일기획 유튜브 광고 콘텐츠 〈이태원 클라쓰룸〉 · 〈카피카피룸룸〉": "Cheil Worldwide YouTube ad content: Itaewon Classroom and Copy Copy Room Room",
  "KBS2 〈내 생애 마지막 오디션〉 · EBS 애니메이션 〈안녕! 부부토〉": "KBS2 My Last Audition; EBS animation Hello Bubuto",
  "KBS·MBC·SBS·EBS 방송 집필 · 드라마·예능·다큐멘터리 스토리텔링": "Writing credits across KBS, MBC, SBS and EBS; drama, entertainment and documentary storytelling",
  "조규원": "Cho Kyu-won",
  "드라마·애니메이션 작가": "Drama & animation writer",
  "KBS2 〈아이리스〉·〈아이리스 2〉 · MBC 〈이몽〉 집필": "Drama: KBS2 IRIS and IRIS 2; MBC Different Dreams",
  "애니메이션 〈마법천자문〉 · 〈올림포스 가디언〉 · 〈장금이의 꿈〉": "Animation: Magic Chunjamun, Olympus Guardian and Jang Geum’s Dream",
  "〈꼬마 신선 타오〉 · 〈미미와 다다의 미술탐험대〉": "Tao the Little Wizard; Mimi and Dada’s Art Adventure",
  "대표 IP 공동 집필 및 스토리 참여 · 드라마·영화·소설 창작": "Co-writer with story credit on our flagship IP; storytelling across drama, film and fiction",
  "노은주": "Noh Eun-joo",
  "드라마·애니메이션·웹툰 작가": "Drama, animation & webtoon writer",
  "애니메이션 〈전설의 고향: 구미호〉 · 〈해피러스〉 집필": "Animation: Hometown of Legends: Gumiho and Happyrus",
  "영화 〈강남 변호사〉 각색 · 드라마 〈무법 변호사〉 집필 참여": "Adaptation for Gangnam Lawyer; scriptwriting on Lawless Lawyer",
  "웹툰 〈기묘한 가게의 해결사들〉 · 한중 합작 숏폼 드라마 〈황제의 요리사〉 집필": "Webtoon Troubleshooters of the Odd Shop; writing The Emperor’s Chef, a Korea-China short-form drama",
  "구미호 세계관 시즌 구성·캐릭터 서사 및 AI 제작용 스토리 바이블 설계": "Season structure, character arcs and AI-ready story bibles for the Gumiho universe",
  "AI 제작 총괄 · 감독": "AI production lead · Director",
  "KBS 〈성물〉 · 〈한국전쟁 이동외상센터〉 · 〈전설의 고향〉 AI 애니메이션 연출·제작": "Directed and produced KBS Seongmul (Sacred Relics), Korean War Mobile Trauma Center and Hometown of Legends AI animation",
  "KBS·MBC·SBS 드라마 300회 이상 음악감독 — 〈사랑비〉·〈반올림〉·〈부자의 탄생〉·〈동안미녀〉·〈8월의 신부〉 등": "Music director on 300+ KBS/MBC/SBS drama episodes: Love Rain, Banolim, Birth of the Rich, Baby-Faced Beauty, August Bride and more",
  "부활·박완규·애쉬그레이·크리스 레오네 등 뮤직비디오 50편 이상 연출·촬영·편집": "Directed, shot and edited 50+ music videos for Boohwal, Park Wan-kyu, Ashgray, Kris Leone and others",
  "통일부 〈To be One〉 · 법무부 학교폭력 예방 캠페인 연출": "Directed Ministry of Unification To be One and Ministry of Justice school violence prevention campaigns",
  "두바이 AI 영화제(AIFF) 출품작 AI 제작 총괄": "AI production lead on a film entered in the Dubai AI Film Festival (AIFF)",
  "미샤·배스킨라빈스·하이트·코웨이 TVCF": "TV commercials: MISSHA, Baskin-Robbins, HITE and Coway",
  "에버랜드·국립과천과학관 미디어아트 기획·연출": "Media art planning and direction: Everland and Gwacheon National Science Museum",
  "최종현": "Choi Jong-hyun",
  "AI 콘텐츠 감독": "AI content director",
  "와디즈·네이버 쇼핑라이브 라이브커머스 총괄 PD": "Lead producer for live commerce: Wadiz and Naver Shopping Live",
  "영화 〈택시운전사〉 VFX · 〈공수도〉 캐스팅 디렉터": "VFX on A Taxi Driver; casting director on Gongsoodo",
  "국방부 한국전쟁 70주년 영상 수상 · 인천소방본부 공모전 대상": "Award for the Ministry of National Defense Korean War 70th anniversary video; Grand Prize, Incheon Fire Department competition",
  "과기정통부·KISA 수상 · 한국공간디자인협회 특별상": "MSIT × KISA award; Special Prize, Korea Spatial Design Association",
  "황보민혁": "Hwangbo Min-hyuk",
  "영상 콘텐츠 기획": "Video content planning",
  "인도 Ballaleshwar Clinic · 독일 Jagolskileon 채널 광고·홍보영상": "Commercial and promotional videos for Ballaleshwar Clinic (India) and Jagolskileon channel (Germany)",
  "태국 방콕 Aozora Restaurant · The Loft 광고·홍보영상": "Commercial and promotional videos for Aozora Restaurant (Bangkok, Thailand) and The Loft",
  "태국 AI 숏폼 드라마 제작 · 유튜브 채널 운영": "AI short-form drama production in Thailand; YouTube channel management",
  "김재환": "Kim Jae-hwan",
  "AI 영상·생성형 미디어 연출": "AI video & generative media direction",
  "KBS 특집 다큐멘터리 〈성물〉 · 〈한국전쟁 이동외상센터〉 AI 영상 제작": "AI video production for KBS documentary specials Seongmul (Sacred Relics) and Korean War Mobile Trauma Center",
  "AI 애니메이션 〈TV동화 행복한 세상〉 · 어린이날 특집 〈구미호〉 제작": "AI animation TV Fairy Tale: A Happy World and Children’s Day special Gumiho",
  "박완규 〈수호〉 · 부활 〈To be one〉·〈사랑하고 있다〉·〈이별에서 영원으로〉 뮤직비디오 편집": "Music video editing: Park Wan-kyu Suho; Boohwal To be one, I’m in Love and From Farewell to Eternity",
  "배예은": "Bae Ye-eun",
  "영화·드라마 편집": "Film & drama editing",
  "영화 〈추격자〉·〈황해〉·〈거북이 달린다〉·〈기술자들〉 현장 편집": "On-set film editing: The Chaser, The Yellow Sea, Running Turtle and The Con Artists",
  "영화 〈백야행〉·〈화차〉·〈완득이〉·〈오늘의 연애〉 현장 편집": "On-set film editing: White Night, Helpless, Punch and Love Forecast",
  "OCN 〈트랩〉·〈번외수사〉 · JTBC 〈보좌관〉 시즌 1·2 편집": "Drama editing: OCN Trap and Team Bulldog: Off-Duty Investigation; JTBC Chief of Staff seasons 1 and 2",
  "KBS 〈붉은 단심〉 · SBS 〈국민사형투표〉 편집": "Drama editing: KBS Bloody Heart and SBS The Killing Vote",
  "차하나": "Cha Ha-na",
  "라이브·미디어 콘텐츠 PD": "Live & media content producer",
  "춘천애니메이션박물관·국립중앙도서관·화성어린이문화센터 등 국공립 전시시설 20곳 이상 미디어 기술 콘텐츠 기획·제작": "Media technology content for 20+ public exhibition venues, including Chuncheon Animation Museum, National Library of Korea and Hwaseong Children’s Culture Center",
  "반려다움·슬룸·헤드스파7·인스탁스·SK매직·삼성 TV 등 50개 이상 브랜드 라이브커머스 총괄 PD": "Lead live commerce producer for 50+ brands, including Banryeodaum, Sloom, Head Spa 7, Instax, SK Magic and Samsung TV",
  "채널A 〈지붕 위의 막걸리〉 · JTBC 〈취향존중 리얼라이프 – 취존생활〉 · TV조선 〈코리아헌터〉 PD": "Entertainment producer: Channel A Makgeolli on the Roof, JTBC Chwijon Life and TV Chosun Korea Hunter",
  // ── 브랜드 · 내비게이션 · 공통 ───────────────────────────────
  "주식회사 큐브베리": "CUBEBERRY Inc.",
  "㈜큐브베리": "CUBEBERRY Inc.",
  "회사소개": "Company",
  "스튜디오": "Studio",
  "엑스콘다": "XCONDA",
  "문의": "Contact",
  // 콘텐츠 탭 (2026-10-14 — 긴 페이지를 네 탭으로 나눠 보기)
  "콘텐츠 탭": "Content tabs",
  "현재 탭: {tab}": "Current tab: {tab}",
  "XCONDA 시작하기": "Get started with XCONDA",
  "XCONDA 시작하기 ↗": "Get started with XCONDA ↗",
  "본문으로 바로가기": "Skip to content",
  "주 메뉴": "Main menu",
  "모바일 메뉴": "Mobile menu",
  "메뉴 열기": "Open menu",
  "메뉴 닫기": "Close menu",
  "언어": "Language",
  "언어 선택": "Select language",

  // ── 히어로 ──────────────────────────────────────────────────
  "방송처럼, AI 영상을 연출하세요": "Direct AI video the broadcast way.",
  "방송 전문가들이 이끄는 AI 콘텐츠 기업입니다. 우리가 직접 쓰는 도구를 만들고, 그 도구로 지상파에 방영되는 작품을 만듭니다.":
    "We are an AI content company led by broadcast professionals. We build the tools we use ourselves — and use them to make work that airs on terrestrial television.",
  "IR · 취재 · 제휴 문의": "IR · Press · Partnership",
  "IR · 취재 문의": "IR · Press inquiry",
  "프로젝트 상담하기": "Discuss a project",
  "우리가 만든 작품 {count}편": "Our work · {count} titles",
  "주요 이력 보기 {count}건": "View selected credits · {count}",
  "포트폴리오 →": "Portfolio →",
  "작품 더 보기": "Load more projects",
  "{brand} 홈으로": "{brand} home",
  "{name} {price} 자세히 보기": "{name} {price} — see details",
  "〈한국전쟁 이동외상센터〉 스틸": "〈Korean War Mobile Trauma Center〉 still",
  "〈콜드사이트〉 스틸": "〈Cold Site〉 still",
  "〈TV동화 행복한 세상〉 리메이크 스틸": "〈TV Fairy Tales: A Happy World〉 remake still",
  "〈디비전 제로〉 스틸": "〈Division Zero〉 still",
  "〈이상한 나라의 이엘〉 스틸": "〈EL in Wonderland〉 still",
  "〈토이팜〉 스틸": "〈Toy Palm〉 still",

  // ── 숫자 요약 ───────────────────────────────────────────────
  "숫자 요약": "Key numbers",
  " 건": " patents",
  " 편": " titles",
  " 곳": " partners",
  "특허 등록 · 가출원 자료 1건 별도": "Patents registered · 1 provisional application document",
  "KIPO 특허증 기준": "Per KIPO patent certificates",
  "KBS 지상파 방영작": "KBS terrestrial broadcasts",
  "2026 공사창립 대기획 〈성물〉 · 2025 6.25 특집, 어린이날 특집":
    "2026 KBS founding special 〈Seongmul〉 · 2025 Korean War and Children's Day specials",
  "KOCCA 콘텐츠랩 AI 웹드라마": "KOCCA Content Lab AI web dramas",
  "2026 · 현역 감독 4팀": "2026 · four working director teams",
  "해외 업무협약 · 2026": "Overseas partnerships · 2026",
  "싱가포르 2 · 홍콩 1 · 중국 3": "Singapore 2 · Hong Kong 1 · China 3",

  // ── 두 섹터 ─────────────────────────────────────────────────
  "만드는 팀과, 만드는 도구": "The team that makes, and the tool it makes with",
  "큐브베리 스튜디오": "CUBEBERRY Studio",
  "기획부터 유통까지, 방영 가능한 완성도로 한 팀이 끝까지 만듭니다.":
    "From planning to distribution — one team carries a project all the way to broadcast quality.",
  "작품과 팀 보기 →": "See the work and the team →",
  "컷이 바뀌어도 공간과 인물이 무너지지 않는 롱폼 AI 영상 플랫폼.":
    "A long-form AI video platform where spaces and characters hold together across every cut.",
  "플랫폼 보기 →": "See the platform →",

  // ── WHAT WE DO ──────────────────────────────────────────────
  "방송과 AI,\n스튜디오와 IP": "Broadcast and AI,\nstudio and IP",
  "방송": "Broadcast",
  "KBS 출신 PD와 지상파 전 채널 집필 작가진, 현업 드라마 감독이 기획과 서사를 맡습니다.":
    "Producers from KBS, writers who have worked across every terrestrial channel, and working drama directors lead the planning and the story.",
  "AI 기술 · XCONDA": "AI technology · XCONDA",
  "컷이 바뀌어도 공간과 인물이 유지되는 롱폼 AI 영상 플랫폼을 직접 개발하고 운영합니다.":
    "We build and run our own long-form AI video platform that keeps spaces and characters consistent across cuts.",
  "제작 스튜디오": "Production studio",
  "기획부터 스토리, 생성, 편집, 후반, 유통까지 한 팀이 끝까지 책임집니다.":
    "One team owns it end to end — planning, story, generation, editing, post and distribution.",
  "오리지널 IP": "Original IP",
  "〈전설의 고향〉 REBOOT, 〈토이팜〉 등 자체 세계관을 시즌제와 다국어로 확장합니다.":
    "We expand our own worlds — 〈Legend of the Hometown〉 REBOOT, 〈Toy Palm〉 and more — into seasons and multiple languages.",

  // ── 대표 ────────────────────────────────────────────────────
  "“방송 현장에서 28년간 지켜온 단 하나의 원칙은 결과물에 대한 무한 책임입니다.”":
    "“One principle has guided my 28 years on broadcast sets: total accountability for the result.”",
  "이진서 · 큐브베리 대표이사": "Lee Jin-seo · CEO, CUBEBERRY",
  "前 KBS 드라마 PD(1995~2023). 큐브베리를 설립해 XCONDA AI 제작 파이프라인을 설계하고 콘텐츠 제작을 총괄합니다. 〈전설의 고향: 구미호〉를 연출했습니다.":
    "Former KBS drama PD (1995–2023). He founded CUBEBERRY, designed the XCONDA AI production pipeline and oversees all content production. He directed 〈Legend of the Hometown: Gumiho〉.",
  "협회": "Association",
  "한국AI콘텐츠크리에이터협회 부회장": "Vice President, Korea AI Content Creators Association",
  "수상": "Awards",
  "AI 미디어 융합기술 공모전 우수상(과기정통부·RAPA, 단체) · 경기도지사 표창": "Excellence Award (team), AI Media Convergence Technology Competition (MSIT / RAPA); Gyeonggi Governor’s Commendation",
  "미디어 융합기술 공모전 우수상(과기정통부·RAPA, 단체) · 경기도지사 표창":
    "Excellence Award, Media Convergence Technology Competition (MSIT · RAPA, team) · Gyeonggi Province Governor's Commendation",
  "특허": "Patents",
  "등록 특허 발명자": "Inventor on registered patents",
  "이진서": "Lee Jin-seo",
  "{name} 대표 프로필 사진": "Portrait of {name}, CEO",

  // ── 연혁 ────────────────────────────────────────────────────
  "HISTORY · 기록": "HISTORY · MILESTONES",
  "연혁": "Milestones",
  "연도 선택": "Filter by year",
  "전체": "All",
  "{count}건 표시 중": "{count} entries shown",
  "ACE Fair 2026에서 홍콩·중국 기업 4곳과 업무협약 체결":
    "Signed MOUs with four Hong Kong and Chinese companies at ACE Fair 2026",
  "특허 등록 · 온톨로지 제약 기반 시퀀스형 콘텐츠 생성 기법":
    "Patent registered · sequence content generation using ontology-constrained verification",
  "특허 등록 · 물리 시뮬레이션 데이터 역산 기반 생성형 AI 콘텐츠 다중 검증·자동 보정 시스템":
    "Patent registered · multi-verification and auto-correction system for generative AI content based on inverse physics-simulation data",
  "싱가포르 Lights & Shadows, Codomo와 업무협약(MOU) 2건 체결 · Codomo 자체 IP 〈Potato Pirates〉 롱폼 애니메이션 제작 협력":
    "Signed two MOUs with Singapore's Lights & Shadows and Codomo · co-producing the long-form animation 〈Potato Pirates〉 based on Codomo's own IP",
  "XCONDA 베타 서비스 출시": "XCONDA beta released",
  "KBS 공사창립 대기획 4부작 다큐멘터리 〈성물〉 AI 파트 제작·방영":
    "Produced and aired the AI segments of 〈Seongmul〉, KBS's four-part founding-anniversary documentary",
  "XCONDA MVP 출시": "XCONDA MVP released",
  "한국콘텐츠진흥원 뉴미디어 신기술 콘텐츠랩 운영기관 선정":
    "Selected to operate the KOCCA New Media Technology Content Lab",
  "특허 출원 · 온톨로지 제약 기반 시퀀스형 콘텐츠 생성 기법":
    "Patent filed · sequence content generation using ontology-constrained verification",
  "KBS 6.25 특집 다큐 〈한국전쟁 이동외상센터〉 AI 파트 제작·방영":
    "Produced and aired the AI segments of 〈Korean War Mobile Trauma Center〉, KBS's Korean War special documentary",
  "AI 애니메이션 〈전설의 고향-구미호〉 KBS1 어린이날 특집 방영":
    "AI animation 〈Legend of the Hometown – Gumiho〉 aired as a KBS1 Children's Day special",
  "벤처기업 인증": "Certified venture company",
  "주식회사 큐브베리 설립": "CUBEBERRY Inc. founded",

  // ── 특허 ────────────────────────────────────────────────────
  "기술 · 특허": "Technology · Patents",
  "증빙은 문서의 첫 페이지이며, 개인정보 보호를 위해 일부 내용을 가렸습니다.": "The evidence shows the first page of each document; some details have been redacted for privacy.",
  "{title} 증빙 이미지 크게 보기": "View the evidence image for {title} at full size",
  "이미지 크게 보기": "View full image",
  "등록": "Registered",
  "출원": "Filed",
  "가출원": "Provisional application",
  "가출원서": "Provisional application document",
  "서류 표기일": "Document date",
  "물리 시뮬레이션 데이터의 역산을 이용한 생성형 인공지능 콘텐츠의 다중 검증 및 자동 보정 시스템":
    "System for multi-verification and auto-correction of generative AI content using inversion of physics-simulation data",
  "온톨로지 제약 기반 위반 검증 및 상태 전이 전파를 이용한 시퀀스형 콘텐츠 생성 기법":
    "Method for generating sequential content using ontology-constrained violation checks and state-transition propagation",
  "인공지능 기반 커플 매칭 시스템": "AI-based couple matching system",
  "인공지능을 활용한 동영상의 다자 립싱크 더빙 시스템 및 방법":
    "Multi-character lip-sync dubbing system and method for videos using artificial intelligence",
  "2D 영상 내 3D 요소 추출·삽입 기반 미디어 콘텐츠 제작 방법 및 시스템":
    "Method and system for producing media content by extracting and inserting 3D elements in 2D video",

  // ── XCONDA · AI LAB ─────────────────────────────────────────
  "AI를 단순 생성 버튼으로\n쓰지 않습니다": "We don't use AI as\njust a generate button",
  "기획·공간·캐릭터·동선·편집을 하나의 제작 흐름으로 연결해, 결과를 예측하고 수정할 수 있게 설계합니다. XCONDA는 큐브베리의 올인원 AI 영상 제작 플랫폼으로, 14개 이상의 AI 모델을 하나의 흐름으로 연결합니다.":
    "We connect planning, space, characters, blocking and editing into a single production flow, so results can be predicted and revised. XCONDA is CUBEBERRY's all-in-one AI video platform, linking 14+ AI models into one pipeline.",
  "홀로그램 스토리보드 앞에서 연출하는 감독": "A director at work in front of a holographic storyboard",
  "시나리오와 참고 이미지를 9컷 보드로 구조화하고, 필요한 컷만 선택해 다시 생성합니다.":
    "Scripts and references are structured into a 9-cut board, and only the cuts you need are regenerated.",
  "전체를 버리지 않고 연출 의도를 유지합니다. 각 컷의 앵글·무드·타이밍을 설정하고, 원하는 프레임을 그대로 구현합니다.":
    "You keep your directorial intent instead of starting over. Set the angle, mood and timing of each cut and get the frames you asked for.",

  // ── 포트폴리오 (기본 작품) ───────────────────────────────────
  "결과물로 증명하는\n제작 역량": "Production capability,\nproven by the work",
  "기업 홍보영상부터 브랜드 필름, 광고, AI 콘텐츠까지. 실제 프로젝트의 기획 의도와 제작 범위를 함께 확인해보세요.":
    "Corporate films, brand films, commercials and AI content — see the intent and the scope behind each project.",
  "{title} 영상 보기": "Watch {title}",
  "{title} 새 창에서 보기": "Open {title} in a new window",
  "드라이브 영상 목록을 불러오는 중입니다.": "Loading videos from Google Drive.",
  "드라이브 영상 목록을 불러올 수 없습니다.": "The Google Drive video list could not be loaded.",
  "공개된 드라이브 영상이 없습니다.": "There are no publicly shared Drive videos.",
  "Google Drive에서 이 영상을 재생합니다.": "This video plays from Google Drive.",
  "Google Drive에서 영상 열기": "Open video in Google Drive",
  "닫기": "Close",
  "광고": "Commercial",
  "숏폼": "Short-form",
  "애니메이션": "Animation",
  "영화": "Film",
  "웹드라마": "Web drama",
  "기업": "Corporate",
  "브랜드": "Brand",
  "유튜브": "YouTube",
  "인터뷰": "Interview",
  "모션": "Motion",
  "현대건설 기업 홍보 영상": "Hyundai E&C Corporate Film",
  "미래 스마트시티를 배경으로 현대건설의 기술력과 성장 비전을 담았습니다. 실사 촬영과 CG를 활용해 인류의 미래를 하이테크하고 세련된 비주얼로 구현했습니다.":
    "Set in a future smart city, this film captures Hyundai E&C's engineering and its growth vision, using live-action footage and CG for a high-tech, refined look.",
  "유네코 기업 홍보 영상": "UNECO Corporate Film",
  "철강 부산물 슬래그를 SAT 특허기술로 재활용한 친환경 소재 PS Ball의 가치와 기술력을 담았습니다. 실사 촬영과 생성형 AI를 결합한 기업 홍보 영상입니다.":
    "A corporate film combining live-action footage with generative AI to show the value of PS Ball, an eco-friendly material that recycles steel slag through UNECO's patented SAT technology.",
  "LS전선 기업 홍보 영상": "LS Cable & System Corporate Film",
  "EV 모터용 희토류 영구자석 소재의 정제·금속화·자성화 공정을 모션그래픽으로 시각화해 고효율·고출력·내열성의 가치를 전달했습니다.":
    "Motion graphics visualise the refining, metallisation and magnetisation of rare-earth permanent magnets for EV motors, conveying high efficiency, high output and heat resistance.",
  "비치오네 AI 브랜드 필름": "Bicione AI Brand Film",
  "주얼리 브랜드 비치오네의 공식 브랜드 필름입니다. 생성형 AI로 브랜드의 감성과 메시지를 담았습니다.":
    "The official brand film for jewellery house Bicione, carrying the brand's feeling and message through generative AI.",
  "주얼리 브랜드 비치오네의 공식 브랜드 필름입니다. 바람에 흩날리는 머릿결과 조개 속 다이아몬드 반지를 생성형 AI로 구현해 브랜드의 감성과 메시지를 새로운 비주얼 언어로 담았습니다.":
    "The official brand film for jewellery house Bicione. Hair drifting in the wind and a diamond ring inside a shell were created with generative AI, telling the brand's story in a new visual language.",
  "지메틱 AI 브랜드 필름": "Siematic AI Brand Film",
  "1929년 독일 뢰네에서 시작된 하이엔드 주방가구 브랜드 지메틱의 히스토리를 담았습니다.":
    "The story of Siematic, the high-end kitchen furniture brand founded in 1929 in Röne, Germany.",
  "1929년 독일 뢰네에서 시작된 하이엔드 주방가구 브랜드 지메틱의 히스토리를 담았습니다. 생성형 AI로 구현한 브랜드 역사와 디자이너의 스케치에 제품 실사 촬영을 결합했습니다.":
    "The story of Siematic, the high-end kitchen furniture brand founded in 1929 in Röne, Germany — AI-generated brand history and designer sketches combined with live-action product photography.",
  "셀렉스 릴렉스 샷 윤가이편": "Sellect Relax Shot — Youn Gai",
  "직장인의 스트레스 상황을 코믹하게 그리고 릴렉스 샷으로 해소되는 과정을 위트 있게 담았습니다.":
    "A witty take on workplace stress and how a Relax Shot melts it away.",
  "직장인의 스트레스 상황을 코믹하게 그리고 릴렉스 샷으로 해소되는 과정을 위트 있는 스토리텔링으로 담은 바이럴 광고입니다.":
    "A viral commercial that tells the story of workplace stress — and the relief a Relax Shot brings — with a light touch.",
  "빈센트 의원 인터뷰": "Vincent Clinic Interview",
  "25년간 타투이스트와 의사를 겸업해온 조명신 대표원장의 철학과 진료 현장을 담았습니다.":
    "We captured the philosophy and practice of director Jo Myung-shin, who has worked as both tattoo artist and physician for 25 years.",
  "25년간 타투이스트와 의사를 겸업해온 조명신 대표원장의 철학과 진료 현장을 담아 빈센트 의원의 전문성과 이야기를 진솔하게 전달했습니다.":
    "We captured the philosophy and clinical practice of director Jo Myung-shin — 25 years as both tattoo artist and physician — conveying Vincent Clinic's expertise and story honestly.",
  "한화 에어로스페이스 항공엔진 비전": "Hanwha Aerospace Aero Engine Vision",
  "한화 에어로스페이스 항공엔진 비전 영상": "Hanwha Aerospace Aero Engine Vision Film",
  "전투기 엔진 독자개발부터 소재 국산화, 글로벌 방산수출까지 이어지는 항공엔진 비전을 담았습니다.":
    "The vision for aero engines, from independent fighter-engine development to localised materials and global defence exports.",
  "전투기 엔진 독자개발부터 소재 국산화, 글로벌 방산수출까지 이어지는 항공엔진 비전을 담았습니다. 원본 영상에 스캔라인과 글리치 그래픽을 더해 긴장감 있는 톤으로 편집했습니다.":
    "The vision for aero engines, from independent fighter-engine development to localised materials and global defence exports — edited with scan lines and glitch graphics for a tense tone.",
  "현대 ACT EXPO 인터뷰": "Hyundai ACT EXPO Interview",
  "북미 최대 친환경 상용차 전시회 ACT EXPO에서 현대차 수소전기트럭의 기술적 강점을 담았습니다.":
    "At ACT EXPO, North America's largest eco-friendly commercial vehicle show, we filmed the technical strengths of Hyundai's hydrogen fuel-cell truck.",
  "북미 최대 친환경 상용차 전시회 ACT EXPO에서 현대자동차 수소전기트럭 XCIENT를 직접 시승한 현장의 반응과 기술적 강점을 담았습니다.":
    "At ACT EXPO we filmed reactions and technical strengths around a test drive of Hyundai's hydrogen fuel-cell truck, the XCIENT.",
  "모션그래픽 쇼릴": "Motion Graphics Showreel",
  "기업 홍보영상과 광고에 작업한 모션그래픽 장면을 한 편의 쇼릴로 구성했습니다.":
    "Motion graphics created for corporate films and commercials, cut together into a single showreel.",
  "기업 홍보영상과 광고에 작업한 모션그래픽 장면을 한 편의 쇼릴로 구성했습니다. 타이포그래피, 그래픽 애니메이션, 2D·3D 모션을 담았습니다.":
    "Motion graphics from corporate films and commercials, cut into a single showreel covering typography, graphic animation and 2D·3D motion.",
  "2025 고잉 세븐틴 오프닝": "2025 Going Seventeen Opening",
  "2025 고잉 세븐틴 오프닝 타이틀 시퀀스": "2025 Going Seventeen Opening Title Sequence",
  "13명의 다양한 분야 작가들과 협업해 고잉 세븐틴 로고를 로고 플레이 콘셉트로 제작했습니다.":
    "We worked with thirteen artists from different fields to build the Going Seventeen logo as a logo-play concept.",
  "13명의 다양한 분야 작가들과 협업해 고잉 세븐틴 로고를 로고 플레이 콘셉트로 제작했습니다. 유화·자수·일러스트 등 서로 다른 화풍으로 하나의 로고를 재해석했습니다.":
    "Thirteen artists from different fields reinterpreted one logo through oil painting, embroidery and illustration as a logo-play concept.",
  "CJ대한통운 사업 소개 영상": "CJ Logistics Business Introduction",
  "CJ대한통운이 새롭게 추진하는 4가지 대표 신사업을 소개합니다.":
    "An introduction to the four new flagship businesses CJ Logistics is pursuing.",
  "CJ대한통운이 새롭게 추진하는 4가지 대표 신사업을 소개합니다. 실사 촬영에 라인아트 모션그래픽, 3D 타이포와 제품 비주얼을 더해 스마트 물류를 표현했습니다.":
    "An introduction to the four new flagship businesses CJ Logistics is pursuing — live-action footage layered with line-art motion graphics, 3D typography and product visuals to express smart logistics.",

  // ── 포트폴리오 (운영 CMS 시드) ───────────────────────────────
  // IR_큐브베리_2026 덱에서 추가한 플래그십 IP (2026-10-12)
  "〈전설의 고향-구미호〉 KBS1 방영 · REBOOT": "Hometown of Legends: Gumiho — KBS1 Broadcast & REBOOT",
  "KBS1 어린이날 특집으로 방영된 AI 애니메이션. K-호러 원조 설화를 AI로 재해석해 REBOOT 티저·파일럿까지 완성했습니다.":
    "AI animation aired in KBS1's Children's Day special — a classic K-horror folktale reimagined with AI, completed through the REBOOT teaser and pilot.",
  "경기문화재단": "Gyeonggi Culture Foundation",
  "경기문화재단, 장편 AI 애니메이션, 수행 중": "Gyeonggi Culture Foundation, feature-length AI animation, in production",
  "장편 AI 애니메이션": "Feature-length AI animation",
  "수행 중": "In production",
  "KBS1 방영": "Aired on KBS1",
  "KBS1 방영, 국내 최초 AI 활용, 시즌제 기획": "Aired on KBS1, first AI use in Korean broadcast animation, season-format series",
  "국내 최초 AI 활용": "First AI use in Korean broadcast animation",
  "시즌제 기획": "Season-format series",
  "AI엑스콘다광고": "AI XCONDA Ad",
  "AI XCONDA 광고 · AI 광고 / 브랜드 필름": "AI XCONDA commercial · AI ad / brand film",
  "미국광고_세로숏폼": "US_ad_vertical",
  "미국광고_세로숏폼_9x16.mp4": "US_ad_vertical_9x16.mp4",
  "미국 광고 세로 숏폼 · 9:16 광고 / Short-form": "US vertical short-form · 9:16 commercial / short-form",
  "애니메이션_토이팜": "Toy_Palm_Animation",
  "애니메이션 토이팜 · 애니메이션 / 캐릭터 콘텐츠": "Toy Palm animation · animation / character content",
  "이엘_웹드라마_트레일러": "EL_web_drama_trailer",
  "이엘 웹드라마 트레일러 · 웹드라마 / Trailer": "EL web drama trailer · web drama / trailer",
  "천년의사랑_웹드라마": "Thousand_Year_Love_web_drama",
  "천년의 사랑 웹드라마 · AI 웹드라마 / Series": "Thousand-Year Love web drama · AI web drama / series",
  "콜드사이트_트레일러": "Cold_Site_trailer",
  "콜드사이트 트레일러 · AI 영화 / Trailer": "Cold Site trailer · AI film / trailer",
  "턴_광고": "TURN_Ad",
  "TURN 광고 · XCONDA / AI 광고": "TURN commercial · XCONDA / AI ad",
  "CJ대한통운 오네 시리즈 — 새벽": "CJ Logistics ONE Series — Dawn",
  "“새벽에도 오네?” CJ대한통운의 새벽 배송 서비스 오네(ONE)를 소개합니다. 달이 뜬 고요한 방과 배송지 검색 화면으로 서비스의 흐름을 표현했습니다.":
    "“ONE, even at dawn?” An introduction to ONE, CJ Logistics' early-morning delivery service, expressed through a quiet moonlit room and a delivery-address search screen.",
  "CJ대한통운 오네 시리즈 — 일요일": "CJ Logistics ONE Series — Sunday",
  "“주말에도 오네?” CJ대한통운의 일요일 배송 서비스 오네(ONE)를 소개합니다. 캘린더를 짚는 손끝과 떠오르는 택배 박스로 핵심 메시지를 담았습니다.":
    "“ONE, even on weekends?” An introduction to ONE, CJ Logistics' Sunday delivery service, built around fingertips on a calendar and parcels rising into view.",
  "CJ대한통운 자원 선순환": "CJ Logistics Circular Resources",
  "기후위기와 온실가스 문제에서 출발한 CJ대한통운의 자원 선순환 ESG 프로젝트입니다. 폐기물을 선별하고 순환시키는 과정을 2D 모션그래픽으로 표현했습니다.":
    "A resource-circulation ESG project from CJ Logistics that began with the climate crisis and greenhouse gases — the sorting and recycling process visualised in 2D motion graphics.",
  "CJ대한통운 친환경 패키징": "CJ Logistics Eco Packaging",
  "과도한 포장재 사용 문제에서 출발해 친환경 스마트 패키징을 소개합니다. 비닐 완충재를 종이 완충재로, 테이프형 포장재를 친환경 소재로 바꾸는 과정을 표현했습니다.":
    "Starting from the problem of excess packaging, this film introduces eco-friendly smart packaging — plastic cushioning becoming paper, tape-based wrapping becoming eco materials.",
  "CJ대한통운 오토스토어": "CJ Logistics AutoStore",
  "CJ대한통운이 도입한 물류 로봇 시스템 오토스토어를 소개합니다. 그리드 보관 방식부터 로봇 피킹, 주문에서 출고까지의 흐름을 2D·3D 모션그래픽으로 구현했습니다.":
    "An introduction to AutoStore, the logistics robotics system CJ Logistics adopted — from grid storage to robotic picking and the flow from order to dispatch, in 2D·3D motion graphics.",
  "랭키닷컴 런칭 타이포 영상": "Ranky.com Launch Typography Film",
  "랭키닷컴 런칭을 앞두고 브랜드를 표현하는 키워드를 활용해 정체성을 타이포그래피로 풀어낸 2D·3D 모션그래픽입니다.":
    "Ahead of Ranky.com's launch, brand keywords were turned into typography — a 2D·3D motion graphics piece that spells out the identity.",
  "필립모리스 유해성을 줄인 산업 트렌드": "Philip Morris — Reduced-Harm Industry Trends",
  "유해성을 줄이는 기업들의 노력을 소개합니다. 제로 칼로리 탄산음료 등 산업 전반의 유해성 저감 트렌드를 타이포그래피로 풀어낸 모션그래픽입니다.":
    "A look at companies working to reduce harm — the industry-wide move toward reduced-risk products, from zero-calorie soft drinks on, expressed through typography.",
  "위더스애드 애니메이션 브랜드 필름": "Withers Ad Animation Brand Film",
  "광고주의 간절함이 불러낸 신비로운 존재라는 은유로 위더스애드의 가치와 방향성을 표현했습니다. 정보 과잉 시대의 해답을 일러스트 애니메이션과 실사 내러티브로 담았습니다.":
    "A metaphor — a wondrous being summoned by a client's earnestness — expresses Withers Ad's values and direction, answering the age of information overload with illustrated animation and live-action narrative.",
  "리니지 M 백월": "Lineage M Backwall",
  "리니지 M 세트장 백월에 라이브 송출된 영상입니다. 정적인 일러스트에 구름과 빛, 인물의 미세한 움직임과 각종 효과를 더해 살아있는 배경 모션그래픽으로 완성했습니다.":
    "Footage streamed live onto the back wall of the Lineage M set. Subtle character movement, clouds, light and effects bring a static illustration to life as background motion graphics.",
  "미국 광고 RERE": "US Ad RERE",
  "첨부된 4K 광고 영상입니다. 포트폴리오에서 직접 재생해 영상의 톤과 편집 흐름을 확인할 수 있습니다.":
    "The 4K commercial attached here. Play it right in the portfolio to check the tone and editing flow.",

  // ── 팀 ──────────────────────────────────────────────────────
  "PD의 기획력과 모션그래퍼의\n크리에이티브가 만나는 팀": "Where a PD's planning meets\na motion designer's craft",
  "프로젝트 성격과 규모에 따라 PD·감독·모션·AI·후반 제작 인력을 최적 구성합니다. 방송·감독 이력은 프로젝트 제안 및 계약 범위에 맞춰 상세히 안내드립니다.":
    "We assemble the right mix of PDs, directors, motion, AI and post-production talent for each project. Broadcast and directing credits are shared in detail as part of proposals and contracts.",
  "프로젝트별로 PD·감독·모션·AI·후반 인력을 다시 짜서 구성합니다. 편성 일정과 예산 구간을 알려주시면 바로 견적으로 답합니다.":
    "For every project we re-assemble the mix of PDs, directors, motion, AI and post talent. Share your schedule and budget range and we'll come back with a quote.",
  "팀 구성 상담받기 →": "Talk through your team →",
  "{name} 프로필": "{name} portrait",
  "조민희 PD": "Cho Min-hee",
  "SBS 교양국 PD 출신": "Former SBS factual producer",
  "SBS 〈동물농장〉 PD": "Producer, SBS TV Animal Farm",
  "미샤·베스킨라빈스·하이트·코웨이 TVCF":
    "TV commercials for Misha, Baskin-Robbins, Hite and Coway",
  "에버랜드·국립과천과학관 실감콘텐츠 및 미디어아트 기획·연출":
    "Planned and directed immersive content and media art for Everland and Gwacheon National Science Museum",
  "공연·팬미팅·커머스 라이브 연출·송출": "Live directing and streaming for concerts, fan meetings and live commerce",
  "드라마·영화 DIT / ICA 수료": "DIT for drama and film; completed ICA program",
  "박인회": "Inhoe Park",
  "광고대행사 출신": "Formerly at an advertising agency",
  "르노코리아·MLB·컨버스·BC카드": "Renault Korea, MLB, Converse, BC Card",
  "CJ대한통운·NC소프트·현대": "CJ Logistics, NCSOFT, Hyundai",
  "캐롯·다이슨 브랜드 협업": "Brand collaborations with Carrot and Dyson",
  "대기업 계열 비딩 프로젝트 다수": "Numerous bidding projects for major corporate groups",
  "박찬혁 감독": "Park Chan-hyuk",
  "영상 연출 및 콘텐츠 디렉팅": "Video direction and content directing",
  "브랜드·광고·콘텐츠 프로젝트 협업": "Brand, advertising and content collaborations",
  "프로필 사진 제공": "Portrait photo provided",
  "CEO · ㈜큐브베리": "CEO · CUBEBERRY Inc.",
  "Lee Jin-seo · ㈜큐브베리 대표이사": "Lee Jin-seo · CEO, CUBEBERRY Inc.",
  "큐브베리 대표 / 전 KBS 드라마 PD": "CEO, CUBEBERRY / former KBS drama PD",
  "대표번호 070-8095-2302": "Office +82 70-8095-2302",
  "AI드라마크리에이터협회 이사": "Director, AI Drama Creators Association",
  "〈전설의 고향: 구미호〉 연출": "Directed 〈Legend of the Hometown: Gumiho〉",
  "AI 웹드라마·장편 AI 애니메이션 제작 파이프라인":
    "Production pipeline for AI web dramas and feature AI animation",
  "前 KBS 드라마 PD(1995~2023)": "Former KBS drama PD (1995–2023)",
  "큐브베리 설립 · XCONDA AI 제작 파이프라인 설계":
    "Founded CUBEBERRY · designed the XCONDA AI production pipeline",
  "프로젝트 감독·제작진": "Project directors & crew",
  "조민지 PD — KBS 〈한국전쟁 이동외상센터〉 연출":
    "Minji Cho, PD — directed KBS 〈Korean War Mobile Trauma Center〉",
  "방송·브랜드·기업 프로젝트별 전담 구성": "Dedicated crews for each broadcast, brand and corporate project",
  "기획 → 촬영 → 편집 → 모션그래픽 → 납품":
    "Planning → shooting → editing → motion graphics → delivery",

  // ── 상품 · 요금제 ───────────────────────────────────────────
  "AI 생성만으로 끝내지 않습니다": "AI generation is never the finish line",
  "기획부터 컷 편집, 후보정, 사운드까지 광고 영상의 전체 공정을 설계합니다. 목적과 컷 수에 맞는 구성으로 바로 상담하세요.":
    "We design the whole pipeline for a commercial — planning, cut editing, retouching and sound. Tell us your goal and cut count and we'll shape the package.",
  "숏폼 AI 광고": "Short-form AI ad",
  "브랜드 AI 광고": "Brand AI ad",
  "AI 풀 프로덕션": "AI full production",
  "기획·스크립트·생성·편집·자막": "Planning · script · generation · editing · subtitles",
  "기획 · 스크립트": "Planning · script",
  "AI 생성 · 편집": "AI generation · editing",
  "자막 · 사운드": "Subtitles · sound",
  "9:16 세로 포맷": "9:16 vertical format",
  "스토리보드·캐릭터 관리·AI 나레이션·사운드":
    "Storyboard · character consistency · AI narration · sound",
  "스토리보드 설계": "Storyboard design",
  "캐릭터 일관성 관리": "Character consistency",
  "AI 나레이션 · 사운드": "AI narration · sound",
  "9:16 + 16:9 납품": "9:16 + 16:9 delivery",
  "컨셉 2안·사운드 디자인·9:16 + 16:9": "Two concept options · sound design · 9:16 + 16:9",
  "컨셉 2안 제안": "Two concept options",
  "사운드 디자인": "Sound design",
  "후보정 · 색보정": "Retouching · colour grading",
  "전담 PM 운영": "Dedicated PM",
  "이 구성으로 상담하기": "Ask about this package",
  "* 표기 금액은 부가세(VAT) 별도이며, 참고용 기본 구성입니다. 영상 길이·컷 수·캐릭터 수·연출 난이도에 따라 최종 견적이 달라질 수 있습니다.":
    "* Listed prices are reference starting points for the base package. Final quotes vary with length, cut count, number of characters and directorial complexity.",

  // ── 프로세스 · B2B ──────────────────────────────────────────
  "목표와 일정, 예산을 먼저\n정리하는 제작 구조":
    "A production structure that starts\nwith goals, schedule and budget",
  "피드백이 빠르게 반영될 수 있는 구조로 진행합니다.":
    "We work in a structure built for fast feedback loops.",
  "분석 · 기획": "Analysis · planning",
  "목표·니즈·예산·일정을 분석하고 기획안·스토리보드·스크립트를 작성합니다.":
    "We analyse goals, needs, budget and schedule, then write the proposal, storyboard and script.",
  "제작 · 촬영": "Production · shooting",
  "촬영 장비·인력 세팅과 현장 촬영·연출, 필요한 장면은 AI로 제작합니다.":
    "We set up equipment and crew, shoot and direct on location, and create the scenes that need AI.",
  "편집 · 후반": "Editing · post",
  "1차 편집·피드백 반영, 모션그래픽·CG·색보정·사운드 작업을 진행합니다.":
    "A first cut and feedback rounds, then motion graphics, CG, colour grading and sound.",
  "납품 · 최적화": "Delivery · optimisation",
  "최종 파일을 납품하고 플랫폼별 최적 포맷을 함께 제공합니다.":
    "We deliver the final files together with the best format for each platform.",
  "캠페인부터 IP 개발까지,\n규모에 맞는 전담 팀을 구성합니다":
    "From campaigns to IP development —\na dedicated team sized to the project",
  "캠페인, 월간 콘텐츠 운영, 기업 제휴, IP·웹드라마 개발까지 프로젝트 규모에 맞춰 별도 제작팀을 구성합니다.":
    "For campaigns, monthly content, corporate partnerships and IP or web drama development, we build a dedicated team around the scale of the project.",
  "월간 콘텐츠 운영": "Monthly content operations",
  "4~8편": "4–8 pieces",
  "브랜드 IP·웹드라마 개발": "Brand IP & web drama development",
  "시리즈 기획·제작": "Series planning · production",
  "기업 홍보·전시·세일즈 콘텐츠": "Corporate promo, exhibition and sales content",
  "맞춤 제작": "Bespoke production",
  "NDA·세금계산서·전담 PM": "NDA · tax invoice · dedicated PM",
  "안전한 계약": "Contract-ready",

  // ── FAQ ─────────────────────────────────────────────────────
  "자주 묻는 내용을 먼저 확인해보세요": "Start with the questions we hear most",
  "영상의 목적, 업로드 채널, 참고 레퍼런스, 희망 납기일을 알려주세요. 자료가 모두 준비되지 않아도 괜찮습니다.":
    "Tell us the goal, the channel, a reference or two and your deadline. It's fine if nothing is ready yet.",
  "문의 남기기 →": "Send an inquiry →",
  "큐브베리는 어떤 기업인가요?": "What kind of company is CUBEBERRY?",
  "방송 전문가들이 이끄는 AI 콘텐츠 기업입니다. KBS 출신 PD와 현업 감독이 기획·서사를 맡고, 자체 개발한 XCONDA AI 플랫폼으로 지상파에 방영되는 작품을 만듭니다.":
    "We are an AI content company led by broadcast professionals. KBS-trained producers and working directors lead planning and story, and we use our own XCONDA AI platform to make work that airs on terrestrial television.",
  "XCONDA는 어떤 플랫폼인가요?": "What is XCONDA?",
  "컷이 바뀌어도 공간과 인물이 유지되는 롱폼 AI 영상 플랫폼입니다. TURN·FLEXBOARD·BLOCKING BOARD로 공간·캐릭터·동선을 제작 단계에서 관리합니다.":
    "It's a long-form AI video platform where spaces and characters stay consistent from cut to cut. TURN, FLEXBOARD and BLOCKING BOARD manage space, characters and blocking during production.",
  "어떤 자료를 준비하면 상담이 빨라지나요?": "What should I prepare to speed up a consultation?",
  "영상 목적과 업로드 채널, 참고 영상 1~2개, 로고·제품 사진·컬러 가이드, 원하는 비율과 희망 납기일을 준비해주시면 좋습니다.":
    "The goal and the channel, one or two reference videos, your logo, product photos and colour guide, plus the aspect ratio and deadline you have in mind.",
  "상업적 이용과 NDA가 가능한가요?": "Can we use the result commercially, and do you sign NDAs?",
  "기업회원·세금계산서 발행·NDA 체결이 가능하며, 최종 제작물은 협의된 범위에서 상업적으로 이용할 수 있습니다.":
    "Yes — corporate accounts, tax invoices and NDAs are all available, and the final work can be used commercially within the agreed scope.",
  "실사 촬영 없이도 완성도 있는 영상이 가능한가요?":
    "Can you deliver a polished video without live-action shooting?",
  "가능합니다. 기획·콘티·이미지 및 영상 생성·컷 편집·후보정·사운드까지 전체 공정으로 진행하며, 실제 제품은 필요에 따라 별도 합성합니다.":
    "Yes. We run the full pipeline — planning, storyboards, image and video generation, cut editing, retouching and sound — and composite real products in when needed.",
  "AI 영상에서 인물과 공간이 계속 바뀌지 않나요?":
    "Won't characters and spaces keep changing in AI video?",
  "큐브베리는 XCONDA의 Turn, FlexBoard, Blocking Board를 활용해 공간·캐릭터·동선을 제작 단계에서 관리합니다.":
    "CUBEBERRY uses XCONDA's TURN, FLEXBOARD and BLOCKING BOARD to manage space, characters and blocking during production.",

  "K-AI Startup Pitch Awards 2026 장려상 수상": "Encouragement Award, K-AI Startup Pitch Awards 2026",

  // ── 문의 ────────────────────────────────────────────────────
  "문의 내용에 맞는 창구로 바로 연결됩니다. 회사소개서가 필요하시면 이 폼이나 메일로 요청만 남겨주세요.":
    "We'll put you through to the right desk. If you need our company deck, just ask through this form or by email.",
  "본사 · 광주": "HQ · Gwangju",
  "전남광주통합특별시 동구 금남로 193-12, 301호(금남로4가, 광주AI창업캠프2호) 61472":
    "301, 193-12 Geumnam-ro, Dong-gu, Gwangju, Korea 61472 (Gwangju AI Startup Camp 2)",
  "상담 신청": "Request a consultation",
  "문의 유형 *": "Inquiry type *",
  "제작 상담": "Production",
  "교육 · 강의": "Education & lectures",
  "공공 · 조달": "Public sector & procurement",
  "제휴 · 파트너": "Partnerships",
  "투자 · IR": "Investment & IR",
  "언론 · 취재": "Press & media",
  "개인정보 수집 · 이용에 동의합니다. (필수)": "I agree to the collection and use of my personal information. (Required)",
  "수집 항목: 회사/이름, 이메일, 연락처, 문의 내용 · 이용 목적: 문의 확인과 회신":
    "Collected: company/name, email, phone and message · Purpose: reviewing and replying to your inquiry",
  "개인정보 수집 · 이용 동의가 필요합니다.": "Please agree to the collection and use of your personal information.",
  "프로젝트 정보를 간단히 남겨주시면 맞춤 제안을 드립니다.":
    "Leave a few details about the project and we'll come back with a tailored proposal.",
  "회사 / 이름 *": "Company / name *",
  "큐브베리 / 홍길동": "CUBEBERRY / Jane Doe",
  "이메일 *": "Email *",
  "연락처": "Phone",
  "문의 내용 *": "Message *",
  "영상 목적, 업로드 채널, 참고 레퍼런스, 희망 납기일을 자유롭게 적어주세요.":
    "The goal, the channel, references and your deadline — in your own words.",
  "NDA 체결 · 세금계산서 발행 가능": "NDA and tax invoices available",
  "문의 보내기": "Send inquiry",
  "보내는 중…": "Sending…",
  "문의가 접수되었습니다": "Your inquiry has been received",
  "접수 번호 {code}": "Reference {code}",
  "담당자가 확인 후 영업일 기준 1일 내 회신드립니다. 급한 상담은 {phone}로 연락주세요.":
    "We'll reply within one business day. For anything urgent, call {phone}.",
  "추가 문의 작성": "Send another inquiry",
  "문의 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.":
    "Sending failed. Please try again in a moment.",
  "문의 전송에 실패했습니다. {email} 로 메일 주셔도 됩니다.":
    "Sending failed. You can also email us at {email}.",

  // ── 푸터 ────────────────────────────────────────────────────
  "{legal} · 대표 {ceo}": "{legal} · CEO {ceo}",
  "사업자등록번호 {bizNo}": "Business registration no. {bizNo}",
  "© {year} {brand} · {brandKo} — Imagine Speaks, AI Completes.":
    "© {year} {brand} · {brandKo} — Imagine Speaks, AI Completes.",
  "XCONDA 허브 ↗": "XCONDA Hub ↗",
  "개요 · 리더십 · 연혁": "Overview · leadership · milestones",
  "기술·특허 · 뉴스": "Technology & patents · news",
  "포트폴리오 · 제작 프로세스": "Portfolio · production process",
  "오리지널 IP · 팀 · 제작 대행": "Original IP · team · production services",
  "TURN · 블로킹보드 · FLEXBOARD": "TURN · Blocking Board · FLEXBOARD",
  "XCONDA 허브 · 가이드": "XCONDA Hub · guides",
  // ── 통합 시안 v3 (2027-01-01) — 메뉴·사업·소식·법적 고지 ──────
  "큐브베리, K-AI Startup Pitch Awards 장려상 수상": "CUBEBERRY wins Commendation at K-AI Startup Pitch Awards",
  "K-AI Startup Pitch Awards 결선에서 AI 콘텐츠 기업으로서 장려상을 받았습니다.": "CUBEBERRY received the Commendation award at the K-AI Startup Pitch Awards finals as an AI content company.",
  "한국드라마제작사협회 AI 실무 교육 1기 수료 — 현업 PD 33명": "Korea Drama Producers Assoc. AI training, cohort 1 completed — 33 PDs",
  "현업 제작자 33명과 함께 ‘촬영 전 화면 기준 설계’ 4단계 제작 순서를 XCONDA로 실습했습니다.": "Together with 33 working producers, we practised the four-step “design the frame before shooting” workflow on XCONDA.",
  "2026 전국민 AI 페스티벌 — DDP XCONDA 체험 부스 운영": "2026 National AI Festival — XCONDA booth at DDP",
  "12월 11~13일 DDP에서 열린 2026 전국민 AI 페스티벌에서 XCONDA AI 웹드라마 제작 체험 부스를 운영했습니다.": "We ran an XCONDA AI web drama booth at the 2026 National AI Festival at DDP, 11–13 December.",
  "KOCCA AI 웹드라마 4편 국내 쇼케이스": "KOCCA AI web drama showcase — four titles",
  "KOCCA 뉴미디어 신기술 콘텐츠랩 지원작 4편을 11월 27일 국내 쇼케이스에서 공개했습니다. 상영과 패널토크가 함께 진행됐습니다.": "The four KOCCA New Media & Technology Content Lab titles were unveiled at the domestic showcase on 27 November, with a screening and panel talk.",
  "플렉스보드 3.0 업데이트 — 먼저 연출하고, 그다음 생성하세요": "FlexBoard 3.0 update — direct first, then generate",
  "Seedance 2.6 4K + PixVerse V7, 엑스콘다에서 바로 만나보세요": "Seedance 2.6 4K + PixVerse V7 now available on XCONDA",
  "웰컴 크레딧 500 지급 재개 안내 (신규 회원 · Verify 인증 후 자동 지급)": "Welcome credits of 500 resumed (new members, auto-granted after Verify)",
  "Xconda 워크스페이스 베타 오픈: 팀 프로젝트·멤버·크레딧을 한곳에서": "XCONDA Workspace beta — team projects, members and credits in one place",
  "XCONDA 플렉스보드 3.0 업데이트": "XCONDA FlexBoard 3.0 update",
  "플렉스보드가 3.0으로 업데이트되었습니다. 대본 한 장면을 컷별 스토리보드로 만드는 흐름을 다섯 단계로 정리하고, 무료 글 콘티 선검수와 @image 인물·배경 일관성을 더했습니다.": "FlexBoard 3.0 turns one scene of script into a cut-by-cut storyboard in five steps, adding free text-board pre-review and @image character and background consistency.",
  "제품": "Product",
  "12월 11~13일 DDP에서 열린 2026 전국민 AI 페스티벌에 XCONDA 체험 부스를 운영했습니다.": "We ran an XCONDA booth at the 2026 National AI Festival at DDP, 11–13 December.",
  "행사": "Event",
  "KOCCA 뉴미디어 신기술 콘텐츠랩 지원작인 AI 웹드라마 4편을 국내 쇼케이스에서 공개했습니다. 140여 명이 참석했습니다.": "The four AI web dramas supported by KOCCA’s New Media & Technology Content Lab were unveiled at the domestic showcase to around 140 attendees.",
  "큐브베리, AI 영상 제작 플랫폼 XCONDA 글로벌 베타 런칭": "CUBEBERRY launches XCONDA global beta",
  "AI 영상 제작 SaaS 플랫폼 XCONDA의 글로벌 베타 서비스를 시작했습니다. 9컷 오토 스토리보드를 비롯한 자체 AI 툴과 외부 영상 모델을 하나의 흐름으로 통합 제공합니다.": "CUBEBERRY launched the global beta of XCONDA, an all-in-one AI video SaaS that integrates its own tools — including 9-cut auto storyboarding — with external video models.",
  "플렉스보드 3.0 완벽 정리: 기존 대비 변경점·장점·5단계 사용법": "FlexBoard 3.0 in full: what changed, why it helps, and the 5-step guide",
  "제작 가이드": "Production guide",
  "매 컷마다 세트장을 새로 짓지 않는 법: TURN × Blocking Board 에셋 재사용 전략": "Stop rebuilding the set every cut: the TURN × Blocking Board asset reuse strategy",
  "워크플로우": "Workflow",
  "특허와 논두렁 아이 신발, 무슨 관계일까요? 컷 연결을 지키는 온톨로지 특허 이야기": "What do a patent and a child’s shoe in a rice paddy have in common? The ontology patent that keeps cuts consistent",
  "특허·기술": "Patent & tech",
  "AI 영상의 ‘9컷의 저주’ — 1컷당 20분 보정, 괜찮으신가요?": "The “9-cut curse” of AI video — 20 minutes of fixing per cut. Is that okay?",
  "산업 분석": "Industry",
  "시행일 2027년 1월 1일": "Effective 1 January 2027",
  "개인정보처리방침": "Privacy Policy",
  "1. 수집하는 개인정보 항목": "1. Information we collect",
  "주식회사 큐브베리(이하 ‘회사’)는 문의 접수를 위해 아래의 개인정보를 수집합니다.": "CUBEBERRY Inc. (\"CUBEBERRY\") collects the following personal information to respond to inquiries.",
  "· 문의 폼: 회사 또는 이름, 회신 이메일 주소, 연락처(선택 입력), 문의 내용, 참고 작품(선택 입력)": "· Inquiry form: company or name, reply email address, phone (optional), message, reference project (optional)",
  "2. 개인정보의 수집·이용 목적": "2. How we use it",
  "문의 내용 확인 및 회신, 제작·교육·협력 상담, 서비스 품질 개선을 위해 이용합니다.": "To review and reply to inquiries, discuss production, training and partnership requests, and improve our service.",
  "3. 보유 및 이용 기간": "3. Retention",
  "문의 정보는 처리 완료 후 1년까지 보관한 뒤 파기합니다.": "Inquiry details are kept for one year after the matter is closed, then deleted.",
  "4. 제3자 제공 및 처리 위탁": "4. Sharing and processing",
  "회사는 이용자의 개인정보를 원칙적으로 제3자에게 제공하지 않습니다. 다만 법령에 따라 요구되는 경우에는 그에 따릅니다. 서비스 운영을 위해 외부 클라우드·메일 서비스를 이용할 수 있으며, 위탁이 필요한 경우 관련 내용을 본 방침에 반영합니다.": "We do not share personal information with third parties, except where required by law. We may use external cloud and email services to operate the site; any such processing will be reflected in this policy.",
  "5. 정보주체의 권리": "5. Your rights",
  "이용자는 언제든지 자신의 개인정보에 대한 열람·정정·삭제·처리 정지를 요청할 수 있습니다. 요청은 ceo@cubeberry.ai로 보내 주시면 지체 없이 처리합니다.": "You may request access to, correction of, or deletion of your personal information at any time by emailing ceo@cubeberry.ai.",
  "6. 파기 절차 및 방법": "6. Deletion",
  "보유 기간이 끝나거나 처리 목적이 달성되면 해당 정보를 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제합니다.": "When the retention period ends or the purpose is fulfilled, we delete the information without delay, using methods that cannot be recovered.",
  "7. 쿠키 및 자동 수집 정보": "7. Cookies",
  "현재 본 웹사이트는 개인 맞춤 광고를 위한 쿠키를 사용하지 않습니다. 방문 통계 분석 도구를 도입하는 경우 그 내용을 본 방침을 통해 안내합니다.": "This website does not use cookies for personalised advertising. If we introduce analytics tools, we will describe them in this policy.",
  "8. 개인정보 보호책임자": "8. Privacy contact",
  "이진서 대표 (주식회사 큐브베리) · ceo@cubeberry.ai · 070-8095-2302": "Jinseo Lee, CEO, CUBEBERRY Inc. · ceo@cubeberry.ai · +82 70 8095 2302",
  "9. 방침의 변경": "9. Changes to this policy",
  "본 방침이 변경되는 경우 시행 전에 웹사이트 공지사항을 통해 알립니다.": "We will announce any changes on this website before they take effect.",
  "이용약관": "Terms of Service",
  "제1조 (목적)": "1. Purpose",
  "본 약관은 주식회사 큐브베리(이하 ‘회사’)가 운영하는 cuberry.kr 웹사이트(이하 ‘사이트’)의 이용 조건과 절차를 정합니다.": "These terms set out the conditions for using cuberry.kr (the \"Site\"), operated by CUBEBERRY Inc. (\"CUBEBERRY\").",
  "제2조 (정의)": "2. Definitions",
  "‘사이트’란 회사가 운영하는 cuberry.kr 웹사이트를 말하며, ‘콘텐츠’란 사이트에 게시된 텍스트·이미지·스틸·영상·디자인 일체를 말합니다.": "\"Site\" means the cuberry.kr website operated by CUBEBERRY. \"Content\" means all text, images, stills, video and design published on the Site.",
  "제3조 (약관의 효력과 변경)": "3. Effectiveness and changes",
  "본 약관은 사이트에 게시함으로써 효력이 발생합니다. 회사는 필요한 경우 약관을 변경할 수 있으며, 변경되는 경우 시행 전에 사이트를 통해 공지합니다.": "These terms take effect when posted on the Site. CUBEBERRY may revise them and will announce any change on the Site before it takes effect.",
  "제4조 (콘텐츠의 이용)": "4. Use of content",
  "사이트의 콘텐츠는 회사 또는 정당한 권리자의 소유이며, 회사의 사전 서면 동의 없이 복제·배포·수정하거나 상업적으로 이용할 수 없습니다. 스틸과 영상의 사용은 ceo@cubeberry.ai로 문의해 주세요.": "All content belongs to CUBEBERRY or the rights holders. It may not be copied, redistributed, modified or used commercially without prior written permission. For use of stills or video, contact ceo@cubeberry.ai.",
  "제5조 (문의와 계약)": "5. Inquiries and contracts",
  "사이트의 문의 폼은 상담 접수를 위한 창구로, 문의만으로 제작 계약이 성립하지는 않습니다. 개별 제작·교육·협력 계약은 별도의 견적서와 계약서로 성립합니다.": "The inquiry form is a channel for consultation; sending an inquiry does not create a production contract. Individual production, training and partnership contracts are made through a separate quotation and agreement.",
  "제6조 (외부 서비스)": "6. External services",
  "사이트에서 연결하는 XCONDA(xconda.ai), XCONDA 허브(hub.xconda.ai) 등 외부 서비스의 계정·이용 요금·결제·환불은 해당 서비스의 약관과 정책에 따릅니다.": "Accounts, pricing, payment and refunds for external services linked from the Site — XCONDA (xconda.ai) and XCONDA Hub (hub.xconda.ai) — are governed by those services' own terms and policies.",
  "제7조 (책임의 범위)": "7. Limitation of liability",
  "회사는 천재지변, 회선 장애 등 불가항력으로 발생한 손해에 책임지지 않습니다. 사이트에 게시된 정보는 참고용이며, 구체적인 제작 조건은 계약서에 따릅니다.": "CUBEBERRY is not liable for damage caused by force majeure or network failure. Information on the Site is for reference; specific production terms are set out in the contract.",
  "제8조 (준거법 및 분쟁 해결)": "8. Governing law",
  "본 약관은 대한민국 법률에 따라 해석되며, 분쟁이 발생한 경우 민사소송법에 따른 관할 법원에서 해결합니다.": "These terms are governed by the laws of the Republic of Korea, and disputes are resolved by the competent court under Korean civil procedure.",
  "제9조 (문의)": "9. Contact",
  "약관에 관한 문의는 ceo@cubeberry.ai로 보내 주세요.": "For questions about these terms, email ceo@cubeberry.ai.",
  "회사": "Company",
  "작품": "Work",
  "사업": "Services",
  "제작 기술": "Technology",
  "소식": "News",
  "방송 제작진이 만드는 AI 드라마와 브랜드 영상": "AI dramas and brand films by broadcast professionals",
  "큐브베리는 대본과 콘티부터 AI 장면 제작, 편집과 납품까지 한 팀이 맡습니다.": "One team handles everything from script and storyboard to AI scene production, editing and delivery.",
  "대표작 보기": "View our work",
  "제작 문의": "Discuss a project",
  "교육·공공 협력 알아보기": "Training and public partnerships",
  "엑스콘다 사이트 열기": "Visit XCONDA",
  "허브 가이드 보기": "Guides on the Hub",
  "가이드는 hub.xconda.ai에서 확인하세요": "Guides are on hub.xconda.ai",
  "같은 방에서 대화하는 두 사람을 번갈아 보여 줄 때, 창문의 위치와 서로를 보는 방향은 이어져야 합니다. 큐브베리는 이런 장면을 설계하기 위해 영상 제작 도구 엑스콘다를 개발합니다.": "When two people talk in the same room, the window position and eyelines must stay consistent across cuts. CUBEBERRY builds XCONDA, the video production tool designed for exactly these scenes.",
  "대본을 컷별 콘티로 정리": "Turn a script into cut-by-cut storyboards",
  "다른 각도에서 볼 배경 준비": "Prepare backgrounds for other angles",
  "인물 동선과 카메라 위치 설계": "Design character movement and camera positions",
  "KBS 방영 3 · AI 웹드라마 4": "3 KBS broadcasts · 4 AI web dramas",
  "장려상": "Commendation",
  "큐브베리와 함께하는 일": "How we can work together",
  "영상 제작": "Production",
  "드라마 한 편부터 다큐멘터리의 한 장면, 제품을 알리는 브랜드 필름까지 필요한 범위를 정해 제작합니다.": "From a full drama to a single documentary scene or a brand film, we scope and produce what you need.",
  "비치오네 주얼리 · 지메틱 AI 브랜드 필름": "Bicione jewellery · Siematic AI brand films",
  "제작 일정 문의": "Discuss a production schedule",
  "교육·특강": "Training & workshops",
  "제작진과 함께 대본을 컷으로 나누고, 인물과 배경이 이어지는 장면을 만들어 보는 실습 과정을 설계합니다.": "Hands-on courses where you break a script into cuts with our team and build scenes that keep characters and backgrounds consistent.",
  "한국드라마제작사협회 · 현업 PD 33명 AI 제작 실습": "Korea Drama Producers Association · AI workshops for 33 producers",
  "교육 과정 문의": "Plan a workshop",
  "공공·조달 협력": "Public partnerships",
  "기관의 사업 목적과 일정에 맞춰 콘텐츠 제작, 참여자 실습, 완성작 상영까지 프로그램을 함께 구성합니다.": "Programmes shaped to your institution's goals and schedule — content production, participant practice and final screenings.",
  "한국콘텐츠진흥원 · 뉴미디어 신기술 콘텐츠랩 운영": "KOCCA · New Media & Technology Content Lab operator",
  "기관 협력 문의": "Discuss a programme",
  "큐브베리 소식": "CUBEBERRY news",
  "소식 분류": "News categories",
  "공지": "Notices",
  "언론·홍보": "Press",
  "인사이트": "Insights",
  "미디어 키트": "Media kit",
  "공지 · XCONDA": "Notice · XCONDA",
  "CI·로고, 대표 프로필, 공식 스틸은 취재·인터뷰 문의 시 보내드립니다. ceo@cubeberry.ai로 연락 주세요.": "Our CI, CEO profile and official stills are sent on request. For press and interviews, contact ceo@cubeberry.ai.",
  "CI · 로고 패키지": "CI · logo package",
  "대표 프로필 · 약력": "CEO profile · biography",
  "공식 스틸 · 행사 이미지": "Official stills · event photos",
  "요청 시 제공": "On request",
  "미디어 키트 요청": "Request media kit",
  "취재·인터뷰 문의": "Press & interview",
  "[CUBEBERRY] 미디어 키트 요청": "[CUBEBERRY] Media kit request",
  "XCONDA 공지 — 본문은 허브 정본에서 관리합니다": "XCONDA notices — canonical posts on the Hub",
  "인사이트는 XCONDA 허브에 정본으로 쌓입니다": "Insights are published as canonical posts on the XCONDA Hub",
  "허브 인사이트 전체 보기": "All insights on the Hub",
  "오리지널 IP · 팀": "Original IP · team",
  "영상 제작 · 교육·특강": "Production · training & workshops",
  "공공·조달 협력 · 제작 상품": "Public partnerships · production packages",
  "Flex Board · TURN · Blocking Board": "Flex Board · TURN · Blocking Board",
  "공지 · 언론·홍보 · 인사이트": "Notices · press · insights",
};

/**
 * 번역하지 않고 한국어 그대로 두는 문구.
 * (국문 브랜드 표기처럼 영어 화면에서도 그대로 써야 하는 것만 여기에 둡니다)
 */
export const koOnly: { text: string; reason: string }[] = [
  { text: "큐브베리", reason: "국문 브랜드 표기 — 영어 화면에서도 푸터·라벨에 그대로 유지" },
  {
    text: "랜딩 무료 상담",
    reason: "어드민 상담 목록의 분류 키(데이터 값) — 화면 문구가 아니라 번역하지 않음",
  },
];

/**
 * 사전에 없는 새 문구도 자동으로 옮겨 주는 규칙.
 * 운영 CMS에서 금액·길이를 새로 입력해도 숫자와 단위가 영어로 바뀝니다.
 */
export const rules: { pattern: RegExp; replace: (match: RegExpMatchArray) => string }[] = [
  // 포트폴리오 카드·버전 배지 — 5편 시리즈 / 3개 버전 / 1화 / 합본 1~5화 / 3편 Future
  { pattern: /^(\d+)편 시리즈$/, replace: (match) => `${match[1]}-episode series` },
  { pattern: /^(\d+)개 버전$/, replace: (match) => `${match[1]} versions` },
  { pattern: /^(\d+)화$/, replace: (match) => `Ep. ${match[1]}` },
  { pattern: /^합본 (\d+)~(\d+)화$/, replace: (match) => `Ep. ${match[1]}–${match[2]} compilation` },
  { pattern: /^(\d+)편 (.+)$/, replace: (match) => `Ep. ${match[1]} ${match[2]}` },
  // 29만원~ / 149만원
  {
    pattern: /^(\d+(?:\.\d+)?)만원(\s*~)?$/,
    replace: (match) => {
      const won = Math.round(Number(match[1]) * 10000).toLocaleString("en-US");
      return match[2] ? `from ₩${won}` : `₩${won}`;
    },
  },
  // 15초 · 최대 5컷 / 20초 · 6컷 / 120초
  {
    pattern: /^(\d+)초(?: · (최대 )?(\d+)컷)?$/,
    replace: (match) => {
      const [, seconds, upTo, cuts] = match;
      if (!cuts) return `${seconds}s`;
      return `${seconds}s · ${upTo ? "up to " : ""}${cuts} cuts`;
    },
  },
  // 30~45초 · 최대 12컷 / 60초 · 7씬 기준
  {
    pattern: /^(\d+)\s*[~-]\s*(\d+)초(?: · (최대 )?(\d+)컷)?$/,
    replace: (match) => {
      const [, from, to, upTo, cuts] = match;
      if (!cuts) return `${from}–${to}s`;
      return `${from}–${to}s · ${upTo ? "up to " : ""}${cuts} cuts`;
    },
  },
  {
    pattern: /^(\d+)초 · (\d+)씬 기준$/,
    replace: (match) => `${match[1]}s · ${match[2]} scenes`,
  },
  // 30분
  { pattern: /^(\d+)분$/, replace: (match) => `${match[1]} min` },
  // 3건 / 5편 / 2곳 / 4명
  {
    pattern: /^(\d+)\s*(건|편|곳|명|개)$/,
    replace: (match) => {
      const units: Record<string, string> = {
        건: " entries",
        편: " titles",
        곳: " locations",
        명: " people",
        개: " items",
      };
      return `${match[1]}${units[match[2]] ?? ""}`;
    },
  },
  // 제10-3002930호 / 제10-1754524호
  { pattern: /^제\s*([\d-]+)\s*호$/, replace: (match) => `No. ${match[1]}` },
  // 10-2026-0028285 (출원번호)
  {
    pattern: /^(\d{2}-\d{4}-\d{7})$/,
    replace: (match) => `Application no. ${match[1]}`,
  },
];

/** 언어별 문서 제목·설명 (브라우저 탭 · 검색 결과 · SNS 공유) */
export const meta = {
  ko: {
    title: "CUBEBERRY · 큐브베리 | 방송 제작진이 만드는 AI 드라마와 브랜드 영상",
    description:
      "방송 제작진이 만드는 AI 드라마와 브랜드 영상. 큐브베리(CUBEBERRY)는 대본과 콘티부터 AI 장면 제작, 편집과 납품까지 한 팀이 맡는 광주 기반 영상 제작사입니다. 등록 특허 4건+가출원 1건, KBS 방영 3편, KOCCA AI 웹드라마 4편, K-AI Startup Pitch Awards 장려상. AI 영상 제작 도구 XCONDA 개발사.",
  },
  en: {
    title: "CUBEBERRY | AI dramas and brand films by broadcast professionals",
    description:
      "AI dramas and brand films by broadcast professionals. CUBEBERRY is a Gwangju-based production studio where one team handles everything from script and storyboard to AI scene production, editing and delivery — 4 registered patents plus 1 provisional, 3 KBS broadcasts, 4 KOCCA AI web dramas, and a K-AI Startup Pitch Awards commendation. Developer of XCONDA.",
  },
};
