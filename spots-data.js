/**
 * 赛里木湖各景点完整数据
 * 坐标基于环湖实际地理位置（WGS84）
 * 内容参考公开旅游攻略整理
 */
const SPOTS_DATA = {
  'east-gate': {
    id: 'east-gate', name: '东门', nameEn: 'EAST GATE', tag: '入口',
    lat: 44.6018, lng: 81.4180,
    crowd: 'high', crowdLabel: '区域拥挤', waitMin: 15, parking: '92% 满',
    desc: '赛里木湖主入口，含游客中心、票务、观光车换乘与行李寄存，逆时针环湖常规起点。',
    image: 'images/spots/east-gate.png',
    detail: {
      intro: '东门是赛里木湖景区最核心入口，2020年后完成智慧化升级，可在此领取导览图、租赁讲解器、购买区间车票。',
      history: '历史上赛湖东岸为丝绸之路北道支线途经区域，现代东门于2018年改扩建成为综合服务中心。',
      openTime: '08:00–22:00（旺季）', duration: '30分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '东门广场全景', tip: '上午顺光，可拍雪山与湖面对比', bestTime: '09:00–10:00' },
      { name: '游客中心玻璃幕墙', tip: '低角度仰拍，突出现代建筑与湖景', bestTime: '全天' },
    ],
    foods: [
      { name: '高白鲑鱼宴', shop: '湖鲜坊（东门内）', price: '¥88起', desc: '赛湖特产冷水鱼，清蒸最佳' },
      { name: '新疆烤包子', shop: '东门美食街', price: '¥6/个', desc: '游览前快速补给' },
    ],
    traffic: { road: '缓行', ringRoad: '东门段车流量大', suggest: '建议09:00前入园或改走北门' },
    nav: { fromGate: '0 km', nextSpot: '月亮湾', nextDist: '2.1 km', nextTime: '5 分钟' },
  },

  'moon-bay': {
    id: 'moon-bay', name: '月亮湾', nameEn: 'MOON BAY', tag: '核心景点',
    lat: 44.5995, lng: 81.4080,
    crowd: 'high', crowdLabel: '区域拥挤', waitMin: 20, parking: '85% 满',
    desc: '东门入园首站，湖岸呈新月形，清晨薄雾与倒影是经典拍摄题材。',
    image: 'images/spots/moon-bay.png',
    detail: {
      intro: '月亮湾因湖湾弧度似弯月得名，是赛里木湖东岸最具代表性的湖湾景观，设有木栈道与观景平台。',
      history: '清代称此地为「净海东湾」，近代因摄影传播成为赛湖第一网红打卡点。',
      openTime: '全天', duration: '30–40分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '月亮湾木栈道', tip: '清晨6:30–8:00薄雾倒影最佳', bestTime: '06:30–08:00' },
      { name: 'S形湖湾全景', tip: '观景台最高处广角俯拍', bestTime: '17:00–19:00' },
    ],
    foods: [
      { name: '奶茶+馕', shop: '月亮湾驿站', price: '¥25/套', desc: '哈萨克风味简餐' },
      { name: '烤肠玉米', shop: '栈道小摊', price: '¥10起', desc: '便携热食' },
    ],
    traffic: { road: '拥堵', ringRoad: '旅行团集中时段09:00–11:00', suggest: '建议开门即到，避开大巴高峰' },
    nav: { fromGate: '2.1 km', nextSpot: '三台草原', nextDist: '4.8 km', nextTime: '12 分钟' },
  },

  'flower-sea': {
    id: 'flower-sea', name: '三台草原', nameEn: 'SANTAI GRASSLAND', tag: '自然',
    lat: 44.6080, lng: 81.3920,
    crowd: 'low', crowdLabel: '客流舒适', waitMin: 0, parking: '45% 满',
    desc: '春末夏初野花遍地，牛羊散布，是赛湖观赏日落与草原花海的核心区域。',
    image: 'images/spots/flower-sea.png',
    detail: {
      intro: '三台草原（三台海子）是赛里木湖北岸高山草甸，6–7月金莲花、紫花苜蓿盛开，可沿栈道深入草原腹地。',
      history: '「三台」源于清代在此设立的三处驿站台站，哈萨克牧民世代在此放牧。',
      openTime: '全天', duration: '1–1.5小时', ticket: '含在景区门票内',
    },
    photos: [
      { name: '草原花海与赛湖', tip: '6–7月花期，低机位拍前景野花+背景湖面', bestTime: '10:00–12:00' },
      { name: '三台草原日落', tip: '西向拍摄，湖面渐变为粉紫色', bestTime: '19:00–21:00' },
      { name: '牛羊与雪山', tip: '长焦压缩雪山与牧场景', bestTime: '16:00–18:00' },
    ],
    foods: [
      { name: '哈萨克手抓肉', shop: '三台草原牧家乐', price: '¥88/份', desc: '现煮羊肉，配奶茶' },
      { name: '奶皮子', shop: '草原毡房', price: '¥35/份', desc: '本地牧区特产' },
      { name: '包尔萨克', shop: '三台驿站', price: '¥28/份', desc: '现炸哈萨克小油饼' },
    ],
    traffic: { road: '畅通', ringRoad: '北岸路段车流较少', suggest: '当前适宜停留，推荐作为避峰站点' },
    nav: { fromGate: '6.9 km', nextSpot: '点将台', nextDist: '5.2 km', nextTime: '13 分钟' },
  },

  'point-general': {
    id: 'point-general', name: '点将台', nameEn: 'POINT GENERAL', tag: '历史',
    lat: 44.6020, lng: 81.3780,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 5, parking: '60% 满',
    desc: '相传成吉思汗西征点将处，270°环湖视野，经幡与湖景相映。',
    image: 'images/spots/point-general.png',
    detail: {
      intro: '点将台为环湖中段制高点，登台可俯瞰赛里木湖主体湖面与远处雪山，设有观景木栈道。',
      history: '相传1219年成吉思汗西征花剌子模时曾在此检阅蒙古铁骑，现存纪念性景观与经幡阵。',
      openTime: '全天', duration: '40–45分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '点将台俯瞰赛湖', tip: '正午水色饱和度最高，适合全景', bestTime: '11:00–14:00' },
      { name: '经幡与湖景', tip: '以经幡为前景框架构图', bestTime: '16:00–18:00' },
    ],
    foods: [
      { name: '酸奶疙瘩', shop: '点将台小卖部', price: '¥15/袋', desc: '解腻开胃' },
      { name: '热水简餐', shop: '观景台休息区', price: '¥30起', desc: '方便面/热饮' },
    ],
    traffic: { road: '缓行', ringRoad: '中段停车区偶发排队', suggest: '下午16:00后人流回落' },
    nav: { fromGate: '12.1 km', nextSpot: '亲水滩', nextDist: '3.8 km', nextTime: '10 分钟' },
  },

  'qinshui': {
    id: 'qinshui', name: '亲水滩', nameEn: 'WATERSIDE BEACH', tag: '互动',
    lat: 44.5980, lng: 81.3650,
    crowd: 'high', crowdLabel: '区域拥挤', waitMin: 15, parking: '88% 满',
    desc: '白色卵石浅滩，可近距离观湖、喂天鹅，夏季亲子亲水热门。',
    image: 'images/spots/qinshui.png',
    detail: {
      intro: '亲水滩是赛湖西岸最接近湖面的区域，水浅清澈，设有平缓临水步道，冬季可见疣鼻天鹅。',
      history: '经生态整治保留自然卵石岸线，是赛湖「人湖和谐」示范段。',
      openTime: '全天', duration: '30–50分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '卵石浅滩倒影', tip: '下午顺光，低角度拍水面倒影', bestTime: '14:00–16:00' },
      { name: '天鹅特写', tip: '携带面包/馒头，200mm以上长焦', bestTime: '09:00–11:00' },
    ],
    foods: [
      { name: '湖鱼烤串', shop: '亲水滩烧烤区', price: '¥12/串', desc: '高白鲑或湖鱼串' },
      { name: '马奶子', shop: '滩边冷饮摊', price: '¥15/杯', desc: '本地发酵乳饮' },
    ],
    traffic: { road: '拥堵', ringRoad: '西岸停车紧张', suggest: '周末建议跳过或09:00前到达' },
    nav: { fromGate: '15.9 km', nextSpot: '克勒涌珠', nextDist: '2.5 km', nextTime: '7 分钟' },
  },

  'keliyongzhu': {
    id: 'keliyongzhu', name: '克勒涌珠', nameEn: 'KELIYONGZHU SPRING', tag: '自然',
    lat: 44.5880, lng: 81.3580,
    crowd: 'low', crowdLabel: '客流舒适', waitMin: 0, parking: '38% 满',
    desc: '四季不冻泉眼，气泡涌出如珍珠，银月堤可拍「站在湖心」。',
    image: 'images/spots/keliyongzhu.png',
    detail: {
      intro: '克勒涌珠为湖底冷泉群，泉水汇入赛湖形成独特涌泡景观，哈萨克语意为「珍珠泉」。',
      history: '此地为赛湖著名地质奇观，冬季亦不冻，吸引大量水鸟栖息。',
      openTime: '全天', duration: '40分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '银月堤木栈道', tip: '无人机/高机位拍人站在湖心延伸堤', bestTime: '10:00–15:00' },
      { name: '气泡特写', tip: '偏振镜消除反光，拍水下气泡', bestTime: '11:00–14:00' },
    ],
    foods: [
      { name: '冷水鱼快餐', shop: '克勒涌珠餐厅', price: '¥68/份', desc: '高白鲑简餐' },
    ],
    traffic: { road: '畅通', ringRoad: '西南岸车流低', suggest: '推荐避峰首选之一' },
    nav: { fromGate: '18.4 km', nextSpot: '西海草原', nextDist: '3.0 km', nextTime: '8 分钟' },
  },

  'west-grass': {
    id: 'west-grass', name: '西海草原', nameEn: 'WEST SEA GRASSLAND', tag: '自然',
    lat: 44.5820, lng: 81.3620,
    crowd: 'low', crowdLabel: '客流舒适', waitMin: 0, parking: '35% 满',
    desc: '6–7月金莲花铺满草甸，区间车不到的小众核心，日落绝佳。',
    image: 'images/spots/west-grass.png',
    detail: {
      intro: '西海草原位于赛湖西南岸，需自驾或步行进入，是赛湖野花最密集的区域之一。',
      history: '历史上为丝绸之路北道驿站牧场，现存哈萨克牧业文化。',
      openTime: '全天', duration: '1–1.5小时', ticket: '含在景区门票内',
    },
    photos: [
      { name: '金莲花与湖面', tip: '6–7月花期，微距+广角组合', bestTime: '10:00–12:00' },
      { name: '西海草原日落', tip: '19:30粉紫湖面，三脚架长曝', bestTime: '19:00–21:00' },
    ],
    foods: [
      { name: '毡房奶茶', shop: '西海牧家乐', price: '¥20/壶', desc: '传统砖茶+奶' },
      { name: '骑马体验套餐', shop: '草原驿站', price: '¥80/次', desc: '含简餐' },
    ],
    traffic: { road: '畅通', ringRoad: '小众路段几乎无堵', suggest: '日落时段提前1小时占位' },
    nav: { fromGate: '21.4 km', nextSpot: '天鹅乐水', nextDist: '2.2 km', nextTime: '6 分钟' },
  },

  'swan': {
    id: 'swan', name: '天鹅乐水', nameEn: 'SWAN BAY', tag: '生态',
    lat: 44.5800, lng: 81.3750,
    crowd: 'low', crowdLabel: '客流舒适', waitMin: 0, parking: '42% 满',
    desc: '冬季天鹅越冬核心区域，工作人员晨间投喂，可近距离观鸟。',
    image: 'images/spots/swan.png',
    detail: {
      intro: '天鹅乐水是赛里木湖最重要的水鸟栖息地，11月至次年3月可见成群疣鼻天鹅与大天鹅。',
      history: '赛湖为新疆最大天鹅越冬地之一，1990年代起建立保护监测机制。',
      openTime: '全天', duration: '1小时', ticket: '含在景区门票内',
    },
    photos: [
      { name: '天鹅群与雪山', tip: '日出前30分钟到达，晨雾+天鹅', bestTime: '06:30–08:00' },
      { name: '投喂互动', tip: '保持安全距离，400mm以上长焦', bestTime: '09:00–10:00' },
    ],
    foods: [
      { name: '热豆浆馕', shop: '天鹅乐水驿站', price: '¥18/套', desc: '冬季观鸟保暖' },
    ],
    traffic: { road: '畅通', ringRoad: '南岸车少', suggest: '观鸟请保持安静，勿惊扰水鸟' },
    nav: { fromGate: '23.6 km', nextSpot: '松树头', nextDist: '4.5 km', nextTime: '11 分钟' },
  },

  'kesongtou': {
    id: 'kesongtou', name: '松树头', nameEn: 'PINE HEAD', tag: '观景',
    lat: 44.5760, lng: 81.3950,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 8, parking: '70% 满',
    desc: '短栈道登顶，赛湖与果子沟大桥同框的经典机位，环湖收官必到。',
    image: 'images/spots/kesongtou.png',
    detail: {
      intro: '松树头因岸畔雪岭云杉得名，登顶观景台可360°俯瞰赛湖，是摄影圈公认的「赛湖第一机位」。',
      history: '「松树头」名称沿用当地牧民传统叫法，2015年修建木栈道后对外开放。',
      openTime: '全天', duration: '40–50分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '赛湖+果子沟大桥同框', tip: '登顶最高平台，广角16-35mm', bestTime: '16:00–18:00' },
      { name: '蓝色湖面渐变', tip: '侧光拍湖水色带分层', bestTime: '15:00–17:00' },
    ],
    foods: [
      { name: '简餐热食', shop: '松树头休息站', price: '¥35起', desc: '抓饭/拌面' },
    ],
    traffic: { road: '缓行', ringRoad: '南门方向下午车流增', suggest: '日落前1小时停车位紧张' },
    nav: { fromGate: '28.1 km', nextSpot: '南门', nextDist: '2.0 km', nextTime: '5 分钟' },
  },

  'lighthouse': {
    id: 'lighthouse', name: '灯塔', nameEn: 'LIGHTHOUSE', tag: '拍照',
    lat: 44.5790, lng: 81.3680,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 5, parking: '55% 满',
    desc: '白色灯塔与蓝色湖水对比强烈，婚纱摄影与网红打卡热门。',
    image: 'images/spots/lighthouse.png',
    detail: {
      intro: '赛里木湖灯塔为景区标志性建筑，2019年建成，灵感来自地中海风情。',
      history: '灯塔不参与实际航运，纯景观用途，迅速成为社交媒体热门标签。',
      openTime: '全天', duration: '30分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '灯塔+人物剪影', tip: '日落逆光拍剪影', bestTime: '18:00–20:00' },
      { name: '灯塔倒影', tip: '无风日早晨，低角度', bestTime: '07:00–09:00' },
    ],
    foods: [
      { name: '咖啡简餐', shop: '灯塔咖啡屋', price: '¥38起', desc: '景观位需排队' },
    ],
    traffic: { road: '缓行', ringRoad: '下午拍照人群集中', suggest: '工作日前往体验更佳' },
    nav: { fromGate: '20.0 km', nextSpot: '克勒涌珠', nextDist: '1.8 km', nextTime: '5 分钟' },
  },

  'north-gate': {
    id: 'north-gate', name: '北门', nameEn: 'NORTH GATE', tag: '入口',
    lat: 44.5920, lng: 81.4050,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 3, parking: '68% 满',
    desc: '连接果子沟方向，大型停车场，可分流东门压力。',
    image: 'images/spots/north-gate.png',
    detail: {
      intro: '北门2017年开通，靠近果子沟大桥，适合从霍城/果子沟方向进入的游客。',
      history: '北门开通后有效分流东门客流，配套星空营地与薰衣草庄园联动。',
      openTime: '08:00–22:00', duration: '15分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '北门+果子沟方向', tip: '远眺峡谷层林', bestTime: '09:00–11:00' },
    ],
    foods: [
      { name: '薰衣草冰淇淋', shop: '北门商店', price: '¥15', desc: '霍城特产' },
    ],
    traffic: { road: '缓行', ringRoad: '北段相对畅通', suggest: '可作为避峰入园选择' },
    nav: { fromGate: '—', nextSpot: '点将台', nextDist: '4.0 km', nextTime: '10 分钟' },
  },

  'bridge': {
    id: 'bridge', name: '赛湖大桥', nameEn: 'GUOZIGOU BRIDGE', tag: '地标',
    lat: 44.5850, lng: 81.4300,
    crowd: 'high', crowdLabel: '区域拥挤', waitMin: 10, parking: '80% 满',
    desc: '果子沟斜拉桥，与赛湖、雪山构成经典大片构图。',
    image: 'images/spots/bridge.png',
    detail: {
      intro: '赛里木湖大桥（果子沟大桥）全长700米，2011年通车，是连霍高速标志性工程。',
      history: '大桥建设克服了高寒、强风等难题，被誉为「新疆第一桥」。',
      openTime: '全天（观景平台）', duration: '20–30分钟', ticket: '免费观景',
    },
    photos: [
      { name: '大桥+赛湖+雪山', tip: '观景台东侧，晨雾季节出大片', bestTime: '07:00–09:00' },
      { name: '夜景灯光', tip: '三脚架长曝', bestTime: '21:00–23:00' },
    ],
    foods: [
      { name: '野果茶', shop: '果子沟服务区', price: '¥12/杯', desc: '当地野果泡制' },
    ],
    traffic: { road: '拥堵', ringRoad: '观景平台停车有限', suggest: '节假日建议车停远端步行' },
    nav: { fromGate: '出口方向', nextSpot: '果子沟', nextDist: '1.2 km', nextTime: '3 分钟' },
  },

  'guozigou': {
    id: 'guozigou', name: '果子沟', nameEn: 'GUOZIGOU VALLEY', tag: '观景',
    lat: 44.5880, lng: 81.4350,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 5, parking: '65% 满',
    desc: '俯瞰果子沟峡谷全貌，春季野果花、秋季层林尽染。',
    image: 'images/spots/guozigou.png',
    detail: {
      intro: '果子沟古称「阿力麻里」，是 ancient 丝绸之路北道咽喉，峡谷纵深数十公里。',
      history: '清代林则徐曾途经此地，留下「果子沟」名称沿用至今。',
      openTime: '全天', duration: '35分钟', ticket: '免费',
    },
    photos: [
      { name: '峡谷层林', tip: '秋季10月色彩最佳', bestTime: '10:00–12:00' },
    ],
    foods: [
      { name: '野果干', shop: '沟口特产店', price: '¥25/袋', desc: '苹果干/杏干' },
    ],
    traffic: { road: '缓行', ringRoad: '出景区方向', suggest: '出园顺路游览' },
    nav: { fromGate: '出口', nextSpot: '—', nextDist: '—', nextTime: '—' },
  },

  'platform': {
    id: 'platform', name: '湖心平台', nameEn: 'LAKE PLATFORM', tag: '观景',
    lat: 44.5980, lng: 81.3880,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 5, parking: '58% 满',
    desc: '玻璃观景平台伸入湖心，体验「漫步湖上」的独特视角。',
    image: 'images/spots/platform.png',
    detail: {
      intro: '湖心观景平台2020年建成，采用环保悬浮结构，最大限度减少对湖体影响。',
      history: '平台设计获景区环保示范工程称号。',
      openTime: '09:00–20:00', duration: '25分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: '玻璃平台倒影', tip: '俯拍人物行走平台', bestTime: '15:00–17:00' },
    ],
    foods: [
      { name: '湖鱼套餐', shop: '平台餐厅', price: '¥98/份', desc: '观景位用餐' },
    ],
    traffic: { road: '缓行', ringRoad: '平台限流200人', suggest: '高峰需排队10–15分钟' },
    nav: { fromGate: '8.5 km', nextSpot: '点将台', nextDist: '3.5 km', nextTime: '9 分钟' },
  },

  's-road': {
    id: 's-road', name: 'S弯公路', nameEn: 'S-BEND ROAD', tag: '拍照',
    lat: 44.6040, lng: 81.3820,
    crowd: 'medium', crowdLabel: '客流适中', waitMin: 0, parking: '50% 满',
    desc: '环湖网红S弯，公路、湖水、雪山三线合一，航拍圣地。',
    image: 'images/spots/s-road.png',
    detail: {
      intro: 'S弯公路段为环湖公路最具视觉冲击力弯道，社交媒体传播后成为必拍机位。',
      history: '该弯道为环湖公路自然地形形成，非刻意设计。',
      openTime: '全天', duration: '15–20分钟', ticket: '含在景区门票内',
    },
    photos: [
      { name: 'S弯航拍', tip: '报备无人机，限高120米，勿站路中间', bestTime: '16:00–18:00' },
    ],
    foods: [],
    traffic: { road: '畅通', ringRoad: '路边临时停车注意安全', suggest: '仅在指定停车区停留' },
    nav: { fromGate: '10.2 km', nextSpot: '三台草原', nextDist: '2.8 km', nextTime: '7 分钟' },
  },

  'herder': {
    id: 'herder', name: '毡房村', nameEn: 'YURT VILLAGE', tag: '文化',
    lat: 44.5960, lng: 81.3850,
    crowd: 'low', crowdLabel: '客流舒适', waitMin: 0, parking: '40% 满',
    desc: '哈萨克民俗体验，奶茶、手抓肉、冬不拉表演。',
    image: 'images/spots/herder.png',
    detail: {
      intro: '毡房村由当地牧民合作经营，展示游牧文化、非遗技艺与传统饮食。',
      history: '哈萨克族是赛湖区域世居民族，毡房为传统游牧居住形式。',
      openTime: '10:00–20:00', duration: '1小时', ticket: '体验项目另计费',
    },
    photos: [
      { name: '毡房与牛羊', tip: '人文纪实风格，尊重拍摄礼仪', bestTime: '11:00–15:00' },
    ],
    foods: [
      { name: '传统手抓肉', shop: '阿依古丽毡房', price: '¥188/份', desc: '宴客必点，配奶茶' },
      { name: '哈萨克奶茶', shop: '毡房村', price: '¥20/壶', desc: '砖茶+鲜奶' },
    ],
    traffic: { road: '畅通', ringRoad: '文化体验区车流低', suggest: '午餐时段较热闹' },
    nav: { fromGate: '9.0 km', nextSpot: '湖心平台', nextDist: '1.5 km', nextTime: '4 分钟' },
  },
};

const MAP_CENTER = [44.595, 81.388];
const MAP_ZOOM = 11;

const CROWD_COLORS = { high: '#ef4444', medium: '#eab308', low: '#22c55e' };
