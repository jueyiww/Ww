const room = {
  university: '中国人民大学', building: '立德楼', name: '多功能教室100人同传',
  english: 'Multifunctional Lecture Theatre (100 seats) · Simultaneous Interpreting Studio',
  code: '0403', date: '2025年06月06日', weekday: '星期五', time: '15:29'
};

const timetable = [
  { day: '周一', sections: [
    { start: 1, span: 2, type: '本', typeText: '本科生', title: '中国近现代史纲要', teacher: '储著武', class: '2024级本科通识', status: '上课中' },
    { start: 5, span: 2, type: '研', typeText: '研究生', title: '数字治理专题', teacher: '李明', class: '公共管理硕士', status: '预约' },
    { start: 9, span: 3, type: '借', typeText: '借用', title: '学院学术沙龙', teacher: '马克思主义学院', class: '会议借用', status: '审批通过' },
  ] },
  { day: '周二', sections: [
    { start: 3, span: 2, type: '研', typeText: '研究生', title: '高级计量经济学', teacher: '王晓', class: '应用经济学', status: '预约' },
    { start: 7, span: 2, type: '本', typeText: '本科生', title: '国际关系史', teacher: '张睿', class: '国际政治', status: '预约' },
  ] },
  { day: '周三', sections: [
    { start: 1, span: 4, type: '借', typeText: '借用', title: '同声传译实训', teacher: '外国语学院', class: '实验教学', status: '借用' },
    { start: 6, span: 2, type: '本', typeText: '本科生', title: '社会学概论', teacher: '陈越', class: '社会学院', status: '预约' },
  ] },
  { day: '周四', sections: [
    { start: 2, span: 2, type: '本', typeText: '本科生', title: '宏观经济学', teacher: '刘一', class: '经济学院', status: '预约' },
    { start: 8, span: 2, type: '研', typeText: '研究生', title: '学术写作工作坊', teacher: '研究生院', class: '跨学科选修', status: '预约' },
  ] },
  { day: '周五', sections: [
    { start: 1, span: 2, type: '研', typeText: '研究生', title: '公共政策分析', teacher: '赵宁', class: '行政管理', status: '已结束' },
    { start: 7, span: 2, type: '本', typeText: '本科生', title: '中国近现代史纲要', teacher: '储著武', class: '2024级本科通识', status: '当前/下节自动合并' },
    { start: 10, span: 2, type: '借', typeText: '借用', title: '教学成果展示录播', teacher: '教务处', class: '直播录播', status: '预约' },
  ] },
];

const typeMeta = { 本: { color: '#9e1626', soft: '#fff1f3' }, 研: { color: '#2f5f8f', soft: '#edf6ff' }, 借: { color: '#b7781f', soft: '#fff7e7' } };
const navItems = [
  ['schedule','周课表','▦'], ['intro','教室简介','ⓘ'], ['culture','校园文化','校'], ['news','校园新闻','新'], ['patrol','在线巡视','◉'], ['attendance','考勤签到','✓']
];
const features = [['100席位同声传译','双译员席、听众席信道监听与教学记录。'], ['高清显示与无线投屏','支持教师端、学生端与移动端快速投屏。'], ['常态化直播录播','课程录制、过程数据记录、教学示范留痕。']];
const news = [
  ['新闻','学校举办“大思政课”建设交流会','聚焦课堂、实践与数字化资源融合，推动拔尖创新人才培养。'],
  ['通知','立德楼本周末设备巡检安排','06月08日 09:00-12:00 进行多媒体系统维护，请提前预约。'],
  ['讲座','文明互鉴与中国自主知识体系','明德讲堂第128期，欢迎师生扫码报名参加。']
];
const cameras = [['讲台全景','在线',87], ['学生区域','在线',86], ['门口通道','在线',12], ['设备机柜','巡检中',0]];
const pageNames = { home:'首页', schedule:'周课表', intro:'简介', culture:'文化', news:'新闻', patrol:'巡视', attendance:'考勤', showcase:'二级总览' };

function header(compact = false) {
  return `<header class="header ${compact ? 'compact' : ''}">
    <div class="brand"><div class="seal">人大</div><div><div class="brand-cn">${room.university}</div><div class="brand-en">RENMIN UNIVERSITY OF CHINA</div></div><div class="divider"></div><div class="building">${room.building}</div></div>
    <div class="dateBlock"><div>${room.date}</div><div>${room.weekday}</div></div><div class="watermark">1937</div>
  </header>`;
}
function courseCard(title, subtitle, icon, content) { return `<section class="card courseCard"><div class="cardTitle"><span>${icon}</span><div><b>${title}</b><small>${subtitle}</small></div></div><div class="titleLine"></div>${content}</section>`; }
function home() { return `<main class="screen homeScreen">${header()}<section class="hero"><div><h1>${room.name}</h1><p>${room.english}</p></div><strong>${room.code}</strong></section><div class="redRule"></div>
  <section class="homeGrid">
    ${courseCard('当前课程','CURRENT COURSE','▤','<div class="courseName"><em>[本]</em> 中国近现代史纲要</div><div class="courseTime">14:45 - 15:30</div><div class="teacher">♙ 储著武</div>')}
    ${courseCard('时间','TIME','◷',`<div class="bigTime">${room.time}</div><div class="dateRow"><span>${room.date}</span><span>${room.weekday}</span></div>`)}
    ${courseCard('下节课程','NEXT COURSE','▣','<div class="courseName"><em>[本]</em> 中国近现代史纲要</div><div class="courseTime">16:00 - 16:45</div><div class="teacher">♙ 储著武</div>')}
    ${courseCard('温湿度监测','ENVIRONMENT','％','<div class="env"><span>室内温度：</span><b>23.8 ℃</b></div><div class="env"><span>室内湿度：</span><b>46 %</b></div><div class="env"><span>二氧化碳：</span><b>612 ppm</b></div>')}
  </section>
  <section class="featureIntro"><div class="verticalLabel">♢功能介绍</div><p>100席位同声传译、配备高清显示系统、无线投屏、文件推送、投票答题、选人答题、教学过程数据记录、触控屏幕、常态化直播录播。</p></section>
  <nav class="homeNav">${navItems.slice(0,4).map(([key,label,icon]) => `<button data-page="${key}"><i>${icon}</i><span>${label}</span></button>`).join('')}</nav>${footer()}</main>`; }
function footer() { return `<footer class="footer">实事求是 <span>RENMIN UNIVERSITY OF CHINA</span></footer>`; }
function pageShell(title, subtitle, icon, body) { return `<main class="screen subScreen">${header(true)}<section class="subHero"><div class="subTitle"><span>${icon}</span><div><h1>${title}</h1><p>${subtitle} · ${room.building} ${room.code}</p></div></div><div class="subClock"><b>${room.time}</b><span>${room.date} ${room.weekday}</span></div></section>${body}${footer()}</main>`; }
function sectionTime(slot) { return ['08:00','08:55','10:00','10:55','13:30','14:25','14:45','16:00','16:55','18:30','19:25','20:20'][slot - 1]; }
function schedulePage() { const slots = Array.from({ length: 12 }, (_, i) => i + 1); const cells = timetable.map((day, col) => day.sections.map((course, idx) => { const meta = typeMeta[course.type]; return `<div class="courseBlock" style="grid-column:${col + 2};grid-row:${course.start + 1} / span ${course.span};--accent:${meta.color};--soft:${meta.soft}"><div class="courseBadge">[${course.type}] ${course.typeText}</div><strong>${course.title}</strong><p>${course.teacher} · ${course.class}</p><small>${sectionTime(course.start)} 起 · ${course.span}节连排 · ${course.status}</small></div>`; }).join('')).join(''); return pageShell('周课表','WEEKLY SCHEDULE','▦', `<div class="legend"><span><i style="background:#9e1626"></i>[本] 本科生课程</span><span><i style="background:#2f5f8f"></i>[研] 研究生课程</span><span><i style="background:#b7781f"></i>[借] 教室借用</span><span class="mergeTip">连续节次已自动合并为大格展示</span></div><div class="scheduleGrid" style="--rows:${slots.length}"><div class="corner">节次</div>${timetable.map(d => `<div class="dayHead">${d.day}</div>`).join('')}${slots.map(slot => `<div class="slotLabel" style="grid-row:${slot + 1}">${slot}<small>${sectionTime(slot)}</small></div>`).join('')}${cells}</div>`); }
function introPage() { return pageShell('教室简介','ROOM PROFILE','ⓘ', `<div class="introLayout"><div class="roomVisual"><i>▣</i><b>0403 同传教室</b><span>100 seats · interpreting · recording</span></div><div class="specList">${features.map(([t,txt]) => `<article><i>✓</i><div><h3>${t}</h3><p>${txt}</p></div></article>`).join('')}<article><i>▥</i><div><h3>空间状态</h3><p>当前容量 100 人，适合公开课、双语教学、研讨会与校内单位借用。</p></div></article></div></div><div class="noticeStrip">🔔 今日 17:30 后可预约教学示范录播；请提前 20 分钟完成设备联调。</div>`); }
function culturePage() { return pageShell('校园文化宣传','CAMPUS CULTURE','校', `<div class="cultureHero"><span>实事求是</span><h2>传承红色基因，扎根中国大地办大学</h2><p>以人民为中心、以中国为观照、以时代为观照，服务国家战略与社会发展。</p></div><div class="cultureCards">${['明德课堂','人大精神','书香校园'].map((item,i) => `<article><b>0${i+1}</b><h3>${item}</h3><p>将课堂学习、学术训练与社会实践贯通，营造沉浸式育人环境。</p></article>`).join('')}</div>`); }
function newsPage() { return pageShell('校园新闻','CAMPUS NEWS','新', `<div class="newsList">${news.map(([tag,title,text]) => `<article><span>${tag}</span><div><h3>${title}</h3><p>${text}</p></div><i>›</i></article>`).join('')}</div><div class="ticker">📣 校内通知滚动：请关注智慧教室平台预约、审批与设备保障信息。</div>`); }
function patrolPage() { return pageShell('在线巡视查看','ONLINE PATROL','◉', `<div class="cameraGrid">${cameras.map(([name,state,people]) => `<article><div class="cameraView"><i>◉</i><span>${state}</span></div><h3>${name}</h3><p>识别人数：${people} · 画面质量：高清</p></article>`).join('')}</div><div class="noticeStrip">✓ 巡视画面仅授权管理人员查看，访问行为留痕审计。</div>`); }
function attendancePage() { return pageShell('考勤签到','ATTENDANCE','✓', `<div class="attendancePanel"><div class="qr">✋<span>刷卡 / 扫码 / 人脸</span></div><div class="attendanceStats"><h2>中国近现代史纲要</h2><p>本科生 · 第7-8节 · 应到 92 人</p><div class="stats"><b>87<small>已到</small></b><b>5<small>未到</small></b><b>94.6%<small>到课率</small></b></div></div></div><div class="studentRows">${['202420101 王同学 已签到','202420136 李同学 已签到','202420188 张同学 迟到提醒'].map(row => `<span>${row}</span>`).join('')}</div>`); }
function showcase() { return `<div class="showcase">${[schedulePage(), introPage(), culturePage(), newsPage(), patrolPage(), attendancePage()].join('')}</div>`; }
const pages = { home, schedule: schedulePage, intro: introPage, culture: culturePage, news: newsPage, patrol: patrolPage, attendance: attendancePage, showcase };
function render(page = 'home') { document.getElementById('root').innerHTML = `<div class="modeSwitch">${Object.keys(pages).map(key => `<button data-page="${key}" class="${page === key ? 'active' : ''}">${pageNames[key]}</button>`).join('')}</div>${pages[page]()}`; document.querySelectorAll('[data-page]').forEach(btn => btn.addEventListener('click', () => render(btn.dataset.page))); }
render();
