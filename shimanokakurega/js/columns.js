// コラム。1日3本（古宇利島・今帰仁・沖縄）の順に並べています。coldata.py から自動で作られます。
const COL_START = "2026-12-28";
const COL_CAT = {"k": {"ja": "古宇利島", "en": "Kouri Island", "tc": "古宇利島", "sc": "古宇利岛", "ko": "고우리섬"}, "n": {"ja": "今帰仁", "en": "Nakijin", "tc": "今歸仁", "sc": "今归仁", "ko": "나키진"}, "o": {"ja": "沖縄", "en": "Okinawa", "tc": "沖繩", "sc": "冲绳", "ko": "오키나와"}};
const COLUMNS = [
 {
  "id": "koi-no-shima",
  "cat": "k",
  "ja": [
   "恋の島、​古宇利島",
   "古宇利島には、​男女ふたりから​人が​増えていったという​言い伝えが​あります。​沖縄版の​「アダムとイブ」⁠とも​呼ばれ、​「恋の島」⁠の​名で​親しまれています。"
  ],
  "en": [
   "Kouri, the island of love",
   "Legend says people here descend from one man and one woman. It is often called Okinawa’s Adam and Eve story, and Kouri is known as the island of love."
  ],
  "tc": [
   "戀之島，古宇利島",
   "古宇利島流傳著人類由一對男女繁衍而來的傳說，被稱為沖繩版的「亞當與夏娃」，這裡也因此被暱稱為「戀之島」。"
  ],
  "sc": [
   "恋之岛，古宇利岛",
   "古宇利岛流传着人类由一对男女繁衍而来的传说，被称为冲绳版的“亚当与夏娃”，这里也因此被昵称为“恋之岛”。"
  ],
  "ko": [
   "사랑의 섬, 고우리섬",
   "고우리섬에는 한 쌍의 남녀에게서 사람이 늘어났다는 전설이 있습니다. 오키나와판 ‘아담과 이브’로 불리며, ‘사랑의 섬’이라는 이름으로 사랑받고 있습니다."
  ]
 },
 {
  "id": "nakijin-yomikata",
  "cat": "n",
  "ja": [
   "「今帰仁」、​読めますか？",
   "「今帰仁」⁠は​「な​きじん」⁠と​読みます。​古宇利島も、​住所は​今帰仁村です。​沖縄には、​漢字だけでは​想像しに​くい​地名が​たくさん​あります。"
  ],
  "en": [
   "Can you read 今帰仁?",
   "It is read “Nakijin”. Kouri Island belongs to Nakijin Village too. Okinawa is full of place names that are hard to guess from the characters alone."
  ],
  "tc": [
   "「今歸仁」怎麼念？",
   "「今帰仁」念作「Nakijin」。古宇利島的地址也屬於今歸仁村。沖繩有許多光看漢字很難猜到讀音的地名。"
  ],
  "sc": [
   "“今归仁”怎么念？",
   "“今帰仁”念作“Nakijin”。古宇利岛的地址也属于今归仁村。冲绳有许多光看汉字很难猜到读音的地名。"
  ],
  "ko": [
   "‘今帰仁’, 어떻게 읽을까요?",
   "‘나키진’이라고 읽습니다. 고우리섬의 주소도 나키진손입니다. 오키나와에는 한자만으로는 짐작하기 어려운 지명이 많습니다."
  ]
 },
 {
  "id": "yushi-dofu",
  "cat": "o",
  "ja": [
   "ゆし豆腐って、​なに？",
   "豆乳に​にがりを​加えて、​ふわふわと​固まり始めた​ところを​すくったのが​「ゆし豆腐」⁠です。​型に​入れて​押し固める​前なので、​やわらかく、​豆の​香りが​ふんわり​残ります。"
  ],
  "en": [
   "What is yushi tofu?",
   "Add bittern to soy milk and it begins to set into soft curds. Scoop them up before they are pressed in a mould, and you have yushi tofu: tender, with a gentle scent of soybeans."
  ],
  "tc": [
   "什麼是Yushi豆腐？",
   "在豆漿中加入鹽滷，剛開始凝結成鬆軟狀時撈起的，就是「Yushi豆腐」。因為還沒放進模具壓實，口感柔嫩，留有淡淡豆香。"
  ],
  "sc": [
   "什么是Yushi豆腐？",
   "在豆浆中加入盐卤，刚开始凝结成松软状时捞起的，就是“Yushi豆腐”。因为还没放进模具压实，口感柔嫩，留有淡淡豆香。"
  ],
  "ko": [
   "유시두부란?",
   "두유에 간수를 넣어 몽글몽글 굳기 시작할 때 떠낸 것이 ‘유시두부’입니다. 틀에 넣어 누르기 전이라 부드럽고 콩 향이 은은하게 남아 있습니다."
  ]
 },
 {
  "id": "kouri-ohashi",
  "cat": "k",
  "ja": [
   "古宇利大橋は、​歩いても​渡れる",
   "古宇利大橋は、​全長1,960メートル。​2005年に​開通し、​無料で​渡れます。​車なら​あっという間ですが、​歩道が​あるので、​歩いて​渡る​ことも​できます。"
  ],
  "en": [
   "You can walk across Kouri Bridge",
   "The bridge is 1,960 metres long, opened in 2005 and is free to cross. It takes moments by car, but there is a footpath too, so you can also stroll over the sea."
  ],
  "tc": [
   "古宇利大橋，也可以走路過去",
   "古宇利大橋全長1,960公尺，2005年通車，免費通行。開車轉眼就到，但橋上設有人行道，也可以慢慢走過去。"
  ],
  "sc": [
   "古宇利大桥，也可以走路过去",
   "古宇利大桥全长1,960米，2005年通车，免费通行。开车转眼就到，但桥上设有人行道，也可以慢慢走过去。"
  ],
  "ko": [
   "고우리대교는 걸어서도 건널 수 있어요",
   "길이 1,960m, 2005년에 개통된 무료 다리입니다. 차로는 금방이지만 보행로가 있어 걸어서 건널 수도 있습니다."
  ]
 },
 {
  "id": "nakijin-sakura",
  "cat": "n",
  "ja": [
   "今帰仁の、​早い春",
   "今帰仁では、​1月から​2月ごろに​桜が​咲きます。​濃いピンクの​花をつける​「寒緋桜⁠（カンヒザクラ）」⁠です。​世界遺産の​今帰仁城跡では、​石垣と​桜を​一緒に​眺められます。"
  ],
  "en": [
   "Early spring in Nakijin",
   "Cherry trees here bloom around January and February. They are kanhizakura, with deep pink flowers. At Nakijin Castle Ruins, a World Heritage site, you can see them against old stone walls."
  ],
  "tc": [
   "今歸仁的早春",
   "今歸仁的櫻花大約在1月到2月綻放，是花色濃豔的「寒緋櫻」。在世界遺產今歸仁城跡，可以同時欣賞石牆與櫻花。"
  ],
  "sc": [
   "今归仁的早春",
   "今归仁的樱花大约在1月到2月绽放，是花色浓艳的“寒绯樱”。在世界遗产今归仁城迹，可以同时欣赏石墙与樱花。"
  ],
  "ko": [
   "나키진의 이른 봄",
   "나키진에서는 1~2월 무렵 벚꽃이 핍니다. 진한 분홍빛의 ‘간히자쿠라’입니다. 세계유산 나키진성터에서는 돌담과 벚꽃을 함께 볼 수 있습니다."
  ]
 },
 {
  "id": "okinawa-soba",
  "cat": "o",
  "ja": [
   "沖縄そばは​「そば」​じゃない？",
   "沖縄そばの​麺は、​そば粉ではなく​小麦粉で​作ります。​もちっとした​麺に、​豚骨や​カツオの​だしが​定番です。​10月17日は​「沖縄そばの日」⁠と​されています。"
  ],
  "en": [
   "Okinawa soba has no buckwheat?",
   "Unlike mainland soba, Okinawa soba noodles are made with wheat flour. The chewy noodles usually come in pork or bonito broth. 17 October is celebrated as Okinawa Soba Day."
  ],
  "tc": [
   "沖繩麵不是蕎麥麵？",
   "沖繩麵（沖縄そば）的麵條不用蕎麥粉，而是用小麥粉製作。有嚼勁的麵條，經典搭配是豬骨或柴魚高湯。10月17日是「沖繩麵之日」。"
  ],
  "sc": [
   "冲绳面不是荞麦面？",
   "冲绳面（沖縄そば）的面条不用荞麦粉，而是用小麦粉制作。有嚼劲的面条，经典搭配是猪骨或鲣鱼高汤。10月17日是“冲绳面之日”。"
  ],
  "ko": [
   "오키나와 소바엔 메밀이 없다?",
   "오키나와 소바의 면은 메밀가루가 아니라 밀가루로 만듭니다. 쫄깃한 면에 돼지뼈나 가다랑어 육수가 기본입니다. 10월 17일은 ‘오키나와 소바의 날’입니다."
  ]
 },
 {
  "id": "heart-rock",
  "cat": "k",
  "ja": [
   "ハートロックは、​ふたつで​ひとつ",
   "島の​北側、​ティーヌ浜に​ある​「ハートロック」。​じつは、​ハートの​形を​した​岩が​ひとつ​あるのではありません。​ふたつの​岩が​重なって​見えた​とき、​ハートの​形が​浮かびます。"
  ],
  "en": [
   "Heart Rock is really two rocks",
   "On Tinu Beach in the north of the island, there is no single heart-shaped rock. The heart appears when two rocks overlap from where you stand."
  ],
  "tc": [
   "心形岩，其實是兩塊岩石",
   "位於島嶼北側Tinu海灘的「心形岩」，並不是一塊心形的岩石。當兩塊岩石重疊在一起時，愛心才會浮現。"
  ],
  "sc": [
   "心形岩，其实是两块岩石",
   "位于岛屿北侧Tinu海滩的“心形岩”，并不是一块心形的岩石。当两块岩石重叠在一起时，爱心才会浮现。"
  ],
  "ko": [
   "하트록은 둘이서 하나",
   "섬 북쪽 티누 해변의 ‘하트록’은 하트 모양 바위 하나가 아닙니다. 두 바위가 겹쳐 보일 때 하트가 나타납니다."
  ]
 },
 {
  "id": "nakijin-gusuku",
  "cat": "n",
  "ja": [
   "今帰仁城跡の、​石垣の​ひみつ",
   "世界遺産の​今帰仁城跡には、​約1.5キロメートルもの​石垣が​残ります。​使われているのは、​とても​硬い​「古期石灰岩」。​沖縄の​ほかの​城に​多い、​白い​石灰岩とは​違う​石です。"
  ],
  "en": [
   "The secret of Nakijin Castle’s walls",
   "About 1.5 kilometres of stone wall remain at this World Heritage site. The stone is a very hard, ancient limestone, unlike the white limestone of many other Okinawan castles."
  ],
  "tc": [
   "今歸仁城跡石牆的秘密",
   "世界遺產今歸仁城跡保留著約1.5公里長的石牆。使用的是非常堅硬的古老石灰岩，與沖繩其他城堡常見的白色石灰岩不同。"
  ],
  "sc": [
   "今归仁城迹石墙的秘密",
   "世界遗产今归仁城迹保留着约1.5公里长的石墙。使用的是非常坚硬的古老石灰岩，与冲绳其他城堡常见的白色石灰岩不同。"
  ],
  "ko": [
   "나키진성터 돌담의 비밀",
   "세계유산 나키진성터에는 약 1.5km의 돌담이 남아 있습니다. 매우 단단한 오래된 석회암으로, 오키나와의 다른 성에 많은 하얀 석회암과는 다릅니다."
  ]
 },
 {
  "id": "muchi",
  "cat": "o",
  "ja": [
   "月桃の​香りの​餅、​ムーチー",
   "沖縄では、​旧暦の​12月8日に​「ムーチー​（鬼餅）」⁠を​食べます。​もち粉を​こねて​月桃​（げっとう）⁠の​葉で​包み、​蒸した​お餅です。​家族の​健康と​厄よけを​願います。"
  ],
  "en": [
   "Muchi, rice cakes scented with shell ginger",
   "On the 8th day of the 12th lunar month, Okinawans eat muchi: rice cakes wrapped in shell ginger leaves and steamed, with a wish for the family’s good health."
  ],
  "tc": [
   "月桃葉香的年糕「Muchi」",
   "沖繩人在農曆12月8日吃「Muchi（鬼餅）」。將糯米粉揉成糰，用月桃葉包起來蒸熟，祈求家人健康、驅除厄運。"
  ],
  "sc": [
   "月桃叶香的年糕“Muchi”",
   "冲绳人在农历12月8日吃“Muchi（鬼饼）”。将糯米粉揉成团，用月桃叶包起来蒸熟，祈求家人健康、驱除厄运。"
  ],
  "ko": [
   "월도 잎 향이 나는 떡, 무치",
   "오키나와에서는 음력 12월 8일에 ‘무치’를 먹습니다. 찹쌀가루 반죽을 월도 잎에 싸서 찐 떡으로, 가족의 건강과 액막이를 기원합니다."
  ]
 },
 {
  "id": "tokei-beach",
  "cat": "k",
  "ja": [
   "波が​ほった​丸い穴、​トケイ浜",
   "島の​北に​ある​トケイ浜では、​岩に、​筆で​描いたような​丸い穴が​あいています。​「ポットホール」⁠と​呼ばれ、​長い​年月を​かけて​自然が​作った​ものです。"
  ],
  "en": [
   "Round holes carved by the sea",
   "At Tokei Beach in the north, the rocks are dotted with neat round holes called potholes. Pebbles spinning in the water wore them away over a very long time."
  ],
  "tc": [
   "海浪鑿出的圓洞，Tokei海灘",
   "島嶼北端的Tokei海灘，岩石上有一個個渾圓的洞，稱為「壺穴」，是小石子在水渦中旋轉，經過漫長歲月磨出來的。"
  ],
  "sc": [
   "海浪凿出的圆洞，Tokei海滩",
   "岛屿北端的Tokei海滩，岩石上有一个个浑圆的洞，称为“壶穴”，是小石子在水涡中旋转，经过漫长岁月磨出来的。"
  ],
  "ko": [
   "파도가 판 동그란 구멍, 도케이 해변",
   "섬 북쪽 도케이 해변의 바위에는 동그란 구멍이 뚫려 있습니다. ‘포트홀’이라 하며, 작은 돌이 물살에 돌면서 오랜 세월 깎아 낸 것입니다."
  ]
 },
 {
  "id": "nakijin-suika",
  "cat": "n",
  "ja": [
   "冬に​スイカ？​今帰仁では、​本当です",
   "スイカと​いえば​夏。​でも、​今帰仁村は、​日本で​いちばん​早く​スイカを​出荷する​産地と​して​知られています。​冬の​終わりには、​もう​甘い​実が​並び始めます。"
  ],
  "en": [
   "Watermelon in winter? In Nakijin, yes",
   "Nakijin is known for shipping the earliest watermelons in Japan. Sweet fruit starts to appear before winter is over."
  ],
  "tc": [
   "冬天吃西瓜？在今歸仁是真的",
   "今歸仁村以全日本最早出貨的西瓜產地聞名。冬天還沒結束，香甜的西瓜就開始上市了。"
  ],
  "sc": [
   "冬天吃西瓜？在今归仁是真的",
   "今归仁村以全日本最早出货的西瓜产地闻名。冬天还没结束，香甜的西瓜就开始上市了。"
  ],
  "ko": [
   "겨울에 수박? 나키진에서는 진짜예요",
   "나키진손은 일본에서 가장 일찍 수박을 출하하는 산지로 알려져 있습니다. 겨울이 끝나기도 전에 달콤한 수박이 나오기 시작합니다."
  ]
 },
 {
  "id": "akagawara",
  "cat": "o",
  "ja": [
   "赤瓦の​白いところ",
   "沖縄の​赤瓦屋根は、​瓦の​すき間を​白い​漆喰⁠（しっくい）⁠で​しっかり​固めます。​強い​台風で​瓦が​飛ばないように​する​知恵です。​赤と​白の​しま模様は、​暮らしを​守る​工夫から​生まれました。"
  ],
  "en": [
   "The white lines on red roofs",
   "On Okinawa’s red-tiled roofs, white plaster seals the gaps so that typhoon winds cannot lift the tiles. The red and white stripes began as a way to protect the home."
  ],
  "tc": [
   "紅瓦上的白色線條",
   "沖繩的紅瓦屋頂，會用白色灰泥把瓦片間的縫隙牢牢固定，避免瓦片被強烈颱風吹走。紅白相間的花紋，來自守護生活的智慧。"
  ],
  "sc": [
   "红瓦上的白色线条",
   "冲绳的红瓦屋顶，会用白色灰泥把瓦片间的缝隙牢牢固定，避免瓦片被强台风吹走。红白相间的花纹，来自守护生活的智慧。"
  ],
  "ko": [
   "붉은 기와의 하얀 부분",
   "오키나와의 붉은 기와지붕은 기와 틈을 하얀 회반죽으로 단단히 메웁니다. 강한 태풍에 기와가 날아가지 않게 하는 지혜입니다. 붉고 흰 줄무늬는 삶을 지키려는 궁리에서 태어났습니다."
  ]
 },
 {
  "id": "unjami",
  "cat": "k",
  "ja": [
   "海の​神さまを​送る​日、​ウンジャミ",
   "古宇利島では、​旧暦7月の​お盆の​あとに​「ウンジャミ​（海神祭）」⁠が​行われます。​海の​神さまに​感謝し、​島の​平和を​願う、​昔から​続く​お祭りです。"
  ],
  "en": [
   "Unjami, seeing off the gods of the sea",
   "After the Bon festival in the 7th lunar month, Kouri holds Unjami. Islanders thank the gods of the sea and pray for peace, ending with the gesture of rowing a boat."
  ],
  "tc": [
   "送別海神的日子，Unjami",
   "古宇利島在農曆7月盂蘭盆節之後舉行「Unjami（海神祭）」，感謝海神並祈求島上平安，是自古延續至今的祭典。"
  ],
  "sc": [
   "送别海神的日子，Unjami",
   "古宇利岛在农历7月盂兰盆节之后举行“Unjami（海神祭）”，感谢海神并祈求岛上平安，是自古延续至今的祭典。"
  ],
  "ko": [
   "바다의 신을 보내는 날, 운자미",
   "고우리섬에서는 음력 7월 오본이 지난 뒤 ‘운자미(해신제)’를 지냅니다. 바다의 신에게 감사하고 섬의 평화를 비는 오랜 제사입니다."
  ]
 },
 {
  "id": "imadomari-fukugi",
  "cat": "n",
  "ja": [
   "家を​守る​木、​今泊の​フクギ",
   "今帰仁村の​今泊​（いまどまり）⁠には、​フクギの木に​囲まれた​家々が​残っています。​厚い​葉が​何枚も​重なって、​潮風や​台風、​夏の​日ざしから​家を​守ります。"
  ],
  "en": [
   "Fukugi, the trees that guard the house",
   "In Imadomari, Nakijin, homes are still ringed by fukugi trees. Their thick, layered leaves shield them from sea wind, typhoons and the summer sun."
  ],
  "tc": [
   "守護家園的樹，今泊的福木",
   "今歸仁村的今泊，至今仍保留著被福木環繞的民家。厚實的葉片層層相疊，為住家擋住海風、颱風與夏日豔陽。"
  ],
  "sc": [
   "守护家园的树，今泊的福木",
   "今归仁村的今泊，至今仍保留着被福木环绕的民家。厚实的叶片层层相叠，为住家挡住海风、台风与夏日艳阳。"
  ],
  "ko": [
   "집을 지키는 나무, 이마도마리의 후쿠기",
   "나키진손 이마도마리에는 후쿠기 나무로 둘러싸인 집들이 남아 있습니다. 두꺼운 잎이 겹겹이 바닷바람과 태풍, 여름 햇볕을 막아 줍니다."
  ]
 },
 {
  "id": "shisa",
  "cat": "o",
  "ja": [
   "シーサーの​口、​開いてる？​閉じてる？",
   "シーサーは、​家や​村を​災いから​守る​獅子の​像です。​口を​開けたものと​閉じたもので​一対になることが​多く、​「福を​呼び込み、​逃がさない」⁠ともいわれます。​意味には​諸説あります。"
  ],
  "en": [
   "Shisa: mouth open or closed?",
   "Shisa are lion figures that guard homes and villages from harm. They often come in pairs, one mouth open and one closed. Some say they call in good luck and keep it from leaving, though explanations vary."
  ],
  "tc": [
   "風獅爺的嘴，是開還是閉？",
   "沖繩獅子「Shisa」是守護家宅與村落的獅像。常見一開口一閉口成對擺放，有人說是「招來福氣，不讓它溜走」。含義眾說紛紜。"
  ],
  "sc": [
   "冲绳狮子的嘴，是开还是闭？",
   "冲绳狮子“Shisa”是守护家宅与村落的狮像。常见一开口一闭口成对摆放，有人说是“招来福气，不让它溜走”。含义众说纷纭。"
  ],
  "ko": [
   "시사의 입, 열렸을까 닫혔을까?",
   "시사는 집과 마을을 재앙에서 지켜 주는 사자상입니다. 입을 벌린 것과 다문 것이 한 쌍인 경우가 많고, ‘복을 불러들이고 놓치지 않는다’고도 합니다. 의미에는 여러 설이 있습니다."
  ]
 },
 {
  "id": "tomi-bansho",
  "cat": "k",
  "ja": [
   "船を​見張った​丘、​遠見番所の​跡",
   "古宇利島の​高台には、​琉球王国の​時代に、​海を​行く​船を​見張った​「遠見番所​（とおみばんしょ）」⁠の​跡が​あります。​今は​農村公園の​展望台に​なっています。"
  ],
  "en": [
   "The hill that watched for ships",
   "On high ground on Kouri are the remains of a lookout from the days of the Ryukyu Kingdom. Today it is a quiet viewpoint over the sea."
  ],
  "tc": [
   "守望船隻的山丘，遠見番所遺跡",
   "古宇利島的高地上，留有琉球王國時代監視往來船隻的「遠見番所」遺跡，如今是可以靜靜眺望大海的展望台。"
  ],
  "sc": [
   "守望船只的山丘，远见番所遗迹",
   "古宇利岛的高地上，留有琉球王国时代监视往来船只的“远见番所”遗迹，如今是可以静静眺望大海的展望台。"
  ],
  "ko": [
   "배를 지켜보던 언덕, 망루의 흔적",
   "고우리섬 높은 곳에는 류큐왕국 시대에 오가는 배를 감시하던 망루 터가 있습니다. 지금은 조용히 바다를 바라볼 수 있는 전망대입니다."
  ]
 },
 {
  "id": "kobateishi",
  "cat": "n",
  "ja": [
   "300年、​村を​見てきた​木",
   "今帰仁村今泊の​公民館の​前に、​大きな​コバテイシの​木が​立っています。​推定の​樹齢は​300年以上。​沖縄県の​天然記念物に​指定されています。"
  ],
  "en": [
   "A tree that has watched the village for 300 years",
   "In front of the community hall in Imadomari stands a great tropical almond tree, thought to be over 300 years old and protected as a natural monument of Okinawa."
  ],
  "tc": [
   "守望村莊300年的大樹",
   "今歸仁村今泊的公民館前，矗立著一棵巨大的欖仁樹，推估樹齡超過300年，被指定為沖繩縣天然紀念物。"
  ],
  "sc": [
   "守望村庄300年的大树",
   "今归仁村今泊的公民馆前，矗立着一棵巨大的榄仁树，推估树龄超过300年，被指定为冲绳县天然纪念物。"
  ],
  "ko": [
   "300년 동안 마을을 지켜본 나무",
   "나키진손 이마도마리의 공민관 앞에 큰 고바테이시 나무가 서 있습니다. 추정 수령은 300년 이상으로, 오키나와현 천연기념물입니다."
  ]
 },
 {
  "id": "minsa",
  "cat": "o",
  "ja": [
   "五つと​四つの、​約束",
   "ミンサー織には、​五つの​四角と​四つの​四角が​並ぶ柄が​あります。​「いつ⁠（五）⁠の​世⁠（四）⁠までも​末永く」⁠という願いが​込められているといわれる、​八重山地方の​織物です。"
  ],
  "en": [
   "A promise in fives and fours",
   "Minsa weaving, from the Yaeyama Islands, repeats groups of five and four squares. Read together in Japanese, the numbers are said to mean “for ever and ever”."
  ],
  "tc": [
   "五與四的約定",
   "Minsa織是八重山地區的織品，圖案由五個方格與四個方格交替排列。日文諧音據說寄託了「直到永遠」的心願。"
  ],
  "sc": [
   "五与四的约定",
   "Minsa织是八重山地区的织品，图案由五个方格与四个方格交替排列。日文谐音据说寄托了“直到永远”的心愿。"
  ],
  "ko": [
   "다섯과 넷의 약속",
   "민사 직물은 야에야마 지방의 직물로, 네모 다섯 개와 네 개가 번갈아 놓인 무늬가 있습니다. 일본어 발음에 빗대어 ‘언제까지나 영원히’라는 소망을 담았다고 합니다."
  ]
 },
 {
  "id": "kouri-isshu",
  "cat": "k",
  "ja": [
   "古宇利島を、​ぐるっと​一周",
   "古宇利島は、​周囲約8キロメートルの​丸い島です。​車なら​10分ほどで​一周できます。​でも、​急いで​回るのは​もったいない。​寄り道を​しながら、​半日かけるのが​おすすめです。"
  ],
  "en": [
   "Once around Kouri Island",
   "Kouri is a round island about 8 kilometres around. You could drive it in 10 minutes, but it is better to take half a day and stop along the way."
  ],
  "tc": [
   "環繞古宇利島一圈",
   "古宇利島是一座周長約8公里的圓形小島，開車約10分鐘就能繞完一圈。不過別急，邊走邊停、花上半天最好。"
  ],
  "sc": [
   "环绕古宇利岛一圈",
   "古宇利岛是一座周长约8公里的圆形小岛，开车约10分钟就能绕完一圈。不过别急，边走边停、花上半天最好。"
  ],
  "ko": [
   "고우리섬을 한 바퀴",
   "고우리섬은 둘레 약 8km의 둥근 섬입니다. 차로 10분이면 한 바퀴 돌 수 있지만, 곳곳에 들르며 반나절을 보내는 것을 추천합니다."
  ]
 },
 {
  "id": "hokuzan",
  "cat": "n",
  "ja": [
   "今帰仁に、​王さまが​いたころ",
   "琉球王国が​できる​前、​沖縄本島は​「北山・⁠中山・⁠南山」⁠の​三つの​国に​分かれていました。​その​北山の​王さまが​暮らしたのが、​今帰仁城です。"
  ],
  "en": [
   "When Nakijin had a king",
   "Before the Ryukyu Kingdom, Okinawa was split into three realms: Hokuzan, Chuzan and Nanzan. The kings of Hokuzan, in the north, lived at Nakijin Castle."
  ],
  "tc": [
   "今歸仁有國王的時代",
   "琉球王國成立之前，沖繩本島分為「北山、中山、南山」三國。北山王居住的地方，就是今歸仁城。"
  ],
  "sc": [
   "今归仁有国王的时代",
   "琉球王国成立之前，冲绳本岛分为“北山、中山、南山”三国。北山王居住的地方，就是今归仁城。"
  ],
  "ko": [
   "나키진에 왕이 있던 시절",
   "류큐왕국이 생기기 전, 오키나와 본섬은 ‘북산·중산·남산’ 세 나라로 나뉘어 있었습니다. 북산의 왕이 살던 곳이 나키진성입니다."
  ]
 },
 {
  "id": "awamori",
  "cat": "o",
  "ja": [
   "料理にも​生きる、​泡盛の​力",
   "泡盛は、​沖縄で​古くから​造られてきた​お酒です。​おもに​タイ米を​使い、​黒麹​（くろこうじ）⁠という​菌で​仕込むのが​特徴です。​飲むだけでなく、​料理にも​欠かせません。"
  ],
  "en": [
   "Awamori, a spirit for the kitchen too",
   "Awamori is Okinawa’s traditional spirit, made mostly from Thai rice with black koji mould. It is also essential in cooking, as in rafute, the island’s simmered pork."
  ],
  "tc": [
   "料理也少不了的泡盛",
   "泡盛是沖繩自古釀造的酒，主要使用泰國米與黑麴菌。不只用來喝，也是料理的好幫手，沖繩滷肉「Rafute」就少不了它。"
  ],
  "sc": [
   "料理也少不了的泡盛",
   "泡盛是冲绳自古酿造的酒，主要使用泰国米与黑曲菌。不只用来喝，也是料理的好帮手，冲绳卤肉“Rafute”就少不了它。"
  ],
  "ko": [
   "요리에도 쓰이는 아와모리",
   "아와모리는 오키나와에서 오래전부터 빚어 온 술로, 주로 태국 쌀과 흑국균을 씁니다. 돼지고기 조림 ‘라후테’처럼 요리에도 빠질 수 없습니다."
  ]
 }
];
