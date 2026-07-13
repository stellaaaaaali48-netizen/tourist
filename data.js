const ATTRACTIONS = [
  { id: 'east-gate', name: '东门', x: 82, y: 48, crowd: 'high', count: 1240 },
  { id: 'point-general', name: '点将台', x: 74, y: 38, crowd: 'medium', count: 680 },
  { id: 'flower-sea', name: '三台草原', x: 62, y: 28, crowd: 'low', count: 210 },
  { id: 'kesongtou', name: '松树头', x: 48, y: 22, crowd: 'medium', count: 520 },
  { id: 'keliyongzhu', name: '克勒涌珠', x: 36, y: 26, crowd: 'low', count: 180 },
  { id: 'qinshui', name: '亲水滩', x: 28, y: 38, crowd: 'high', count: 980 },
  { id: 'swan', name: '天鹅乐水', x: 22, y: 50, crowd: 'low', count: 95 },
  { id: 'lighthouse', name: '灯塔', x: 20, y: 62, crowd: 'medium', count: 430 },
  { id: 'moon-bay', name: '月亮湾', x: 26, y: 72, crowd: 'medium', count: 560 },
  { id: 'west-grass', name: '西海草原', x: 38, y: 78, crowd: 'low', count: 160 },
  { id: 'north-gate', name: '北门', x: 52, y: 82, crowd: 'medium', count: 720 },
  { id: 'bridge', name: '赛湖大桥', x: 64, y: 76, crowd: 'high', count: 1100 },
  { id: 'guozigou', name: '果子沟', x: 72, y: 68, crowd: 'medium', count: 490 },
  { id: 'golden-top', name: '金顶', x: 78, y: 58, crowd: 'low', count: 140 },
  { id: 'blue-ice', name: '蓝冰区', x: 58, y: 52, crowd: 'low', count: 88 },
  { id: 'platform', name: '湖心平台', x: 50, y: 48, crowd: 'medium', count: 640 },
  { id: 'south-gate', name: '南门', x: 42, y: 58, crowd: 'medium', count: 380 },
  { id: 'camping', name: '星空营地', x: 44, y: 64, crowd: 'low', count: 120 },
  { id: 's-road', name: 'S弯公路', x: 56, y: 34, crowd: 'medium', count: 410 },
  { id: 'herder', name: '毡房村', x: 46, y: 42, crowd: 'low', count: 200 },
];

const CROWD_COLOR = { low: '#22c55e', medium: '#eab308', high: '#ef4444' };
const CROWD_LABEL = { low: '舒适', medium: '适中', high: '拥挤' };
