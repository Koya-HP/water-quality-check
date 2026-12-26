// コラム。1件ずつ、言語ごとに [タイトル, 本文]。末尾に足すと、日替わりの順番に加わります。
const COLUMNS = [
 {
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
  "ja": [
   "恋の島、​古宇利島",
   "古宇利島には、​男女ふたりから​人が​増えていったという​言い伝えが​あり、​「恋の島」⁠とも​呼ばれます。​2005年に​全長1,960メートルの​古宇利大橋が​開通し、​車で​渡れるように​なりました。"
  ],
  "en": [
   "Kouri, the island of love",
   "Legend says people here descend from one man and one woman, so Kouri is also called the island of love. The 1,960-metre Kouri Bridge opened in 2005, letting visitors drive across the sea."
  ],
  "tc": [
   "戀之島，古宇利島",
   "古宇利島流傳著人類由一對男女繁衍而來的傳說，因此又稱「戀之島」。2005年全長1,960公尺的古宇利大橋通車，可以開車渡海而來。"
  ],
  "sc": [
   "恋之岛，古宇利岛",
   "古宇利岛流传着人类由一对男女繁衍而来的传说，因此又称“恋之岛”。2005年全长1,960米的古宇利大桥通车，可以开车渡海而来。"
  ],
  "ko": [
   "사랑의 섬, 고우리섬",
   "고우리섬에는 한 쌍의 남녀에게서 사람이 늘어났다는 전설이 있어 ‘사랑의 섬’이라고도 불립니다. 2005년 길이 1,960m의 고우리대교가 개통되어 차로 건널 수 있게 되었습니다."
  ]
 },
 {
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
 }
];
