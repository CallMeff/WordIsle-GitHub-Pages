// Original supplementary vocabulary, sorted into grade and semester themes.
(() => {
 const themes = [
  ["1a","问候与礼貌","hello=你好;hi=嗨;good morning=早上好;good afternoon=下午好;goodbye=再见;please=请;thanks=谢谢;sorry=对不起;yes=是;no=不;welcome=欢迎;bye=再见（口语）"],
  ["1a","教室与文具","pencil=铅笔;book=书;bag=书包;desk=书桌;eraser=橡皮;ruler=尺子;pen=钢笔;paper=纸;box=盒子;board=黑板;chair=椅子;crayon=蜡笔;school=学校"],
  ["1a","数字与颜色","one=一;two=二;three=三;four=四;five=五;six=六;seven=七;eight=八;nine=九;ten=十;red=红色;blue=蓝色;yellow=黄色;green=绿色;pink=粉色;white=白色"],
  ["1a","身体和动作","head=头;face=脸;eye=眼睛;ear=耳朵;nose=鼻子;mouth=嘴;hand=手;arm=胳膊;leg=腿;foot=脚;sit=坐;stand=站"],
  ["1b","我的家人","mother=妈妈;father=爸爸;sister=姐姐或妹妹;brother=哥哥或弟弟;grandma=奶奶或外婆;grandpa=爷爷或外公;baby=婴儿;family=家人;mom=妈妈（口语）;dad=爸爸（口语）;girl=女孩;boy=男孩"],
  ["1b","游乐角","ball=球;kite=风筝;doll=玩偶;car=小汽车;train=火车;boat=船;robot=机器人;drum=鼓;toy=玩具;plane=飞机;teddy=泰迪熊;block=积木"],
  ["1b","小动物","cat=猫;dog=狗;bird=小鸟;fish=鱼;duck=鸭子;pig=猪;cow=奶牛;hen=母鸡;rabbit=兔子;frog=青蛙;panda=熊猫;monkey=猴子"],
  ["1b","点心与饮料","apple=苹果;pear=梨;banana=香蕉;orange=橙子;milk=牛奶;water=水;juice=果汁;bread=面包;cake=蛋糕;egg=鸡蛋;rice=米饭"],
  ["2a","学校的一天","teacher=老师;student=学生;friend=朋友;classroom=教室;door=门;window=窗户;floor=地板;wall=墙壁;clock=钟;bell=铃;locker=储物柜;homework=家庭作业"],
  ["2a","游戏与动作","run=跑;jump=跳;swim=游泳;dance=跳舞;clap=拍手;sing=唱歌;skip=跳绳;throw=投掷;catch=接住;kick=踢;hop=单脚跳;walk=走"],
  ["2a","衣服搭配","coat=外套;shirt=衬衫;skirt=半身裙;dress=连衣裙;hat=帽子;shoes=鞋;socks=袜子;shorts=短裤;pants=长裤;gloves=手套;scarf=围巾;uniform=制服"],
  ["2a","好吃的水果","grape=葡萄;watermelon=西瓜;peach=桃子;strawberry=草莓;lemon=柠檬;pineapple=菠萝;mango=芒果;cherry=樱桃;plum=李子;blueberry=蓝莓;melon=甜瓜;fruit=水果"],
  ["2b","家里的房间","kitchen=厨房;bedroom=卧室;bathroom=浴室;living room=起居室;bed=床;sofa=沙发;table=桌子;lamp=台灯;mirror=镜子;shelf=架子;fridge=冰箱;cupboard=橱柜"],
  ["2b","公园与方位","park=公园;tree=树;flower=花;grass=草;pond=池塘;bench=长椅;slide=滑梯;swing=秋千;under=在下方;behind=在后面;next to=在旁边;between=在两者之间"],
  ["2b","简单的天气","sun=太阳;cloud=云;rain=雨;snow=雪;wind=风;hot=热的;cold=冷的;warm=暖和的;cool=凉爽的;wet=湿的;dry=干的;umbrella=雨伞"],
  ["2b","街道与出行","bus=公共汽车;bike=自行车;truck=卡车;taxi=出租车;street=街道;bridge=桥;road=道路;stop=停;go=走;left=左边;right=右边;home=家"],
  ["3a","认识新朋友","hello=你好;classmate=同班同学;friend=朋友;name=名字;meet=认识;listen=听;look=看;help=帮助;share=分享;smile=微笑;kind=友善的;together=一起"],
  ["3a","不同的家庭","mother=母亲;father=父亲;parents=父母;grandmother=祖母;grandfather=祖父;sister=姐妹;brother=兄弟;aunt=阿姨;uncle=叔叔;cousin=表亲;photo=照片;family=家庭"],
  ["3a","有趣的动物","bear=熊;tiger=老虎;lion=狮子;elephant=大象;giraffe=长颈鹿;zebra=斑马;snake=蛇;turtle=乌龟;sheep=绵羊;goat=山羊;horse=马;whale=鲸"],
  ["3a","植物和颜色","seed=种子;leaf=叶子;root=根;stem=茎;soil=土壤;plant=植物;flower=花;brown=棕色;black=黑色;purple=紫色;gray=灰色;colorful=五彩缤纷的"],
  ["3a","生活中的数字","eleven=十一;twelve=十二;thirteen=十三;fourteen=十四;fifteen=十五;sixteen=十六;seventeen=十七;eighteen=十八;nineteen=十九;twenty=二十;count=数数;how many=多少个"],
  ["3b","位置与收纳","in=在里面;on=在上面;under=在下面;behind=在后面;near=在附近;beside=在旁边;front=前面;bottom=底部;top=顶部;drawer=抽屉;basket=篮子;bag=包"],
  ["3b","日常饮食","breakfast=早餐;lunch=午餐;dinner=晚餐;bread=面包;noodles=面条;rice=米饭;soup=汤;salad=沙拉;milk=牛奶;tea=茶;hungry=饿的;thirsty=渴的"],
  ["3b","兴趣与特长","draw=画;paint=用颜料画;read=阅读;write=写;play=玩;sport=运动;music=音乐;story=故事;picture=图画;game=游戏;skate=滑冰;soccer=足球"],
  ["3b","认识地方","China=中国;Canada=加拿大;Australia=澳大利亚;the UK=英国;the USA=美国;city=城市;town=城镇;country=国家;map=地图;village=村庄;river=河流;lake=湖泊"],
  ["4a","校园里的地方","library=图书馆;gym=体育馆;playground=操场;office=办公室;hall=大厅;building=建筑;garden=花园;stairs=楼梯;upstairs=在楼上;downstairs=在楼下;classroom=教室;computer room=电脑教室"],
  ["4a","人物与外貌","tall=高的;short=矮的;strong=强壮的;thin=瘦的;young=年轻的;old=年长的;quiet=安静的;friendly=友好的;funny=有趣的;glasses=眼镜;hair=头发;curly=卷曲的"],
  ["4a","职业与工作","doctor=医生;nurse=护士;driver=司机;cook=厨师;farmer=农民;worker=工人;pilot=飞行员;artist=艺术家;dentist=牙医;firefighter=消防员;police officer=警察;job=工作"],
  ["4a","餐厅与餐具","bowl=碗;plate=盘子;fork=叉子;knife=餐刀;spoon=勺子;chopsticks=筷子;cup=杯子;menu=菜单;order=点餐;chicken=鸡肉;beef=牛肉;vegetables=蔬菜"],
  ["4b","时间与课程","morning=早晨;noon=中午;evening=傍晚;night=夜晚;early=早的;late=晚的;o'clock=整点;half=一半;English=英语;math=数学;science=科学;PE=体育"],
  ["4b","看天气选活动","sunny=晴朗的;cloudy=多云的;rainy=多雨的;windy=有风的;snowy=下雪的;storm=暴风雨;weather=天气;outside=在户外;inside=在室内;temperature=气温;degree=度;forecast=预报"],
  ["4b","农场与作物","carrot=胡萝卜;potato=马铃薯;tomato=西红柿;corn=玉米;bean=豆;onion=洋葱;lettuce=生菜;field=田地;farm=农场;grow=生长;pick=采摘;feed=喂养"],
  ["4b","购物与尺寸","size=尺寸;small=小的;large=大的;medium=中号;cheap=便宜的;expensive=昂贵的;price=价格;money=钱;sale=特卖;try on=试穿;pair=一双;change=找零"],
  ["5a","星期与频率","Monday=星期一;Tuesday=星期二;Wednesday=星期三;Thursday=星期四;Friday=星期五;Saturday=星期六;Sunday=星期日;weekday=工作日;weekend=周末;always=总是;often=经常;sometimes=有时;usually=通常;never=从不"],
  ["5a","健康与感受","healthy=健康的;fresh=新鲜的;sweet=甜的;salty=咸的;spicy=辣的;delicious=美味的;meal=一餐;snack=零食;energy=精力;tired=疲倦的;exercise=锻炼;rest=休息"],
  ["5a","能力与表演","practice=练习;perform=表演;show=演出;stage=舞台;guitar=吉他;piano=钢琴;violin=小提琴;program=节目;singing=唱歌;dancing=跳舞;juggling=玩杂耍;audience=观众"],
  ["5a","家乡与自然","mountain=山;hill=小山;forest=森林;path=小路;valley=山谷;waterfall=瀑布;lake=湖泊;island=岛屿;bridge=桥;village=村庄;nature=自然;landscape=风景"],
  ["5b","月份与日期","January=一月;February=二月;March=三月;April=四月;May=五月;June=六月;July=七月;August=八月;September=九月;October=十月;November=十一月;December=十二月;first=第一;second=第二;third=第三;date=日期"],
  ["5b","四季活动","spring=春季;summer=夏季;autumn=秋季;winter=冬季;season=季节;flower=花;leaf=树叶;camp=露营;picnic=野餐;ski=滑雪;hike=徒步;harvest=收获"],
  ["5b","正在发生的事","rowing=正在划船;fishing=正在钓鱼;reading=正在读书;skating=正在滑冰;painting=正在画画;watching=正在观看;cleaning=正在打扫;cooking=正在做饭;playing=正在玩;waiting=正在等待;looking=正在看;writing=正在写"],
  ["5b","规则与物品归属","mine=我的;yours=你的;his=他的;hers=她的;ours=我们的;theirs=他们的;whose=谁的;quietly=轻声地;careful=小心的;line=队列;rule=规则;permission=许可"],
  ["6a","问路与交通","museum=博物馆;station=车站;hospital=医院;cinema=电影院;crossing=十字路口;traffic light=红绿灯;subway=地铁;platform=站台;straight=径直;turn=转弯;direction=方向;entrance=入口"],
  ["6a","计划与旅行","plan=计划;trip=旅行;ticket=票;luggage=行李;suitcase=手提箱;passport=护照;journey=旅程;hotel=旅馆;reserve=预订;pack=打包;arrive=到达;depart=出发"],
  ["6a","职业和兴趣","scientist=科学家;engineer=工程师;reporter=记者;coach=教练;photographer=摄影师;mechanic=机械师;designer=设计师;inventor=发明家;career=职业;hobby=业余爱好;collect=收集;volunteer=志愿者"],
  ["6a","情绪与建议","worried=担心的;excited=兴奋的;angry=生气的;proud=自豪的;nervous=紧张的;upset=心烦的;relaxed=放松的;advice=建议;breathe=呼吸;calm=镇静的;problem=问题;solution=解决办法"],
  ["6a","太空与能源","planet=行星;Earth=地球;moon=月球;orbit=轨道;rocket=火箭;astronaut=宇航员;gravity=重力;spacecraft=航天器;energy=能量;electricity=电;solar=太阳能的;battery=电池;fuel=燃料;light=光"],
  ["6b","测量和比较","taller=更高的;shorter=更短的;heavier=更重的;lighter=更轻的;longer=更长的;faster=更快的;slower=更慢的;older=年纪更大的;younger=年纪更小的;length=长度;height=高度;weight=重量"],
  ["6b","讲述假期经历","went=去了;saw=看见了;took=拿了;bought=买了;ate=吃了;found=找到了;made=制作了;had=拥有过;swam=游过泳;wrote=写了;gave=给了;lost=弄丢了"],
  ["6b","健康生活与环保","recycle=回收利用;reuse=重复使用;protect=保护;reduce=减少;pollution=污染;plastic=塑料;environment=环境;garbage=垃圾;balance=平衡;diet=饮食;habit=习惯;nutrient=营养素"],
  ["6b","变化和告别","before=以前;after=以后;change=变化;past=过去;future=未来;memory=回忆;primary school=小学;middle school=中学;graduation=毕业;farewell=告别;goal=目标;improve=改进"]
 ];
 const books=new Map();
 for(const [book,name,list] of themes){
  const grade=Number(book[0]),semester=book[1],term=semester==='a'?'上册':'下册';
  const entries=books.get(book)||[];
  const words=list.split(';').map(pair=>{
   const [en,zh]=pair.split('=');
   return {en,zh};
  });
  entries.push({id:'themes-'+book+'-'+(entries.length+1),grade,semester,term,name,words});
  books.set(book,entries);
 }
 window.IslePracticeBooks=Object.fromEntries(books);
 const [friends,families,animals,plants,numbers]=books.get('3a');
 const colors=books.get('1a')[2].words.slice(10);
 const unitTopics=[
  ['pep-3a-1',friends.words],['pep-3a-2',families.words],['pep-3a-3',animals.words],
  ['fltrp-3a-1',friends.words],['yilin-3a-1',friends.words]
 ];
 const uniqueWords=words=>Array.from(new Map(words.map(word=>[word.en.toLowerCase(),word])).values());
 for(const [id,words] of unitTopics){
  const deck=window.IsleTextbookUnits.find(entry=>entry.id===id);
  deck.words=uniqueWords([...words,...deck.words]);
 }
 const pepGradeThreeUnits=[
  [4,'Plants around us','植物观察',plants.words.slice(0,7)],
  [5,'The colourful world','颜色描述',[...colors,...plants.words.slice(7)]],
  [6,'Useful numbers','数字与数量',numbers.words]
 ];
 for(const [unit,name,skill,words] of pepGradeThreeUnits){
  window.IsleTextbookUnits.push({id:'pep-3a-'+unit,edition:'pep',grade:3,semester:'a',term:'上册',unit,name,skill,words});
 }
 const w=(book,index)=>books.get(book)[index].words;
 const pepUnitPrograms={
  '3b':[
   ['结识新朋友',friends.words],
   ['表达自己',[...w('1a',3),...w('4a',1).slice(0,5)]],
   ['学习用品与感官',w('1a',1)],
   ['健康饮食',[...w('3b',1),...w('1b',3)]],
   ['再利用旧玩具',[...w('1b',1),...w('3b',0)]],
   ['生活里的数字',[...w('1a',2).slice(0,10),...numbers.words]]
  ],
  '4a':[
   ['在家帮忙',[...w('2b',0),...w('5b',2).slice(4,10)]],
   ['介绍朋友',[...w('4a',1),...friends.words.slice(6)]],
   ['我们的生活场所',[...w('3b',3),...w('2b',1)]],
   ['服务社区',w('4a',2)],
   ['天气与生活',w('4b',1)],
   ['季节与着装',[...w('2a',2),...w('5b',1).slice(0,5)]]
  ],
  '4b':[
   ['课堂规则',[...w('2a',0),...w('5b',3).slice(7)]],
   ['家庭规则',[...w('2b',0),...w('5b',2).slice(6,10)]],
   ['上学的时间',w('4b',0)],
   ['外出购物',[...w('4b',3),...w('2a',2)]],
   ['农场与生活',[...w('4b',2),...w('1b',2)]],
   ['从农场到餐桌',[...w('4b',2),...w('4a',3)]]
  ],
  '5a':[
   ['不同的朋友',[...w('4a',1),...friends.words.slice(6)]],
   ['表达感受',w('6a',3)],
   ['学习与休闲',[...w('5a',0),...w('3b',2)]],
   ['健康习惯',[...w('5a',1),...w('6b',2).slice(8)]],
   ['饮食与食物',[...w('5a',1),...w('4a',3).slice(8)]],
   ['自然与我们',w('5a',3)]
  ],
  '5b':[
   ['遵守规则',w('5b',3)],
   ['我们的社区',[...w('6a',0),...w('2b',1).slice(0,8)]],
   ['四季生活',[...w('5b',0),...w('5b',1)]],
   ['我的家乡',[...w('5a',3),...w('3b',3).slice(5)]],
   ['出行方式',[...w('6a',0),...w('2b',3)]],
   ['制订旅行计划',w('6a',1)]
  ],
  '6a':[
   ['探索有趣的地方',[...w('5a',3),...w('6b',1).slice(0,8)]],
   ['相聚与活动',[...w('5a',2),...w('3b',1).slice(0,5)]],
   ['健康生活',[...w('5a',1),...w('4a',2).slice(0,2)]],
   ['管理零用钱',w('4b',3)],
   ['探索太空',w('6a',4).slice(0,8)],
   ['能源、自然与生活',[...w('6a',4).slice(8),...w('6b',2).slice(0,8)]]
  ]
 };
 for(const [book,units] of Object.entries(pepUnitPrograms)){
  const {grade,semester,term}=books.get(book)[0];
  units.forEach(([name,words],index)=>{
   const unit=index+1;
   window.IsleTextbookUnits.push({
    id:'pep-'+book+'-'+unit,edition:'pep',grade,semester,term,unit,name,skill:'单元主题配套词汇',words:uniqueWords(words)
   });
  });
 }
 for(const [edition,units] of [
  ['fltrp',[
   ['我的学习用品',w('1a',1)],['五彩的世界',w('1a',2).slice(10).concat(plants.words.slice(7))],
   ['趣味数字',numbers.words],['我们的家人',families.words],['温暖的家',w('2b',0)]
  ]],
  ['yilin',[
   ['问名字',friends.words],['确认身份',friends.words],['介绍朋友',friends.words],
   ['介绍妈妈',families.words],['认识祖辈',families.words],['生日祝福',w('1b',3)],['我能帮你',w('2a',1)]
  ]]
 ]){
  units.forEach(([name,words],index)=>{
   const unit=index+2;
   window.IsleTextbookUnits.push({
    id:edition+'-3a-'+unit,edition,grade:3,semester:'a',term:'上册',unit,name,skill:'单元主题配套词汇',words:uniqueWords(words)
   });
  });
 }
 // Attach independent practice to each available book. Keep textbook unit identifiers stable.
 for(const deck of window.IsleTextbookUnits)deck.semester||='a';
 const all=[];
 for(const edition of window.IsleEditions){
  for(const [book,themes] of books){
   const {grade,semester,term}=themes[0];
   if(grade<(edition.minGrade||1))continue;
   const units=window.IsleTextbookUnits.filter(d=>d.edition===edition.id&&d.grade===grade&&d.semester===semester);
   const original=window.IsleCurriculum.filter(d=>d.grade===grade)[semester==='a'?0:1];
   const practice=[...themes,original].filter(Boolean).map(d=>({
    ...d,id:edition.id+'-'+book+'-'+d.id,edition:edition.id,grade,semester,term,topic:true
   }));
   const words=uniqueWords([...practice.flatMap(d=>d.words),...units.flatMap(d=>d.words)]);
   all.push(...units,...practice,{
    id:edition.id+'-'+book+'-review',edition:edition.id,grade,semester,term,name:'整册混合练习',reviewBook:true,words
   });
  }
 }
 window.IsleBookDecks=all;
 const bookQuestions=[
  ["1a","打招呼","Good ___! The first class starts at eight.","morning|night|bye","morning 表示早晨。第一次见面可以说 Good morning."],
  ["1a","数一数","One, two, ___.","three|six|ten","three 排在 two 后面。"],
  ["1b","介绍家人","This is my ___. She is my mom's mom.","grandma|grandpa|brother","mom 的妈妈是 grandma。"],
  ["1b","饮食请求","Milk, ___!","please|goodbye|no","please 让请求更有礼貌。"],
  ["2a","描述能力","I can ___ over the rope.","jump|jumping|jumps","can 后面用动词原形 jump。"],
  ["2a","物品数量","I have two ___.","hats|hat|a hat","two 后面的可数名词用复数。"],
  ["2b","描述方位","The ball is ___ the bed. Look down!","under|on|over","under 表示在某物下方。"],
  ["2b","感受与天气","It's very ___ today. Please put on your coat.","cold|hot|dry","穿上外套提示天气冷。"],
  ["3a","物主限定词","I'm Mei. This is ___ pencil.","my|I|me","my 放在名词前，表示我的。"],
  ["3a","指示代词","___ are my shoes here by the door.","These|This|It","指身边的多个物品可以用 These。"],
  ["3b","喜好问答","___ you like pears? Yes, I do.","Do|Are|Is","用 Do you like… 来问对方的喜好。"],
  ["3b","不可数的饮品","Can I have ___ water?","some|a|two","water 一般是不可数名词，可用 some。"],
  ["4a","介绍场所","There ___ two clocks in our classroom.","are|is|am","two clocks 是复数，因此用 There are。"],
  ["4a","行为与人物","My aunt ___ at the hospital every Monday.","works|work|working","主语 my aunt 是第三人称单数，一般现在时用 works。"],
  ["4b","时间提问","What ___ is it? It's half past three.","time|color|day","half past three 是三点半，回答的是具体时间。"],
  ["4b","礼貌询价","How ___ are these gloves? They're ten dollars.","much|many|long","问价格用 How much。"],
  ["5a","习惯与频率","I ___ take the bus to school. I only walk on Fridays.","usually|never|yesterday","从周五才走路可推知通常坐公交。"],
  ["5a","疑问词","___ do you play soccer? After school.","When|Who|Which","After school 表示时间，用 When 提问。"],
  ["5b","现在进行时","The children ___ reading in the library now.","are|is|do","children 是复数，现在进行时用 are reading。"],
  ["5b","物品归属","That's my bag. It is ___.","mine|my|me","mine 可以单独指代自己的物品。"],
  ["6a","问路","How can I get ___ the museum?","to|on|from","get to 加地点表示到达。"],
  ["6a","表达将来","We're going to ___ a model plane this weekend.","make|made|making","be going to 后面用动词原形 make。"],
  ["6b","形容词比较级","My suitcase is ___ than yours. Yours is easy to lift.","heavier|heavy|heaviest","than 提示使用形容词比较级。"],
  ["6b","一般过去时","Did you ___ a map on your trip?","buy|bought|buying","疑问句已有 Did，后面用动词原形 buy。"]
 ];
 for(const [book,name,stem,options,note] of bookQuestions){
  const opts=options.split('|');
  window.IsleGradeQuestions.push({
   grade:Number(book[0]),semester:book[1],name,stem,opts,note,rule:'',word:{en:opts[0],zh:name}
  });
 }
})();
