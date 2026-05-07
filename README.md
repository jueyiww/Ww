# 中国人民大学智慧班牌 1080×1920 设计原型

这是一个静态 Web 原型，用于展示中国人民大学立德楼 0403 智慧班牌的首页和二级功能页面。整体延续参考图中的人大红、白底卡片、浅浮雕校徽水印、底部红色校史感横幅等视觉语言，并将画布固定为竖屏班牌常用的 `1080 × 1920` 尺寸。

## 页面范围

- 首页：教室名称、编号、当前课程、下节课程、时间、温湿度监测、功能介绍和快捷入口。
- 周课表：按周一至周五展示 12 个节次，并用 `[本]`、`[研]`、`[借]` 区分本科生、研究生和借用安排；连续节次课程通过 `span` 自动合并为大格展示。
- 教室简介：容量、同传、投屏、录播、空间状态与预约提醒。
- 校园文化宣传：人大精神、明德课堂、书香校园等宣传内容。
- 校园新闻：新闻、通知、讲座列表和滚动通知区域。
- 在线巡视查看：讲台、学生区、门口、设备机柜等授权巡视卡片。
- 考勤签到：刷卡/扫码/人脸入口、到课统计和签到记录。

## 效果图

已在 `docs/effects/` 生成 3 张 1080×1920 SVG 效果图，可直接用浏览器或设计工具打开查看：

- 首页效果图：[`docs/effects/home-effect.svg`](docs/effects/home-effect.svg)
- 周课表效果图：[`docs/effects/weekly-schedule-effect.svg`](docs/effects/weekly-schedule-effect.svg)
- 二级窗口页面总览效果图：[`docs/effects/secondary-pages-effect.svg`](docs/effects/secondary-pages-effect.svg)

如需重新生成效果图，可运行：

```bash
node scripts/generate-effects.js
```

## 本地查看

```bash
npm run start
```

然后访问 `http://127.0.0.1:4173/`。顶部模式切换条可查看首页、各二级页面，以及二级页面总览。

## 校验

```bash
npm run build
```

该命令会对 `src/main.js` 执行语法检查。
