# ATOM-Table

益国的个人主页 —— 一个 Agent 使用心得与作品收藏集。

线上访问：

- GitHub Pages：https://jeekeagle.github.io/ATOM-Table/
- 平台托管：https://atom-table.app.workbuddy.host/?sharecode=OXFE4Q7DTN

两个地址内容同源（同一次提交），相对路径全部可用。仓库根即站点根，`.nojekyll` 用于跳过 Jekyll 预处理。

## 更新日志

见 [CHANGELOG.md](./CHANGELOG.md)。站内右上角「更新日志」页与该文件同源一致，每次更新同步维护（改完 CHANGELOG.md 后运行 `python sync-changelog.py` 注入 updates.html）。

## 结构

纯静态单文件 HTML 站点，无构建步骤：

- `index.html` 首页（16:9 单屏）
- `works.html` / `work.html` 作品列表与详情
- `skills.html` / `skill.html` 技能
- `tools.html` 工具
- `styles.html` / `style.html` 风格
- `updates.html` 更新日志
- `theme.css` 全局 Apple 风格皮肤；`logos.js` 卡片 logo 注册表
- `zhengjian/`、`yuanzi/`、`renqun/` 等作品子站
