/* 321聖經講義 · 記在心裡（mem321.js，出埃及記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["神怎樣對待敬畏他的收生婆？",20,21], cloze: ["越發苦害","越發多起來"],
       keys: [["苦","埃及人加重擔、苦工，嚴嚴的待以色列人","1:8–14"],["多","越被苦害，他們越發多起來，越發蔓延","1:7，12"],["敬","收生婆敬畏神，存留了男孩的性命","1:15–22"]],
       pic: "一座磚窯，工人彎腰做工；窯邊的泥地上，一根根嫩芽卻越被踩踏越往外冒，一直長到遠方。" },
  2: { ask: ["神聽見哀聲以後，有哪些作為？",24,25], cloze: ["哀聲","所立的約"],
       keys: [["箱","母親把孩子放進蒲草箱，神藉法老的女兒保全了他","2:1–10"],["逃","摩西自己動手，卻得罪了法老，逃往米甸","2:11–22"],["聽","以色列人歎息哀求，神聽見，記念他的約","2:23–25"]],
       pic: "河邊蘆荻中，一個小小的蒲草箱輕輕搖著；遠遠的天上，一隻耳朵正低下來，傾聽河岸邊的哭聲。" },
  3: { ask: ["摩西問神叫甚麼名字，神怎樣回答？",14,14], cloze: ["自有永有","打發我"],
       keys: [["火","荊棘被火燒著，卻沒有燒毀，神要摩西脫鞋，因為是聖地","3:1–6"],["差","神看見百姓的苦，要打發摩西去見法老，並與他同在","3:7–12"],["名","神的名是「我是自有永有的」，也是耶和華，直到萬代","3:13–22"]],
       pic: "曠野裡一叢荊棘，火焰靜靜燃燒，枝葉卻翠綠如初；一雙放在旁邊的鞋，一個人光著腳，蒙著臉站著。" },
  4: { ask: ["摩西說自己拙口笨舌，神怎樣回答？",11,12], cloze: ["你手裡","是杖"],
       keys: [["杖","你手裡是甚麼？是杖。神使用他手裡的杖行神蹟","4:1–9"],["口","摩西說自己拙口笨舌，神說誰造人的口，並差亞倫同去","4:10–17"],["信","摩西回到埃及，百姓聽見神眷顧他們，就信了","4:27–31"]],
       pic: "一雙粗糙的手握著一根木杖；杖被一道光籠罩，從光裡長出嫩芽，直指向前方的路。" },
  5: { ask: ["摩西回到耶和華那裡，向他說了甚麼？",22,23], cloze: ["苦待這百姓","打發我去"],
       keys: [["磚","法老不給草，磚的數目卻一點不可減少","5:1–14"],["怨","以色列官長責怪摩西、亞倫使他們有了臭名","5:15–21"],["問","摩西回到耶和華那裡，問神為甚麼苦待這百姓","5:22–23"]],
       pic: "一座磚堆旁，工人的手上滿是泥；遠處一個人獨自走向山邊，抬頭對天說話。" },
  6: { ask: ["神向以色列人說了哪些「我要」？",6,7], cloze: ["我的百姓","脫離埃及人"],
       keys: [["名","神說我是耶和華，向先祖顯現為全能的神","6:1–3"],["約","神與先祖堅定所立的約，聽見哀聲，也記念他的約","6:4–5"],["贖","神要用伸出來的膀臂救贖他們脫離重擔","6:6–9"]],
       pic: "一副沉重的擔子壓在肩上，一隻有力的大手從天上伸下，把擔子輕輕托起，手上刻著一枚約的印記。" },
  7: { ask: ["神說要攻擊埃及、領出以色列人，是要埃及人知道甚麼？",5,5], cloze: ["攻擊埃及","知道我是耶和華"],
       keys: [["杖","亞倫把杖丟在法老面前變作蛇，吞了術士的杖","7:8–13"],["硬","法老心裡剛硬，不肯聽摩西、亞倫","7:1–7，13"],["血","亞倫舉杖擊打河水，河水變作血","7:14–25"]],
       pic: "一根木杖舉起，河水從清澈變成深紅；岸上一位君王轉身進宮，背影越走越遠。" },
  8: { ask: ["神對蒼蠅之災，怎樣把自己的百姓分別出來？",22,23], cloze: ["明天","沒有像耶和華"],
       keys: [["蛙","青蛙遍滿埃及，法老說明天，摩西求神除去","8:1–15"],["虱","塵土變成虱子，術士說這是神的手段","8:16–19"],["分","蒼蠅之災，神分別歌珊地，使那裡沒有蒼蠅","8:20–32"]],
       pic: "一本日曆，所有的日子都被劃掉，只有「明天」那一格是空的；格子旁，一隻手正輕輕敲著門。" },
  9: { ask: ["神說為甚麼叫法老存立？",16,16], cloze: ["顯我的大能","傳遍天下"],
       keys: [["疫","牲畜瘟疫，以色列人的牲畜一樣都不死","9:1–7"],["瘡","爐灰變成瘡，術士在摩西面前站立不住","9:8–12"],["雹","冰雹降下，聽見警告的人保住性命","9:13–35"]],
       pic: "田野上空烏雲壓頂，冰雹將至；一邊的人正把牲畜趕進屋裡，另一邊的田間，沒有人理會。" },
  10: { ask: ["法老要摩西把羊群牛群留下，摩西怎樣回答？",26,26], cloze: ["你兒子和你孫子","知道我是耶和華"],
       keys: [["蝗","蝗蟲遮滿地面，吃盡冰雹所剩的","10:1–20"],["暗","黑暗摸得著，三天人不能相見，以色列人家中有亮光","10:21–23"],["留","法老要留下羊群牛群，摩西說連一蹄也不留下","10:24–29"]],
       pic: "一片黑壓壓的地，唯有一扇小窗透出暖暖的光；門外的人正把最後一隻羊也牽出來，一蹄不留。" },
  11: { ask: ["神說以色列中連狗也不敢搖舌，是要他們知道甚麼？",7,7], cloze: ["連狗也不敢","分別出來"],
       keys: [["恩","神叫百姓在埃及人眼前蒙恩，也叫摩西看為極大","11:1–3"],["哀","約到半夜，神巡行埃及，埃及遍地必有大哀號","11:4–6"],["別","神將埃及人和以色列人分別出來","11:7–10"]],
       pic: "寂靜的夜，一條黑暗的街；街的盡頭，有一戶人家的窗口，亮著一盞溫柔的燈。" },
  12: { ask: ["神見到門上的血，要怎樣？",13,13], cloze: ["這血","越過你們去"],
       keys: [["羔","各家取無殘疾的羊羔，宰了，與無酵餅、苦菜同吃","12:1–11"],["血","門框上的血作記號，神一見血就越過去","12:12–13，21–23"],["記","要記念這日，世世代代守為耶和華的節","12:14–20，24–28"]],
       pic: "夜裡一戶人家的門框，左右與上方都有一道紅色的血痕；門裡的人腰間束帶，腳穿鞋，手拿杖，靜靜等待天亮。" },
  13: { ask: ["神怎樣在日夜領百姓的路？",21,22], cloze: ["約瑟的骸骨","嚴嚴地起誓"],
       keys: [["贖","凡頭生的都歸耶和華，頭生的兒子要贖出來","13:1–2，11–16"],["記","要記念從埃及為奴之家出來的這日，告訴兒子","13:3–10"],["引","神領百姓繞道而行，日間雲柱，夜間火柱","13:17–22"]],
       pic: "曠野裡一支長長的隊伍，前面一根高高的雲柱緩緩移動，旁邊一個人小心地抬著一個古老的箱子。" },
  14: { ask: ["摩西對害怕的百姓說甚麼？",13,14], cloze: ["為你們爭戰","靜默"],
       keys: [["懼","埃及人追來，百姓甚懼怕，埋怨摩西","14:1–12"],["站","不要懼怕，只管站住，看耶和華的救恩","14:13–18"],["過","摩西向海伸杖，水分開，百姓走乾地過去","14:19–31"]],
       pic: "前面是無邊的大海，後面是塵土飛揚的追兵；海面卻在一道風中向兩旁分開，成了一條乾路。" },
  15: { ask: ["摩西和百姓向耶和華唱歌，說耶和華是他們的甚麼？",1,2], cloze: ["必作王","永永遠遠"],
       keys: [["歌","摩西與百姓向耶和華唱歌，米利暗拿鼓跳舞","15:1–21"],["苦","走了三天找不著水，到了瑪拉水苦，百姓發怨言","15:22–24"],["醫","神指示一棵樹，水變甜了，並自稱是醫治他們的","15:25–27"]],
       pic: "紅海邊，一群人手裡拿著鼓，在晨光中唱歌跳舞；不遠處的曠野裡，一汪苦水旁，一根樹枝正輕輕落入水中。" },
  16: { ask: ["到第六天，他們要怎樣預備？",5,5], cloze: ["從天降給","每天收每天的分"],
       keys: [["怨","全會眾向摩西、亞倫發怨言，想念埃及的肉鍋","16:1–3"],["糧","神從天降嗎哪，每天收每天的分，多收的沒有餘","16:4–21，31–36"],["息","第六天收雙倍，第七天安息","16:22–30"]],
       pic: "清晨的曠野，地面一片晶瑩的白色小顆粒；人們提著籃子彎腰撿拾，一個罐子被輕輕放在櫃前。" },
  17: { ask: ["摩西的手發沉的時候，有誰怎樣幫助他？",12,12], cloze: ["扶著他的手","直到日落"],
       keys: [["渴","百姓沒有水喝，與摩西爭鬧，神叫磐石流出水","17:1–7"],["手","摩西舉手，以色列得勝；亞倫與戶珥扶著他的手","17:8–13"],["旌","摩西築壇，起名耶和華尼西，意思是耶和華是我旌旗","17:14–16"]],
       pic: "山頂上，一個老人高舉雙手；左右各有一個人，扶著他的手臂；山下遠處，戰場的塵土漸漸平息。" },
  18: { ask: ["葉忒羅說摩西獨自審判百姓，會有甚麼結果？",17,18], cloze: ["必都疲憊","獨自一人"],
       keys: [["聞","葉忒羅聽見神的作為，歡喜，稱頌耶和華比萬神都大","18:1–12"],["勸","葉忒羅勸摩西不要獨自一人辦理，要教導百姓、揀選幫手","18:13–23"],["分","摩西聽從，立千夫長、百夫長、五十夫長、十夫長","18:24–27"]],
       pic: "一位老人看著一個疲倦的人站在長長的人龍前；下一幅，人龍分成了好幾支，每一支前面都有一個人在服事。" },
  19: { ask: ["神說百姓若聽從遵守約，要歸他作甚麼？",5,6], cloze: ["如鷹將你們","背在翅膀上"],
       keys: [["鷹","神如鷹將以色列人背在翅膀上，帶來歸他","19:1–4"],["約","聽從遵守約，要作祭司的國度，聖潔的國民","19:5–9"],["潔","百姓要自潔、洗衣服，在山下聽候神降臨","19:10–25"]],
       pic: "一隻巨大的鷹展開翅膀，背上載著一群小小的人，飛向冒著煙與光的山。" },
  20: { ask: ["神頒布誡命以前，先怎樣介紹自己？",2,2], cloze: ["你的神","為奴之家"],
       keys: [["恩","神先說：我曾將你從埃及地為奴之家領出來","20:1–2"],["誡","十條誡命：愛神的四條與愛人的六條","20:3–17"],["敬","百姓見雷轟閃電發顫，摩西說神降臨要叫你們時常敬畏他","20:18–26"]],
       pic: "山上的雷電中，兩塊石版閃著光；山下的人遠遠站著，既害怕，又仰望。" },
  21: { ask: ["奴僕若明說不願自由出去，要怎樣辦？",5,6], cloze: ["我愛我的主人","不願意自由出去"],
       keys: [["奴","希伯來奴僕服事六年，第七年白白的自由出去","21:1–11"],["命","論人命與傷害的典章，保護弱者，也有賠償的規定","21:12–27"],["責","牛傷人、井口敞著，主人要負責任","21:28–36"]],
       pic: "一扇門框，一個人側耳靠著門；他的臉上沒有勉強，眼睛望著門裡的主人。" },
  22: { ask: ["拿鄰舍的衣服作當頭，要怎樣做？為甚麼？",26,27], cloze: ["他哀求我","有恩惠的"],
       keys: [["賠","偷竊、損害鄰舍的財物，要照例賠還","22:1–15"],["護","不可虧負寄居的，不可苦待寡婦孤兒","22:21–24"],["恩","不可向貧窮人取利，衣服要在日落以先歸還，因神有恩惠","22:25–27"]],
       pic: "傍晚的街道，一件舊外衣被人用雙手整整齊齊捧到一扇門前，門裡的人，正對著遠處的夕陽微笑。" },
  23: { ask: ["神差遣使者在百姓前面，要做甚麼？",20,20], cloze: ["差遣使者","我所預備的地方"],
       keys: [["公","不可隨眾行惡，不可受賄賂，不可欺壓寄居的","23:1–9"],["息","六年耕種，第七年地歇息；六日做工，第七日安息；一年三次守節","23:10–19"],["使","神差遣使者在前面，保護並領百姓到所預備的地方去","23:20–33"]],
       pic: "一座天平，兩邊的盤子穩穩平衡；平衡的前方，一道光領著，路上的人安然前行。" },
  24: { ask: ["摩西和七十位長老上了山，看見甚麼？",9,11], cloze: ["觀看神","又吃又喝"],
       keys: [["約","百姓齊聲說都必遵行；摩西築壇灑血，立約","24:1–8"],["見","摩西、亞倫與七十位長老看見神，又吃又喝","24:9–11"],["山","摩西上山，雲彩遮蓋，四十晝夜","24:12–18"]],
       pic: "高高的山上，一張長桌，桌邊坐著一圈人；桌的腳下，是一片像天空一般明淨的藍色。" },
  25: { ask: ["神為甚麼要百姓造聖所？",8,8], cloze: ["造聖所","住在他們中間"],
       keys: [["禮","凡甘心樂意的，就送禮物給神","25:1–7"],["所","造聖所，使神可以住在他們中間","25:8–9"],["樣","櫃、桌、燈臺都要照著山上指示的樣式","25:10–40"]],
       pic: "曠野裡，一座尚未完工的帳幕骨架；許多人排隊走來，手裡捧著金、銀、線與布，臉上帶著笑。" },
  26: { ask: ["幔子要垂在哪裡？它要把甚麼隔開？",33,33], cloze: ["聖所和至聖所","隔開"],
       keys: [["幔","十幅幔子，用金鉤連成一個帳幕，上面有罩棚","26:1–14"],["板","皂莢木的豎板，立在帶卯的銀座上，照山上指示的樣式","26:15–30"],["隔","幔子將聖所和至聖所隔開，法櫃抬進幔子內","26:31–37"]],
       pic: "一座帳幕，中間垂著一幅厚厚的幔子，幔子上繡著張翅膀的基路伯；幔子的後面，亮著一道溫柔的光。" },
  27: { ask: ["誰要經理這燈？甚麼時候？",21,21], cloze: ["清橄欖油","常常點著"],
       keys: [["壇","皂莢木包銅做壇，四角有角，有杠可以抬","27:1–8"],["院","帳幕的院子，細麻帷子圍著，門有簾子","27:9–19"],["燈","清橄欖油使燈常常點著，亞倫和他兒子從晚上到早晨經理","27:20–21"]],
       pic: "曠野裡，一座帳幕的院子；院中的壇上冒著輕煙，門簾後，一盞燈整夜不滅。" },
  28: { ask: ["金牌上刻著甚麼字？要繫在哪裡？",36,37], cloze: ["常在他的額上","蒙悅納"],
       keys: [["衣","為亞倫做聖衣，為榮耀，為華美","28:1–5，31–35"],["石","以弗得肩上的兩塊寶石和胸牌上的十二塊寶石，刻著以色列支派的名字","28:6–30"],["牌","金牌刻著歸耶和華為聖，常在亞倫的額上","28:36–43"]],
       pic: "一件華美的聖服，肩上嵌著寶石，胸前十二塊閃耀；額頭上一面小小的金牌，刻著「歸耶和華為聖」。" },
  29: { ask: ["神說他為甚麼把以色列人從埃及地領出來？",46,46], cloze: ["知道我是耶和華","住在他們中間"],
       keys: [["潔","亞倫和兒子用水洗身，穿聖服，用膏油膏立","29:1–9"],["獻","用公牛、公綿羊獻上贖罪祭、燔祭與承接聖職的祭","29:10–37"],["住","每天早晚獻羊羔，神要住在以色列人中間","29:38–46"]],
       pic: "晨光與暮光之間，一座壇上香煙裊裊；壇旁的帳幕裡，亮著一團像家一般溫暖的光。" },
  30: { ask: ["被數點的人，每人要出多少贖價？",15,15], cloze: ["富足的不可多出","貧窮的也不可少出"],
       keys: [["香","香壇放在幔子外，早晚燒香，世世代代常燒","30:1–10，34–38"],["贖","被數點的人各出半舍客勒，作贖生命的禮物","30:11–16"],["洗","銅洗濯盆，供職前要洗手洗腳，免得死亡","30:17–21"]],
       pic: "晨昏之間，一縷香煙筆直升起；香壇旁，一個洗濯盆，水面映著天空，旁邊每個人都留下一枚相同的銀錢。" },
  31: { ask: ["神怎樣裝備比撒列？",3,5], cloze: ["以我的靈充滿","有智慧"],
       keys: [["匠","神以他的靈充滿比撒列，使他有智慧，能做各樣的工","31:1–11"],["安","安息日是神與以色列人之間世世代代的證據","31:12–17"],["版","神把兩塊法版，用指頭寫的石版，交給摩西","31:18"]],
       pic: "一位工匠的手，正在石頭與金子之間靈巧地工作；他身後，一道光，正輕輕按在他的肩上。" },
  32: { ask: ["摩西為百姓懇求時，求耶和華記念甚麼？",13,13], cloze: ["肯赦免他們的罪","塗抹我的名"],
       keys: [["犢","百姓見摩西遲延不下山，要亞倫做神像，鑄了牛犢","32:1–6"],["求","神要發烈怒，摩西懇求，求神記念先祖的約","32:7–14"],["碎","摩西下山，摔碎法版，並再上去為百姓求赦免","32:15–35"]],
       pic: "山下一頭金色的牛犢，被人圍著；山上一個人跪下，雙手高舉，身邊的雲影裡，有一雙傾聽的眼睛。" },
  33: { ask: ["摩西說，怎樣才能知道神的百姓在神眼前蒙恩？",16,16], cloze: ["不親自和我同去","領上去"],
       keys: [["帳","摩西把會幕支搭在營外，百姓站在帳棚門口下拜","33:1–11"],["同","摩西說：你若不親自和我同去，就不要領我們上去","33:12–17"],["榮","摩西求看神的榮耀，神顯他的恩慈，將他放在磐石穴中","33:18–23"]],
       pic: "營外的一座帳棚，雲柱立在門口；帳棚裡，一個人與另一個看不見的身影，面對面坐著，像老朋友一樣談話。" },
  34: { ask: ["耶和華怎樣宣告自己的名？",6,7], cloze: ["有憐憫","不輕易發怒"],
       keys: [["名","耶和華宣告自己是有憐憫有恩典、不輕易發怒的神","34:1–9"],["約","神說我要立約，吩咐百姓謹守，並把約的話寫在兩塊版上","34:10–28"],["光","摩西的面皮因與神說話而發光，以帕子蒙臉","34:29–35"]],
       pic: "一座高山的雲霧間，一個人兩手捧著石版慢慢走下；他的臉上，一道柔和的光，照亮山下的路。" },
  35: { ask: ["誰可以拿耶和華的禮物來？",21,21], cloze: ["受感","甘心樂意"],
       keys: [["安","先守安息日，不可在住處生火","35:1–3"],["獻","凡心裡受感和甘心樂意的，男女都拿禮物來","35:4–29"],["匠","神以他的靈充滿比撒列，使他和亞何利亞伯能做工、能教導人","35:30–35"]],
       pic: "營地裡，男女老少排著隊，手裡捧著金器、線、布；其中一位婦女，還在手裡紡著一根藍色的線。" },
  36: { ask: ["智慧人對摩西說了甚麼？",5,5], cloze: ["所拿來的","富富有餘"],
       keys: [["工","比撒列和一切蒙神賜智慧的人，照耶和華所吩咐的做工","36:1–4"],["餘","百姓拿來的富富有餘，摩西傳命不必再拿","36:5–7"],["成","用十幅幔子做帳幕，並做板、閂、幔子與簾子","36:8–38"]],
       pic: "一座堆得高高的禮物山，邊上站著一位工匠，揮手說：「夠了，夠了！」人群臉上帶著笑。" },
  37: { ask: ["二基路伯怎樣安在施恩座上？",9,9], cloze: ["高張翅膀","臉對臉"],
       keys: [["櫃","比撒列用皂莢木做櫃，裡外包上精金","37:1–5"],["座","精金做施恩座，兩個基路伯高張翅膀，遮掩施恩座","37:6–9"],["燈","桌子、燈臺、香壇與膏油，都照吩咐做成","37:10–29"]],
       pic: "一個金色的櫃，櫃上兩個張開翅膀的身影，臉對著臉，低頭朝向中間一片閃著光的空地。" },
  38: { ask: ["洗濯盆是用甚麼做成的？",8,8], cloze: ["洗濯盆","婦人之鏡子"],
       keys: [["壇","皂莢木做燔祭壇，用銅包裹，有銅網與杠","38:1–7"],["鏡","用會幕門前伺候的婦人之鏡子，做洗濯盆和盆座","38:8"],["數","帳幕所用的金、銀、銅的總數，是照摩西的吩咐點算的","38:21–31"]],
       pic: "一面小小的銅鏡，在婦人手上閃著光；下一幅，那面鏡子已成為帳幕門前的洗濯盆，水面倒映著藍天。" },
  39: { ask: ["摩西看見一切的工都做成了，怎樣？",43,43], cloze: ["怎樣吩咐的","就給他們祝福"],
       keys: [["衣","比撒列照耶和華所吩咐，為亞倫做以弗得、胸牌和聖衣","39:1–31"],["成","帳幕一切的工做完，凡耶和華所吩咐的，都照樣作了","39:32–42"],["福","摩西看見一切的工都做成了，就給他們祝福","39:43"]],
       pic: "所有的器具與衣服整整齊齊擺在帳幕前；一位老人伸出雙手，正向做工的人們祝福。" },
  40: { ask: ["榮光充滿帳幕的時候，摩西怎樣？",35,35], cloze: ["雲彩遮蓋會幕","榮光就充滿了帳幕"],
       keys: [["立","正月初一日立起帳幕，一切都照耶和華所吩咐的","40:1–33"],["滿","雲彩遮蓋會幕，耶和華的榮光充滿了帳幕","40:34–35"],["行","雲彩收上去才起程；日間雲彩，夜間火柱，常與他們同行","40:36–38"]],
       pic: "一座帳幕被一片金色的雲彩輕輕籠罩，光從每一個縫隙透出來；帳幕外，人們靜靜站著，仰望。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^出/, '出埃及記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '出埃及記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【出埃及記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321出埃及記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
