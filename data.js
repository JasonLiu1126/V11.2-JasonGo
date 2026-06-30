
const img=q=>"https://tse1.mm.bing.net/th?q="+encodeURIComponent(q)+"&w=900&h=700&c=7";
const gmap=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const amap=q=>"https://maps.apple.com/?q="+encodeURIComponent(q);
const gdir=(from,to)=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(from)+"&destination="+encodeURIComponent(to)+"&travelmode=transit";

const DATA={
areas:[
{name:"梅田",lat:34.7047,lng:135.4968},{name:"心齋橋",lat:34.6737,lng:135.501},{name:"USJ",lat:34.6654,lng:135.4323},{name:"港未來",lat:35.4579,lng:139.6328},{name:"橫濱關內",lat:35.4412,lng:139.6365},{name:"錦糸町",lat:35.6961,lng:139.8157},{name:"淺草",lat:35.7148,lng:139.7967},{name:"台場",lat:35.6252,lng:139.7757},{name:"銀座",lat:35.6697,lng:139.7647},{name:"成田",lat:35.773,lng:140.3929}
],
days:[
{day:1,date:"2026-07-01",label:"7/1（三）",city:"大阪",area:"KIX・臨空城・弁天町",photo:img("Rinku Premium Outlets Osaka"),hotel:{name:"ART 大阪灣酒店",q:"Art Hotel Osaka Bay Tower"},plan:["抵達 KIX","臨空城 Premium Outlets","Check in ART 大阪灣酒店"],next:"臨空城先買鞋與外套",center:"Rinku Premium Outlets",keys:["鞋","外套","Outlet"],mapLinks:[{label:"KIX 關西機場",q:"Kansai International Airport Terminal 1"},{label:"臨空城 Outlet",q:"Rinku Premium Outlets"}]},
{day:2,date:"2026-07-02",label:"7/2（四）",city:"大阪",area:"USJ",photo:img("Universal Studios Japan Super Nintendo World"),hotel:{name:"ART 大阪灣酒店",q:"Art Hotel Osaka Bay Tower"},plan:["大阪環球影城","早點出門搶任天堂整理券"],next:"任天堂區優先，紀念品預算先講好。",center:"Universal Studios Japan",keys:["USJ限定","Nintendo","小孩"],mapLinks:[{label:"USJ 大阪環球影城",q:"Universal Studios Japan"}]},
{day:3,date:"2026-07-03",label:"7/3（五）",city:"大阪",area:"梅田・難波・心齋橋",photo:img("Umeda Osaka LUCUA Grand Front shopping"),hotel:{name:"阪急大阪龍仕柏酒店",q:"Hotel Hankyu Respire Osaka"},plan:["Check in 阪急大阪龍仕柏酒店","ORIHICA / LUCUA / Loft","心齋橋","17:00 / 19:00 LaBless 頭髮"],next:"ORIHICA → LUCUA → Grand Front → LaBless。",center:"Hotel Hankyu Respire Osaka",keys:["ORIHICA","SUQQU","DECORTÉ","IPSA","LaBless"],mapLinks:[{label:"ORIHICA",q:"ORIHICA DIAMOR大阪店"},{label:"LUCUA",q:"LUCUA Osaka"},{label:"LaBless",q:"LaBless ONE LaLaBless グランフロント大阪北館 B1F"}]},
{day:4,date:"2026-07-04",label:"7/4（六）",city:"大阪",area:"梅田・萬博公園",photo:img("Expo 70 Commemorative Park Osaka Tower of the Sun"),hotel:{name:"阪急大阪龍仕柏酒店",q:"Hotel Hankyu Respire Osaka"},plan:["10:00 頭髮","早上補梅田","萬博公園"],next:"早上補梅田；下午萬博。",center:"Expo 70 Commemorative Park Osaka",keys:["GLOBAL WORK","WORKMAN","防曬"],mapLinks:[{label:"萬博公園",q:"Expo '70 Commemorative Park Osaka"}]},
{day:5,date:"2026-07-05",label:"7/5（日）",city:"橫濱",area:"大阪 → 橫濱",photo:img("Shinkansen Osaka to Yokohama"),hotel:{name:"Hotel Comento Yokohama Kannai",q:"Hotel Comento Yokohama Kannai"},plan:["Check out","17:00 新幹線","Check in Hotel Comento"],next:"移動日，不買重物。",center:"Hotel Comento Yokohama Kannai",keys:["行李","便利商店","移動"],mapLinks:[{label:"新大阪站",q:"Shin-Osaka Station"},{label:"新橫濱站",q:"Shin-Yokohama Station"}]},
{day:6,date:"2026-07-06",label:"7/6（一）",city:"橫濱",area:"港未來",photo:img("Yokohama Minato Mirai Red Brick Warehouse night"),hotel:{name:"Hotel Comento Yokohama Kannai",q:"Hotel Comento Yokohama Kannai"},plan:["杯麵博物館","紅磚倉庫","橫濱空中纜車","港未來夜景"],next:"MARK IS 補買，晚上拍照。",center:"MARK IS Minato Mirai",keys:["MARK IS","Loft","紅磚倉庫"],mapLinks:[{label:"杯麵博物館",q:"Cup Noodles Museum Yokohama"},{label:"MARK IS",q:"MARK IS Minato Mirai"}]},
{day:7,date:"2026-07-07",label:"7/7（二）",city:"橫濱",area:"八景島・中華街",photo:img("Yokohama Hakkeijima Sea Paradise Chinatown"),hotel:{name:"Hotel Comento Yokohama Kannai",q:"Hotel Comento Yokohama Kannai"},plan:["飯店早餐","八景島","中華街晚餐"],next:"景點日，不排重購物。",center:"Yokohama Chinatown",keys:["八景島","中華街"],mapLinks:[{label:"八景島",q:"Yokohama Hakkeijima Sea Paradise"}]},
{day:8,date:"2026-07-08",label:"7/8（三）",city:"東京",area:"錦糸町",photo:img("Kinshicho Tokyo PARCO shopping"),hotel:{name:"MIMARU Tokyo Kinshicho",q:"MIMARU Tokyo Kinshicho"},plan:["飯店早餐","Check out","Check in 放行李","錦糸町補貨"],next:"東京補貨日。",center:"MIMARU Tokyo Kinshicho",keys:["PARCO","藥妝","UNIQLO"],mapLinks:[{label:"錦糸町 PARCO",q:"Kinshicho PARCO"}]},
{day:9,date:"2026-07-09",label:"7/9（四）",city:"東京",area:"淺草・台場",photo:img("Asakusa Sensoji Odaiba DiverCity Gundam"),hotel:{name:"MIMARU Tokyo Kinshicho",q:"MIMARU Tokyo Kinshicho"},plan:["淺草寺","10:40 前到淺草碼頭","Tokyo Cruise Emeraldas 11:00","台場","DiverCity / 鋼彈"],next:"台場輕鬆逛。",center:"DiverCity Tokyo Plaza",keys:["DiverCity","鋼彈","台場"],mapLinks:[{label:"淺草寺",q:"Senso-ji Temple"},{label:"DiverCity",q:"DiverCity Tokyo Plaza"}]},
{day:10,date:"2026-07-10",label:"7/10（五）",city:"東京",area:"麻布台・豐洲・銀座",photo:img("Ginza Six Uniqlo Ginza Tokyo shopping"),hotel:{name:"MIMARU Tokyo Kinshicho",q:"MIMARU Tokyo Kinshicho"},plan:["teamLab 麻布台","豐洲千客萬來","mont-bell 東京京橋店","UNIQLO 銀座"],next:"銀座收尾。",center:"UNIQLO Ginza",keys:["UNIQLO","GINZA SIX","SHIRO","THREE","POLA"],mapLinks:[{label:"teamLab",q:"teamLab Borderless Azabudai Hills"},{label:"UNIQLO銀座",q:"UNIQLO Ginza"}]},
{day:11,date:"2026-07-11",label:"7/11（六）",city:"東京",area:"成田返台",photo:img("Narita Airport Terminal 2 duty free"),hotel:{name:"返台",q:"Narita Airport Terminal 2"},plan:["成田機場 T2 → 桃園機場 T2"],next:"只補免稅與伴手禮。",center:"Narita Airport Terminal 2",keys:["免稅","伴手禮"],mapLinks:[{label:"成田機場 T2",q:"Narita Airport Terminal 2"}]}
],
destinations:[
{name:"LaBless ONE＆LaLaBless",area:"梅田",q:"LaBless ONE LaLaBless グランフロント大阪北館 B1F",lat:34.7064,lng:135.4949,type:"剪頭髮",day:[3,4],note:"大阪府大阪市北区大深町3-1 グランフロント大阪北館 B1F"},
{name:"ORIHICA DIAMOR大阪店",area:"梅田",q:"ORIHICA DIAMOR大阪店",lat:34.6997,lng:135.4975,type:"購物",day:[3]},
{name:"LUCUA Osaka",area:"梅田",q:"LUCUA Osaka",lat:34.7046,lng:135.4956,type:"購物",day:[3,4]},
{name:"Universal Studios Japan",area:"USJ",q:"Universal Studios Japan",lat:34.6654,lng:135.4323,type:"景點",day:[2]},
{name:"DiverCity Tokyo Plaza",area:"台場",q:"DiverCity Tokyo Plaza",lat:35.6252,lng:139.7757,type:"購物",day:[9]},
{name:"UNIQLO 銀座",area:"銀座",q:"UNIQLO Ginza",lat:35.6697,lng:139.7647,type:"購物",day:[10]},
{name:"成田機場 T2",area:"成田",q:"Narita Airport Terminal 2",lat:35.773,lng:140.3929,type:"機場",day:[11]}
],
routes:[
{from:"心齋橋",to:"梅田",title:"心齋橋 / 難波 → 梅田 / LaBless",options:[{label:"御堂筋線最快",best:true,mode:"🚇 Osaka Metro",time:"約15～22分鐘",fare:"約 ¥240",stops:"3站",transfer:"0次",steps:["心齋橋站","御堂筋線往梅田 / 新大阪方向","梅田站下車","步行到 Grand Front 北館 B1F"]}]},
{from:"梅田",to:"心齋橋",title:"梅田 → 心齋橋 / 難波",options:[{label:"御堂筋線最快",best:true,mode:"🚇 Osaka Metro",time:"約12～18分鐘",fare:"約 ¥240",stops:"3站",transfer:"0次",steps:["梅田站","御堂筋線往天王寺方向","心齋橋站下車"]}]},
{from:"梅田",to:"USJ",title:"梅田 / 大阪站 → USJ",options:[{label:"JR 少轉乘",best:true,mode:"🚆 JR",time:"約15～25分鐘",fare:"約 ¥190～¥230",stops:"約5站",transfer:"0～1次",steps:["JR 大阪站","大阪環狀線往西九条","西九条轉 JR 夢咲線","Universal City站"]}]},
{from:"USJ",to:"梅田",title:"USJ → 梅田 / LaBless",options:[{label:"JR 回大阪站",best:true,mode:"🚆 JR",time:"約20～30分鐘",fare:"約 ¥190～¥230",stops:"約5站",transfer:"0～1次",steps:["Universal City站","JR 夢咲線到西九条","轉大阪環狀線到大阪站"]}]},
{from:"錦糸町",to:"淺草",title:"錦糸町 → 淺草",options:[{label:"半藏門線＋都營淺草線",best:true,mode:"🚇",time:"約20～30分鐘",fare:"約 ¥220～¥300",stops:"約3～5站",transfer:"1次",steps:["錦糸町搭半藏門線到押上","押上轉都營淺草線","淺草站"]}]},
{from:"淺草",to:"台場",title:"淺草 → 台場",options:[{label:"Tokyo Cruise",best:true,mode:"🚢",time:"船約40～60分鐘",fare:"約 ¥1,500～¥2,200",stops:"水路",transfer:"0次",steps:["Asakusa Pier","Tokyo Cruise / Emeraldas","台場"]}]},
{from:"錦糸町",to:"銀座",title:"錦糸町 → 銀座",options:[{label:"JR＋步行/Metro",best:true,mode:"🚆/🚇",time:"約20～30分鐘",fare:"約 ¥220～¥300",stops:"約4～7站",transfer:"0～1次",steps:["錦糸町站","JR 到東京 / 有樂町","步行或轉 Metro 到銀座"]}]}
],
items:[
{id:"orihica",name:"ORIHICA Easy Care 襯衫 / Smart Slacks",type:"shopping",role:["Joe Black"],area:["梅田"],cat:"男裝",score:98,limited:false,price:"約 ¥3,990～¥7,990",why:"抗皺、可洗，適合上班與商務休閒。",place:"ORIHICA DIAMOR大阪店",q:"ORIHICA DIAMOR大阪店",lat:34.6997,lng:135.4975,img:img("ORIHICA easy care shirt smart slacks men"),radius:1.2},
{id:"ocean",name:"OCEAN TRICO Powder Wax",type:"shopping",role:["Joe Black"],area:["梅田","銀座","錦糸町"],cat:"髮品",score:96,limited:false,price:"約 ¥1,500",why:"霧面、自然蓬鬆、不黏膩。",place:"Loft / Hands / 藥妝",q:"OCEAN TRICO Powder Wax Loft Osaka",lat:34.704,lng:135.497,img:img("OCEAN TRICO Powder Wax"),radius:1.5},
{id:"uno",name:"UNO BB Cream / Face Color Creator",type:"shopping",role:["Joe Black"],area:["梅田","銀座","錦糸町"],cat:"男士美容",score:95,limited:false,price:"約 ¥900～¥1,500",why:"自然修飾暗沉，旅行與上班都實用。",place:"Loft / 藥妝 / @cosme",q:"UNO BB Cream Japan",lat:34.704,lng:135.497,img:img("UNO BB Cream Face Color Creator"),radius:1.5},
{id:"workman",name:"WORKMAN 機能外套",type:"shopping",role:["Joe Black"],area:["梅田","心齋橋"],cat:"男裝",score:97,limited:true,price:"約 ¥2,900～¥5,800",why:"透氣、防潑水、輕量，CP值高。",place:"Workman / Workman Colors",q:"Workman Colors Osaka",lat:34.704,lng:135.497,img:img("WORKMAN jacket Japan"),radius:2.0},
{id:"suqqu",name:"SUQQU / DECORTÉ / IPSA",type:"shopping",role:["Susan Parrish"],area:["梅田","銀座"],cat:"美妝",score:98,limited:false,price:"約 ¥5,000～¥18,000",why:"日本櫃點齊、色號多，阪急梅田/銀座最順。",place:"阪急梅田 / 銀座百貨",q:"SUQQU DECORTE IPSA Hankyu Umeda",lat:34.7035,lng:135.4987,img:img("SUQQU DECORTE IPSA cosmetics Japan"),radius:1.5},
{id:"lululun",name:"LULULUN / Quality 1st 面膜",type:"drugstore",role:["Susan Parrish","Joe Black"],area:["梅田","銀座","錦糸町","港未來"],cat:"保養",score:95,limited:false,price:"約 ¥1,500～¥2,500",why:"回飯店敷很實用，也適合帶回台灣。",place:"藥妝 / Loft / @cosme",q:"LULULUN Quality 1st mask Japan",lat:34.704,lng:135.497,img:img("LULULUN Quality 1st face mask Japan"),radius:2.0},
{id:"ete",name:"ete / STAR JEWELRY 飾品",type:"shopping",role:["Susan Parrish"],area:["梅田","銀座"],cat:"飾品",score:94,limited:false,price:"約 ¥8,000～¥30,000",why:"日本設計感，耳環項鍊戒指都適合紀念。",place:"LUCUA / Grand Front / GINZA SIX",q:"ete jewelry LUCUA Osaka",lat:34.7046,lng:135.4956,img:img("ete STAR JEWELRY Japan"),radius:1.2},
{id:"pokemon",name:"Pokemon Center 限定商品",type:"kids",role:["小孩"],area:["梅田","台場","錦糸町"],cat:"玩具",score:99,limited:true,price:"約 ¥1,000～¥8,000",why:"日本限定與地區限定最值得，小孩最有感。",place:"Pokemon Center / 台場 / 梅田",q:"Pokemon Center Osaka DX",lat:34.7032,lng:135.4958,img:img("Pokemon Center Japan limited goods"),radius:2.0},
{id:"nintendo",name:"Nintendo / USJ 任天堂限定",type:"kids",role:["小孩","Joe Black"],area:["USJ","台場"],cat:"玩具",score:99,limited:true,price:"約 ¥1,500～¥10,000",why:"USJ/台場限定商品回台難買。",place:"USJ / DiverCity / Nintendo Store",q:"Super Nintendo World Universal Studios Japan shop",lat:34.6654,lng:135.4323,img:img("Super Nintendo World merchandise Japan"),radius:2.0},
{id:"harbs",name:"HARBS 梅田",type:"food",role:["Joe Black","Susan Parrish","小孩"],area:["梅田"],cat:"甜點",score:93,limited:false,price:"約 ¥1,500～¥2,500",why:"購物中場休息，蛋糕很適合太太與小孩。",place:"HARBS Umeda",q:"HARBS Umeda Osaka",lat:34.7046,lng:135.4956,img:img("HARBS Umeda Osaka cake"),radius:1.0},
{id:"diverfood",name:"DiverCity Food Court",type:"food",role:["Joe Black","Susan Parrish","小孩"],area:["台場"],cat:"親子快吃",score:95,limited:false,price:"約 ¥1,000～¥2,000",why:"台場親子行程最方便，流動快。",place:"DiverCity",q:"DiverCity Tokyo Plaza food court",lat:35.6252,lng:139.7757,img:img("DiverCity Tokyo Plaza food court"),radius:1.5},
{id:"buttersand",name:"PRESS BUTTER SAND",type:"souvenir",role:["Joe Black","Susan Parrish"],area:["銀座","成田"],cat:"伴手禮",score:94,limited:true,price:"約 ¥1,200～¥3,000",why:"好分送、質感好，機場可補。",place:"東京車站 / 成田",q:"PRESS BUTTER SAND Tokyo",lat:35.6812,lng:139.7671,img:img("PRESS BUTTER SAND Japan"),radius:3.0}
],
malls:[
{name:"LUCUA Osaka",area:"梅田",q:"LUCUA Osaka",floors:[{floor:"B1 / 1F",items:["HARBS：甜點休息","Cosme Kitchen：女生保養小物"]},{floor:"2F-5F",items:["green label relaxing：女生上班休閒","ete：飾品","ABC MART：鞋"]},{floor:"周邊",items:["ORIHICA DIAMOR大阪店","Grand Front / LaBless"]}]},
{name:"Grand Front Osaka",area:"梅田",q:"Grand Front Osaka",floors:[{floor:"北館 B1F",items:["LaBless ONE＆LaLaBless：剪頭髮"]},{floor:"商場",items:["餐廳、咖啡、質感服飾","適合剪髮等待時家人逛"]}]},
{name:"DiverCity Tokyo Plaza",area:"台場",q:"DiverCity Tokyo Plaza",floors:[{floor:"戶外",items:["鋼彈拍照"]},{floor:"館內",items:["Food Court：親子快吃","玩具 / 鋼彈 / 休閒服"]}]},
{name:"GINZA SIX / 銀座",area:"銀座",q:"GINZA SIX",floors:[{floor:"百貨",items:["SUQQU / DECORTÉ / IPSA","SHIRO / THREE / POLA","精品與香水"]},{floor:"周邊",items:["UNIQLO Ginza","資生堂 Parlour","mont-bell 東京京橋"]}]}
],
weatherCities:{
"大阪":{name:"Osaka",jp:"大阪",lat:34.6937,lng:135.5023,google:"Osaka weather",apple:"Osaka Japan weather"},
"橫濱":{name:"Yokohama",jp:"橫濱",lat:35.4437,lng:139.6380,google:"Yokohama weather",apple:"Yokohama Japan weather"},
"東京":{name:"Tokyo",jp:"東京",lat:35.6762,lng:139.6503,google:"Tokyo weather",apple:"Tokyo Japan weather"},
"成田":{name:"Narita",jp:"成田",lat:35.7730,lng:140.3929,google:"Narita Airport weather",apple:"Narita Airport weather"}
}

};


const PLACE_DB=[
{id:"hankyu_respire",day:[3,4],time:"住宿",name:"Hotel Hankyu Respire Osaka",type:"hotel",area:"梅田",q:"Hotel Hankyu Respire Osaka",address:"大阪府大阪市北区大深町1-1",phone:"",hours:"入住依飯店規定",site:"https://www.hankyu-hotel.com/hotel/respire/osaka",lat:34.7047,lng:135.4968,note:"梅田核心住宿，去 LUCUA / Grand Front / LaBless 都很順。",img:img("Hotel Hankyu Respire Osaka")},
{id:"orihica_diamor",day:[3],time:"上午/下午",name:"ORIHICA DIAMOR大阪店",type:"shopping",area:"梅田",q:"ORIHICA DIAMOR大阪店",address:"大阪府大阪市北区梅田1丁目大阪駅前ダイヤモンド地下街",phone:"",hours:"請以官方/Google為準",site:"https://www.orihica.com/",lat:34.6997,lng:135.4975,note:"Joe Black 商務休閒主力：襯衫、Smart Slacks、西裝。",img:img("ORIHICA DIAMOR Osaka")},
{id:"lucua",day:[3,4],time:"順路",name:"LUCUA Osaka",type:"mall",area:"梅田",q:"LUCUA Osaka",address:"大阪府大阪市北区梅田3丁目1-3",phone:"",hours:"約10:30–20:30，依店鋪不同",site:"https://www.lucua.jp/",lat:34.7046,lng:135.4956,note:"男女服飾、美妝、飾品、餐廳集中。",img:img("LUCUA Osaka shopping")},
{id:"grandfront",day:[3,4],time:"順路",name:"Grand Front Osaka",type:"mall",area:"梅田",q:"Grand Front Osaka",address:"大阪府大阪市北区大深町4-1",phone:"",hours:"約11:00–21:00，依店鋪不同",site:"https://www.grandfront-osaka.jp/",lat:34.7058,lng:135.4946,note:"LaBless 所在區域，剪髮等待時家人可逛。",img:img("Grand Front Osaka")},
{id:"labless",day:[3,4],time:"剪頭髮",name:"LaBless ONE＆LaLaBless",type:"hair",area:"梅田",q:"LaBless ONE LaLaBless グランフロント大阪北館 B1F",address:"大阪府大阪市北区大深町3-1 グランフロント大阪北館 B1F",phone:"06-6485-8588",hours:"請以官方/Google為準",site:"https://www.la-bless.com/",lat:34.7064,lng:135.4949,note:"剪頭髮地址已修正：Grand Front Osaka 北館 B1F。",img:img("LaBless ONE LaLaBless Grand Front Osaka")},
{id:"shinsaibashi",day:[3],time:"晚上",name:"心齋橋 / 道頓堀",type:"shopping",area:"心齋橋",q:"Shinsaibashi Osaka",address:"大阪府大阪市中央区心斎橋筋",phone:"",hours:"依店鋪不同",site:"",lat:34.6737,lng:135.501,note:"晚上逛街、藥妝、UNIQLO/GU、道頓堀拍照。",img:img("Shinsaibashi Dotonbori Osaka")},
{id:"usj",day:[2],time:"整天",name:"Universal Studios Japan",type:"spot",area:"USJ",q:"Universal Studios Japan",address:"大阪府大阪市此花区桜島2丁目1-33",phone:"",hours:"依日期變動",site:"https://www.usj.co.jp/",lat:34.6654,lng:135.4323,note:"建議早到，任天堂整理券優先。",img:img("Universal Studios Japan Super Nintendo World")},
{id:"expo",day:[4],time:"下午",name:"萬博公園",type:"spot",area:"萬博公園",q:"Expo '70 Commemorative Park Osaka",address:"大阪府吹田市千里万博公園",phone:"",hours:"依園區公告",site:"https://www.expo70-park.jp/",lat:34.8104,lng:135.532,note:"天氣太熱或下雨可改梅田室內備案。",img:img("Expo 70 Commemorative Park Osaka")},
{id:"comentoyokohama",day:[5,6,7],time:"住宿",name:"Hotel Comento Yokohama Kannai",type:"hotel",area:"橫濱關內",q:"Hotel Comento Yokohama Kannai",address:"神奈川県横浜市中区不老町2丁目7-2",phone:"",hours:"入住依飯店規定",site:"",lat:35.4412,lng:139.6365,note:"關內住宿，去港未來/中華街都方便。",img:img("Hotel Comento Yokohama Kannai")},
{id:"cupnoodles",day:[6],time:"白天",name:"杯麵博物館",type:"spot",area:"港未來",q:"Cup Noodles Museum Yokohama",address:"神奈川県横浜市中区新港2丁目3-4",phone:"",hours:"請以官方為準",site:"https://www.cupnoodles-museum.jp/",lat:35.4557,lng:139.6389,note:"親子好玩，建議先看體驗預約。",img:img("Cup Noodles Museum Yokohama")},
{id:"markis",day:[6],time:"順路",name:"MARK IS 港未來",type:"mall",area:"港未來",q:"MARK IS Minato Mirai",address:"神奈川県横浜市西区みなとみらい3丁目5-1",phone:"",hours:"約10:00–20:00，依店鋪不同",site:"https://www.mec-markis.jp/mm/",lat:35.4579,lng:139.6328,note:"Loft、服飾、餐廳補貨點。",img:img("MARK IS Minato Mirai")},
{id:"hakkeijima",day:[7],time:"白天",name:"八景島 Sea Paradise",type:"spot",area:"八景島",q:"Yokohama Hakkeijima Sea Paradise",address:"神奈川県横浜市金沢区八景島",phone:"",hours:"依園區公告",site:"https://www.seaparadise.co.jp/",lat:35.3375,lng:139.6466,note:"景點日，交通時間要預留。",img:img("Yokohama Hakkeijima Sea Paradise")},
{id:"mimaru",day:[8,9,10,11],time:"住宿",name:"MIMARU Tokyo Kinshicho",type:"hotel",area:"錦糸町",q:"MIMARU Tokyo Kinshicho",address:"東京都墨田区江東橋4丁目11-5",phone:"",hours:"入住依飯店規定",site:"https://mimaruhotels.com/",lat:35.6961,lng:139.8157,note:"東京住宿基地，適合家庭。",img:img("MIMARU Tokyo Kinshicho")},
{id:"asakusa",day:[9],time:"上午",name:"淺草寺 / 淺草碼頭",type:"spot",area:"淺草",q:"Senso-ji Temple Asakusa Pier",address:"東京都台東区浅草",phone:"",hours:"戶外景點",site:"",lat:35.7148,lng:139.7967,note:"10:40 前到碼頭準備 Tokyo Cruise。",img:img("Asakusa Sensoji Tokyo")},
{id:"divercity",day:[9],time:"下午",name:"DiverCity Tokyo Plaza",type:"mall",area:"台場",q:"DiverCity Tokyo Plaza",address:"東京都江東区青海1丁目1-10",phone:"",hours:"約10:00–21:00，依店鋪不同",site:"https://mitsui-shopping-park.com/divercity-tokyo/",lat:35.6252,lng:139.7757,note:"鋼彈、Food Court、小孩商品。",img:img("DiverCity Tokyo Plaza Gundam")},
{id:"teamlab",day:[10],time:"上午",name:"teamLab Borderless 麻布台",type:"spot",area:"麻布台",q:"teamLab Borderless Azabudai Hills",address:"東京都港区麻布台1丁目",phone:"",hours:"依票券時間",site:"https://www.teamlab.art/",lat:35.6602,lng:139.7407,note:"熱門景點，照票券時間前往。",img:img("teamLab Borderless Azabudai Hills")},
{id:"uniqlo_ginza",day:[10],time:"下午/晚上",name:"UNIQLO Ginza",type:"shopping",area:"銀座",q:"UNIQLO Ginza",address:"東京都中央区銀座6丁目9-5",phone:"",hours:"請以Google為準",site:"https://www.uniqlo.com/jp/ja/spl/feature/store/uniqlo-ginza",lat:35.6697,lng:139.7647,note:"銀座收尾，AIRism/感動系列/女裝可補。",img:img("UNIQLO Ginza")}
];


const JOE_BLACK_STYLE = {
  "principles": [
    "衣長 72–76cm，下擺在皮帶下 3–8cm。",
    "Longline + Slim / Athletic Fit；不是緊身，是乾淨修身。",
    "正常肩線，腰身微收；抬手不露肚。",
    "看到 Oversized / Wide / Boxy / Relax / Cropped / Drop Shoulder 直接避開。"
  ],
  "items": [
    {
      "brand": "ORIHICA",
      "model": "BIZSPO® ポロシャツ・カットソー / 白T",
      "fit": "100",
      "size": "L",
      "point": "商務休閒取向，強調伸縮與活動性；比一般潮牌更不容易寬短。",
      "shop": "ORIHICA 梅田/橫濱、官方通販 / 官方/參考",
      "bad": false
    },
    {
      "brand": "nano・universe",
      "model": "Anti Soaked® ライトウェイト 5.6oz ミドルシルエットTシャツ / 白T",
      "fit": "98",
      "size": "L",
      "point": "汗染み防止、吸水加工；中等輪廓比寬版安全，台灣濕熱好用。",
      "shop": "nano・universe LUCUA / 官方通販 / 官方/參考",
      "bad": false
    },
    {
      "brand": "UNIQLO",
      "model": "SUPIMA® Cotton Crew Neck T-Shirt / 白T",
      "fit": "96",
      "size": "L",
      "point": "細緻棉感，普通版比 U 系列更乾淨；注意不要買 Oversized 版本。",
      "shop": "UNIQLO 全日本 / 官方/參考",
      "bad": false
    },
    {
      "brand": "UNIQLO",
      "model": "AIRism Cotton Crew Neck T-Shirt / 白T",
      "fit": "94",
      "size": "L",
      "point": "棉感外觀＋AIRism 快乾；作為夏天內搭很實用。",
      "shop": "UNIQLO 全日本 / 官方/參考",
      "bad": false
    },
    {
      "brand": "GLOBAL WORK",
      "model": "Air-Karu / Air 系列 Polo 或上衣 / Polo",
      "fit": "95",
      "size": "L",
      "point": "輕量、Stretch、吸水速乾、接觸冷感方向，符合台灣夏天。",
      "shop": "GLOBAL WORK LINKS UMEDA / MARK IS / 官方/參考",
      "bad": false
    },
    {
      "brand": "ORIHICA",
      "model": "THE THIRD SUITS / BIZSPO 外套線 / 外套",
      "fit": "99",
      "size": "L",
      "point": "商務休閒輪廓，配淺藍牛仔褲比正式西裝更自然。",
      "shop": "ORIHICA / 官方/參考",
      "bad": false
    },
    {
      "brand": "ORIHICA",
      "model": "Super Non-Iron / Easy Care Shirt / 襯衫",
      "fit": "97",
      "size": "L",
      "point": "不易皺、乾淨商務感；適合上班與日本旅行晚餐。",
      "shop": "ORIHICA / 官方/參考",
      "bad": false
    },
    {
      "brand": "UNITED ARROWS GLR",
      "model": "Dry Touch / Washable Jacket 類 / 外套",
      "fit": "96",
      "size": "L",
      "point": "Smart casual 強；挑短版以外的 regular jacket。",
      "shop": "LUCUA / 東京 UA / 官方/參考",
      "bad": false
    },
    {
      "brand": "BEAUTY & YOUTH",
      "model": "Basic Crew Tee / High Gauge Polo 類 / 白T/Polo",
      "fit": "95",
      "size": "L",
      "point": "質感好，但要避開 Oversize / Drop shoulder 款。",
      "shop": "LUCUA / 東京 / 官方/參考",
      "bad": false
    },
    {
      "brand": "SHIPS",
      "model": "Basic Crew Tee / 清爽針織 Polo 類 / T恤",
      "fit": "94",
      "size": "L",
      "point": "成熟俐落，Outlet 有機會撿到好價。",
      "shop": "臨空城 Outlet / SHIPS / 官方/參考",
      "bad": false
    },
    {
      "brand": "nano・universe",
      "model": "Damerino / Anti Soaked® / Easy Care 類 / 外套/T",
      "fit": "94",
      "size": "L",
      "point": "機能與成熟感兼具；挑中等輪廓，避免太軟薄。",
      "shop": "LUCUA / 官方通販 / 官方/參考",
      "bad": false
    },
    {
      "brand": "Theory",
      "model": "Precision / Structure Knit / Polo 類 / Polo/外套",
      "fit": "93",
      "size": "M-L",
      "point": "歐美修身感較強，價格高但質感好；Outlet 可看。",
      "shop": "Theory Outlet / 百貨 / 官方/參考",
      "bad": false
    },
    {
      "brand": "Banana Republic",
      "model": "Luxury Touch / Performance Polo 類 / T/Polo",
      "fit": "92",
      "size": "M-L",
      "point": "美式修身、衣長通常友善；日本店或美國網購可考慮。",
      "shop": "日本/美國網購 / 官方/參考",
      "bad": false
    },
    {
      "brand": "GLOBAL WORK",
      "model": "Air-Karu Easy Pants / 褲子",
      "fit": "92",
      "size": "L",
      "point": "輕量、快乾、好走；可當牛仔褲替代。",
      "shop": "GLOBAL WORK / 官方/參考",
      "bad": false
    },
    {
      "brand": "UNIQLO",
      "model": "AIRism Cotton Oversized T-Shirt / 避雷",
      "fit": "拒買",
      "size": "-",
      "point": "官方描述即為 oversized、dropped shoulders；完全踩到你討厭的寬短落肩。",
      "shop": "UNIQLO / 官方/參考",
      "bad": true
    },
    {
      "brand": "UNIQLO",
      "model": "U 系列 Oversized / Boxy T / 避雷",
      "fit": "拒買",
      "size": "-",
      "point": "通常偏寬、肩線下移；你會覺得像穿錯尺寸。",
      "shop": "UNIQLO / 官方/參考",
      "bad": true
    },
    {
      "brand": "GU",
      "model": "Heavy Weight / Wide / Big Tee 類 / 避雷",
      "fit": "拒買",
      "size": "-",
      "point": "多數偏潮流寬版，不符合長版窄身。",
      "shop": "GU / 官方/參考",
      "bad": true
    },
    {
      "brand": "BEAMS",
      "model": "Wide / Oversize / Drop Shoulder Tee / 避雷",
      "fit": "拒買",
      "size": "-",
      "point": "BEAMS 很多單品好看但偏寬短，必須逐件避雷。",
      "shop": "BEAMS Outlet / 官方/參考",
      "bad": true
    }
  ],
  "routes": [
    {
      "area": "梅田",
      "store": "LUCUA / LUCUA 1100",
      "brands": "BEAUTY & YOUTH、nano・universe、UA GLR",
      "mission": "找白T、Polo、輕外套",
      "note": "全部要避開 Oversize 款。"
    },
    {
      "area": "梅田",
      "store": "LINKS UMEDA",
      "brands": "GLOBAL WORK、ORIHICA",
      "mission": "找 Air Polo、BIZSPO、Easy Care 襯衫",
      "note": "最符合實用派。"
    },
    {
      "area": "梅田",
      "store": "Grand Front Osaka",
      "brands": "mont-bell、UA 系",
      "mission": "輕外套、機能單品",
      "note": "別買太登山色。"
    },
    {
      "area": "臨空城",
      "store": "Rinku Premium Outlets",
      "brands": "SHIPS、UA、BEAMS、Theory",
      "mission": "撿外套、Polo、鞋",
      "note": "BEAMS 只買合身款。"
    },
    {
      "area": "東京",
      "store": "新宿/銀座/丸之內",
      "brands": "Theory、Banana Republic、UA",
      "mission": "高質感修身單品",
      "note": "預算夠再買。"
    },
    {
      "area": "橫濱",
      "store": "MARK IS / LaLaport",
      "brands": "GLOBAL WORK、ORIHICA",
      "mission": "補貨、試穿尺寸",
      "note": "適合最後確認尺寸。"
    }
  ],
  "checks": [
    {
      "item": "衣長",
      "standard": "L 號目標 72–76 cm",
      "quick": "下擺落在皮帶下方 3–8 cm，伸手不露肚子。"
    },
    {
      "item": "胸寬",
      "standard": "不能大於身體太多",
      "quick": "拿起來像正方形就不要。"
    },
    {
      "item": "肩線",
      "standard": "肩線接近肩峰",
      "quick": "肩線掉到上臂就是落肩，不買。"
    },
    {
      "item": "袖長",
      "standard": "短袖到二頭肌中段較佳",
      "quick": "到手肘附近通常偏 Oversized。"
    },
    {
      "item": "下擺",
      "standard": "自然直落或微收",
      "quick": "下擺像帳篷往外開，不買。"
    },
    {
      "item": "材質",
      "standard": "棉＋彈性纖維、Dry、Air、Easy Care",
      "quick": "太薄軟會貼肚或沒精神；太厚重會熱。"
    },
    {
      "item": "顏色",
      "standard": "白/奶白/深藍/深灰優先",
      "quick": "鮮豔色、戶外色先避開。"
    },
    {
      "item": "試穿動作",
      "standard": "抬手、坐下、轉身",
      "quick": "三個動作都舒服且不露肚，才買。"
    }
  ]
};

if (typeof DATA !== "undefined" && DATA.items) {
  DATA.items.push(
    {id:"jb_style_integrated_orihica",name:"Joe Black｜ORIHICA BIZSPO / Easy Care",type:"fashion",role:["Joe Black"],area:["梅田","港未來"],cat:"男裝",score:100,limited:false,price:"依店鋪售價",why:"最符合長版窄身與商務休閒，優先試 L。",place:"ORIHICA / LINKS UMEDA / 橫濱",q:"ORIHICA Osaka Umeda",lat:34.6997,lng:135.4975,img:img("ORIHICA BIZSPO men"),radius:2.0},
    {id:"jb_style_integrated_nano",name:"Joe Black｜nano・universe Anti Soaked",type:"fashion",role:["Joe Black"],area:["梅田","銀座"],cat:"男裝",score:98,limited:false,price:"依店鋪售價",why:"汗染防止、吸水加工；中等輪廓比寬版安全。",place:"nano・universe LUCUA / 東京",q:"nano universe LUCUA Osaka",lat:34.7046,lng:135.4956,img:img("nano universe Anti Soaked t shirt"),radius:2.0},
    {id:"jb_style_integrated_avoid",name:"Joe Black｜避雷 Oversized / Boxy / Drop Shoulder",type:"fashion",role:["Joe Black"],area:["梅田","銀座","台場","錦糸町"],cat:"男裝",score:90,limited:false,price:"拒買",why:"寬短、落肩、短版會破壞比例；看到這些字眼直接跳過。",place:"所有服飾店",q:"mens oversized t shirt avoid",lat:34.7046,lng:135.4956,img:img("oversized boxy drop shoulder t shirt avoid"),radius:5.0}
  );
}
