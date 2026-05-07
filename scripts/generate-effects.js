const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const OUT_DIR = join(process.cwd(), 'docs', 'effects');
mkdirSync(OUT_DIR, { recursive: true });

const RED = '#a51324';
const DARK_RED = '#7e0d1b';
const TEXT = '#242424';
const MUTED = '#747474';
const LINE = '#eadfe1';
const PAPER = '#fffdfb';

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
}

function svgRoot(title, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <defs>
    <linearGradient id="pageBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#fffdfb"/><stop offset="1" stop-color="#faf5f4"/></linearGradient>
    <linearGradient id="rucBar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bd1b2e"/><stop offset="1" stop-color="#820d1b"/></linearGradient>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#61222a" flood-opacity="0.16"/></filter>
    <style>
      .cn{font-family:'Noto Sans CJK SC','Source Han Sans SC','Microsoft YaHei','PingFang SC','Heiti SC',sans-serif;dominant-baseline:central}.en{font-family:Georgia,'Times New Roman',serif;letter-spacing:2px}.label{fill:${MUTED};font-size:18px;letter-spacing:1px}.h1{fill:${TEXT};font-size:64px;font-weight:500}.red{fill:${RED}}.muted{fill:${MUTED}}.card{fill:white;stroke:#f1e8ea;stroke-width:1;filter:url(#softShadow)}.small{font-size:22px}.med{font-size:28px}.big{font-size:42px;font-weight:700}.thin{font-weight:300}.badgeText{fill:white;font-size:18px;font-weight:700}
    </style>
  </defs>
  <rect width="1080" height="1920" fill="url(#pageBg)"/>
  <circle cx="918" cy="125" r="145" fill="none" stroke="#a51324" stroke-opacity="0.04" stroke-width="12"/>
  <circle cx="918" cy="125" r="115" fill="none" stroke="#a51324" stroke-opacity="0.035" stroke-width="3"/>
  <text class="cn" x="879" y="238" fill="#a51324" opacity="0.045" font-size="26" font-weight="700">1937</text>
  ${body}
</svg>`;
}

function header(compact = false) {
  const y = compact ? 72 : 86;
  return `
  <g class="cn">
    <circle cx="94" cy="${y}" r="36" fill="none" stroke="${RED}" stroke-width="4"/>
    <text x="68" y="${y}" fill="${RED}" font-size="22" font-weight="800">人大</text>
    <text x="146" y="${y - 11}" fill="${RED}" font-size="34" font-weight="800" letter-spacing="4">中国人民大学</text>
    <text class="en" x="148" y="${y + 26}" fill="${RED}" font-size="14">RENMIN UNIVERSITY OF CHINA</text>
    <line x1="426" y1="${y - 34}" x2="426" y2="${y + 36}" stroke="${RED}" stroke-width="2" opacity="0.7"/>
    <text x="456" y="${y - 1}" fill="${RED}" font-size="34" font-weight="800" letter-spacing="4">立德楼</text>
    <text x="962" y="${y - 5}" fill="#4b4b4b" text-anchor="end" font-size="26">2025年06月06日</text>
    <text x="962" y="${y + 39}" fill="#4b4b4b" text-anchor="end" font-size="26">星期五</text>
  </g>`;
}

function card(x, y, w, h, icon, title, sub, content) {
  return `
  <g class="cn">
    <rect class="card" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
    <rect x="${x + 32}" y="${y + 42}" width="58" height="58" rx="15" fill="${RED}"/>
    <text x="${x + 61}" y="${y + 72}" fill="white" text-anchor="middle" font-size="28" font-weight="700">${icon}</text>
    <text x="${x + 112}" y="${y + 60}" fill="${TEXT}" font-size="30" font-weight="800">${title}</text>
    <text x="${x + 112}" y="${y + 88}" fill="#b9b1b1" font-size="15" letter-spacing="1">${sub}</text>
    <line x1="${x + 30}" y1="${y + 126}" x2="${x + w - 46}" y2="${y + 126}" stroke="#e4dfe0" stroke-width="2"/>
    <line x1="${x + 112}" y1="${y + 126}" x2="${x + 206}" y2="${y + 126}" stroke="${RED}" stroke-width="3"/>
    ${content}
  </g>`;
}

function footer() {
  return `
  <rect x="0" y="1828" width="1080" height="92" fill="url(#rucBar)"/>
  <line x1="0" y1="1824" x2="1080" y2="1824" stroke="${RED}" stroke-width="5"/>
  <text class="cn" x="78" y="1875" fill="white" opacity="0.32" font-size="17" letter-spacing="6">实事求是</text>
  <text class="en" x="760" y="1876" fill="white" opacity="0.75" font-size="17">RENMIN UNIVERSITY OF CHINA</text>`;
}

function homeSvg() {
  const body = `${header(false)}
  <g class="cn">
    <text class="h1" x="58" y="274">多功能教室100人同传</text>
    <text x="58" y="342" fill="#525252" font-size="27">Multifunctional Lecture Theatre (100 seats)</text>
    <text x="58" y="382" fill="#525252" font-size="27">Simultaneous Interpreting Studio</text>
    <text x="970" y="365" fill="${RED}" text-anchor="end" font-size="112" font-weight="300" letter-spacing="6">0403</text>
    <rect x="0" y="470" width="1080" height="14" fill="url(#rucBar)"/>
    ${card(58, 536, 462, 430, '▤', '当前课程', 'CURRENT COURSE', `<text x="120" y="748" fill="${RED}" font-size="30">[本]</text><text x="190" y="748" fill="${TEXT}" font-size="31" font-weight="800">中国近现代史纲要</text><text x="190" y="830" fill="${TEXT}" font-size="26">14:45 - 15:30</text><text x="190" y="904" fill="#454545" font-size="25">♙ 储著武</text>`)}
    ${card(560, 536, 462, 430, '◷', '时间', 'TIME', `<text x="791" y="765" fill="${TEXT}" text-anchor="middle" font-size="88" font-weight="300" letter-spacing="5">15:29</text><line x1="610" y1="850" x2="970" y2="850" stroke="#d8d3d3" stroke-width="2"/><text x="690" y="908" fill="${TEXT}" text-anchor="middle" font-size="25">2025年06月06日</text><text x="895" y="908" fill="${TEXT}" text-anchor="middle" font-size="25">星期五</text>`)}
    ${card(58, 1010, 462, 430, '▣', '下节课程', 'NEXT COURSE', `<text x="120" y="1222" fill="${RED}" font-size="30">[本]</text><text x="190" y="1222" fill="${TEXT}" font-size="31" font-weight="800">中国近现代史纲要</text><text x="190" y="1304" fill="${TEXT}" font-size="26">16:00 - 16:45</text><text x="190" y="1378" fill="#454545" font-size="25">♙ 储著武</text>`)}
    ${card(560, 1010, 462, 430, '％', '温湿度监测', 'ENVIRONMENT', `<text x="615" y="1215" font-size="28">室内温度：</text><text x="900" y="1215" font-size="28" text-anchor="end">23.8 ℃</text><text x="615" y="1292" font-size="28">室内湿度：</text><text x="900" y="1292" font-size="28" text-anchor="end">46 %</text><text x="615" y="1369" font-size="28">二氧化碳：</text><text x="900" y="1369" font-size="28" text-anchor="end">612 ppm</text>`)}
    <rect class="card" x="58" y="1480" width="964" height="205" rx="8"/>
    <rect x="58" y="1480" width="108" height="205" fill="${RED}"/>
    <text x="112" y="1583" fill="white" font-size="28" writing-mode="tb" glyph-orientation-vertical="0">功能介绍</text>
    <text x="208" y="1542" fill="#444" font-size="28">100席位同声传译、配备高清显示系统、无线投屏、文件推送、</text>
    <text x="208" y="1600" fill="#444" font-size="28">投票答题、选人答题、教学过程数据记录、触控屏幕、</text>
    <text x="208" y="1658" fill="#444" font-size="28">常态化直播录播。</text>
    <path d="M116 1715 H964 L1022 1830 H58 Z" fill="white" filter="url(#softShadow)"/>
    ${['活动','教学示范','操作演示','课表'].map((label, i) => `<text x="${236 + i * 224}" y="1772" text-anchor="middle" fill="${RED}" font-size="40">${['▱','☞','☝','▦'][i]}</text><text x="${236 + i * 224}" y="1820" text-anchor="middle" fill="#555" font-size="23">${label}</text>`).join('')}
  </g>${footer()}`;
  return svgRoot('中国人民大学智慧班牌首页效果图', body);
}

function scheduleSvg() {
  const days = ['周一', '周二', '周三', '周四', '周五'];
  const courses = [
    [1, 1, 2, '本', '中国近现代史纲要', '储著武 · 本科通识'], [1, 5, 2, '研', '数字治理专题', '公共管理硕士'], [1, 9, 3, '借', '学院学术沙龙', '会议借用'],
    [2, 3, 2, '研', '高级计量经济学', '应用经济学'], [2, 7, 2, '本', '国际关系史', '国际政治'],
    [3, 1, 4, '借', '同声传译实训', '实验教学'], [3, 6, 2, '本', '社会学概论', '社会学院'],
    [4, 2, 2, '本', '宏观经济学', '经济学院'], [4, 8, 2, '研', '学术写作工作坊', '研究生院'],
    [5, 1, 2, '研', '公共政策分析', '行政管理'], [5, 7, 2, '本', '中国近现代史纲要', '当前/下节合并'], [5, 10, 2, '借', '教学成果展示录播', '教务处'],
  ];
  const times = ['08:00','08:55','10:00','10:55','13:30','14:25','14:45','16:00','16:55','18:30','19:25','20:20'];
  const gridX = 38, gridY = 368, labelW = 92, colW = 184, headH = 62, rowH = 98, gap = 8;
  const body = `${header(true)}
  <g class="cn">
    <rect class="card" x="58" y="174" width="964" height="142" rx="12"/>
    <rect x="98" y="202" width="86" height="86" rx="22" fill="${RED}"/><text x="141" y="245" fill="white" text-anchor="middle" font-size="42">▦</text>
    <text x="214" y="226" fill="${TEXT}" font-size="54" font-weight="800">周课表</text>
    <text x="214" y="282" fill="${MUTED}" font-size="20">WEEKLY SCHEDULE · 立德楼 0403</text>
    <text x="920" y="230" text-anchor="end" fill="${RED}" font-size="58" font-weight="300">15:29</text>
    <text x="920" y="280" text-anchor="end" fill="#555" font-size="20">2025年06月06日 星期五</text>
    <g font-size="21"><rect x="58" y="334" width="145" height="42" rx="20" fill="white" filter="url(#softShadow)"/><circle cx="84" cy="355" r="8" fill="#9e1626"/><text x="102" y="356">[本] 本科生</text><rect x="218" y="334" width="145" height="42" rx="20" fill="white" filter="url(#softShadow)"/><circle cx="244" cy="355" r="8" fill="#2f5f8f"/><text x="262" y="356">[研] 研究生</text><rect x="378" y="334" width="132" height="42" rx="20" fill="white" filter="url(#softShadow)"/><circle cx="404" cy="355" r="8" fill="#b7781f"/><text x="422" y="356">[借] 借用</text><text x="998" y="356" text-anchor="end" fill="${RED}">连续节次自动合并大格展示</text></g>
    <rect x="${gridX}" y="${gridY}" width="1004" height="1246" rx="10" fill="#fff" stroke="${LINE}"/>
    <rect x="${gridX}" y="${gridY}" width="${labelW}" height="${headH}" fill="#fbf7f7"/><text x="${gridX + 46}" y="${gridY + 31}" text-anchor="middle" fill="${RED}" font-size="22" font-weight="700">节次</text>
    ${days.map((d, i) => `<rect x="${gridX + labelW + gap + i * (colW + gap)}" y="${gridY}" width="${colW}" height="${headH}" fill="#fff" stroke="${LINE}"/><text x="${gridX + labelW + gap + i * (colW + gap) + colW/2}" y="${gridY + 31}" text-anchor="middle" fill="#333" font-size="26" font-weight="700">${d}</text>`).join('')}
    ${times.map((t, i) => `<rect x="${gridX}" y="${gridY + headH + gap + i * (rowH + gap)}" width="${labelW}" height="${rowH}" fill="#fbf7f7" stroke="${LINE}"/><text x="${gridX + 46}" y="${gridY + headH + gap + i * (rowH + gap) + 37}" text-anchor="middle" fill="#555" font-size="25">${i + 1}</text><text x="${gridX + 46}" y="${gridY + headH + gap + i * (rowH + gap) + 66}" text-anchor="middle" fill="#999" font-size="14">${t}</text>`).join('')}
    ${courses.map(([day, start, span, type, title, info]) => {
      const meta = { 本: ['#9e1626', '#fff1f3'], 研: ['#2f5f8f', '#edf6ff'], 借: ['#b7781f', '#fff7e7'] }[type];
      const x = gridX + labelW + gap + (day - 1) * (colW + gap), y = gridY + headH + gap + (start - 1) * (rowH + gap), h = span * rowH + (span - 1) * gap;
      return `<rect x="${x}" y="${y}" width="${colW}" height="${h}" rx="12" fill="${meta[1]}" stroke="${meta[0]}" stroke-width="0"/><rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${meta[0]}"/><rect x="${x+16}" y="${y+14}" width="74" height="28" rx="14" fill="${meta[0]}"/><text x="${x+53}" y="${y+29}" text-anchor="middle" class="badgeText">[${type}]</text><text x="${x+16}" y="${y+65}" fill="${TEXT}" font-size="20" font-weight="800">${title}</text><text x="${x+16}" y="${y+94}" fill="#555" font-size="15">${info}</text><text x="${x+16}" y="${y+h-23}" fill="#777" font-size="14">${span}节连排 · 0403</text>`;
    }).join('')}
  </g>${footer()}`;
  return svgRoot('中国人民大学智慧班牌周课表效果图', body);
}

function secondaryOverviewSvg() {
  const pages = [
    ['教室简介', '100席同传 · 高清投屏 · 直播录播', 'ⓘ'], ['校园文化宣传', '实事求是 · 明德课堂 · 书香校园', '校'],
    ['校园新闻', '新闻 / 通知 / 讲座滚动展示', '新'], ['在线巡视查看', '讲台、学生区、门口、机柜授权巡视', '◉'],
    ['考勤签到', '刷卡 / 扫码 / 人脸与到课统计', '✓'], ['二级入口总览', '围绕首页风格统一延展', '▦'],
  ];
  const cards = pages.map(([title, desc, icon], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 58 + col * 502, y = 368 + row * 382;
    return `<g class="cn"><rect class="card" x="${x}" y="${y}" width="462" height="330" rx="22"/><rect x="${x+32}" y="${y+34}" width="76" height="76" rx="20" fill="${RED}"/><text x="${x+70}" y="${y+72}" text-anchor="middle" fill="white" font-size="38">${icon}</text><text x="${x+132}" y="${y+58}" fill="${TEXT}" font-size="34" font-weight="800">${title}</text><text x="${x+132}" y="${y+96}" fill="${MUTED}" font-size="17">SECONDARY PAGE</text><line x1="${x+32}" x2="${x+430}" y1="${y+126}" y2="${y+126}" stroke="${LINE}"/><text x="${x+38}" y="${y+168}" fill="#555" font-size="23">${desc}</text><rect x="${x+38}" y="${y+214}" width="386" height="70" rx="12" fill="#fff7f7"/><text x="${x+60}" y="${y+249}" fill="${RED}" font-size="22">点击首页入口进入，保持人大红白卡片体系</text></g>`;
  }).join('');
  const body = `${header(true)}
  <g class="cn">
    <rect class="card" x="58" y="174" width="964" height="142" rx="12"/>
    <rect x="98" y="202" width="86" height="86" rx="22" fill="${RED}"/><text x="141" y="245" fill="white" text-anchor="middle" font-size="42">▧</text>
    <text x="214" y="226" fill="${TEXT}" font-size="54" font-weight="800">二级窗口页面效果图</text>
    <text x="214" y="282" fill="${MUTED}" font-size="20">ROOM PROFILE · CULTURE · NEWS · PATROL · ATTENDANCE</text>
    ${cards}
    <rect x="58" y="1550" width="964" height="170" rx="22" fill="url(#rucBar)" filter="url(#softShadow)"/>
    <text x="104" y="1610" fill="white" font-size="32" font-weight="800">设计原则</text>
    <text x="104" y="1665" fill="white" opacity="0.9" font-size="25">所有二级页继承首页顶部品牌、时间区、红色强调线、白底阴影卡片与底部校史横幅。</text>
  </g>${footer()}`;
  return svgRoot('中国人民大学智慧班牌二级窗口页面效果图', body);
}

const files = {
  'home-effect.svg': homeSvg(),
  'weekly-schedule-effect.svg': scheduleSvg(),
  'secondary-pages-effect.svg': secondaryOverviewSvg(),
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUT_DIR, name), content);
  console.log(`wrote docs/effects/${name}`);
}
