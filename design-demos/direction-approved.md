# direction-approved · 全站风格模板（2026-12-02 用户拍板）

> **⚠️ 2026-12-02 更新：全站默认风格已改为 Apple 风格（用户指示「全局设定默认的风格就是这个 apple 风格」）。**
> 以下第 1 版「单屏极简（昼橙夜黄）」规则中的视觉语言部分（第 5 条）已被 Apple 皮肤取代，
> 版式结构规则（单屏/两栏/数据契约/单屏前提）继续有效。皮肤实现见站点根目录 `theme.css`。

## 当前全局风格：Apple Style（方向 D，demo 见 design-demos/style-d-apple.html）
- 来源：ui-skills.com/skills/emilkowalski/apple-design（行为规范）+ Apple HIG 视觉自补
- 视觉 token（theme.css）：昼 #f5f5f7 底 / #0071e3 蓝；夜 #111113 底 / #0a84ff 蓝；系统字体栈（-apple-system + PingFang SC）；标题负字距 -0.02em
- 组件：毛玻璃面板（blur(20px) saturate(180%) + 发丝线 + 亮顶边）、卡片昼夜统一质感（不再深浅交替）、元信息胶囊 chip、药丸按钮（primary 蓝填充 / ghost 描边）、环境光斑（body::before/after）
- 行为：弹簧曲线 cubic-bezier(.32,.72,0,1)、:active 压感 scale(.97)、prefers-reduced-motion / reduced-transparency 兜底
- 已移除：圆环自定义光标、衬线/手写体/等宽站点字体（变量保留但映射到系统栈）、卡片深浅交替
- 接入方式：各页内联样式之后 `<link rel="stylesheet" href="theme.css">`，变量名不变全站自动换肤
- 详情页右列包进 `.apple-panel`，元信息用 `.chip`；产品页（zhengjian/yuanzi/各 intro）保持原样不套皮

---

# 以下为第 1 版记录（版式结构规则仍有效）

## 方向：单屏极简（Minimal One-Page）
用户在 A（包豪斯几何）/ B（暖色出版物）/ C（Aicher 功能主义）三稿后给出最终方向：
「使用极简的模式，一定要简洁，设计到一个单页中，不要滑动」。

## 固化规则（以后所有作品详情页沿用）
1. **单屏无滚动**：内容一屏完整呈现（1440×900 与 1920×1080 验证 scrollHeight ≤ 视口高）
2. **左右两栏**：左列 = 标签「作品」+ 衬线大标题 + 橙色短分隔线 + 一段定位句 + 元信息（类别/状态/年份）+ 胶囊按钮组；右列 = 「核查方式」编号行列表 + 「四条底线」四栏顶线小格（小节名沿用 side-label 橙短横线样式）
3. **数据契约**：works-data.js 作品条目可选 `points:[{n,t,d}]` 与 `bottom:[{t,d}]` 结构化字段；有则走两栏版式，无则退回单栏段落渲染
4. **单屏前提**：定位句 intro[0] 控制在两三行内；未来新作品内容超长时精简文案，不破坏单屏
5. 视觉语言沿用站点资产：Piazzolla 衬线大标题 / Space Mono 编号 / Roboto Condensed 正文 / 主题色昼橙夜黄 / 保留主题切换与自定义光标
6. 三稿探索文件保留在 `design-demos/`（style-a/b/c），作为风格档案不再使用
