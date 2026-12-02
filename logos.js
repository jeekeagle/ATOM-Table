// ATOM-Table 卡片 Logo 注册表（iOS App 图标语言：squircle 容器 + 系统色渐变 + 白色符号）
// 每张卡一枚独特 logo，符号从内容本质生长；新增条目时在此登记 id → { g, svg }
const CARD_LOGOS = {
  // —— 作品 ——
  'zhengjian': { // 证鉴：盾牌核验 = 审核与可信
    g: 'linear-gradient(180deg,#4ea5ff,#0a84ff)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 20 5.5v6c0 4.8-3.4 8.6-8 10-4.6-1.4-8-5.2-8-10v-6z"/><path d="m8.5 11.5 2.5 2.5 4.5-4.5"/></svg>'
  },
  'yuanzi': { // 原子：原子轨道 = 名字本身即视觉母题
    g: 'linear-gradient(180deg,#8f94f5,#5856d6)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.3" ry="3.7"/><ellipse cx="12" cy="12" rx="9.3" ry="3.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.3" ry="3.7" transform="rotate(120 12 12)"/></svg>'
  },
  'renqun': { // 人群模拟：三人成群 = 虚拟受访者人群
    g: 'linear-gradient(180deg,#ff7ab8,#f5286e)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.6" r="3.2"/><path d="M2.8 19.8c0-3 2.8-5.1 6.2-5.1s6.2 2.1 6.2 5.1"/><path d="M16.2 5.2a3.2 3.2 0 0 1 0 6.1"/><path d="M17.8 14.9c2.4.5 4.2 2.3 4.2 4.9"/></svg>'
  },
  // —— 技能 ——
  'iso-explode-film': { // 爆炸影片：摄像机
    g: 'linear-gradient(180deg,#ff7a92,#ff2d55)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13.5" height="12" rx="2.5"/><path d="m16 10.5 5.5-3v9L16 13.5z"/></svg>'
  },
  'diagram-design': { // 图表设计：柱状图
    g: 'linear-gradient(180deg,#69db7c,#34c759)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M5.5 20v-8"/><path d="M12 20V5"/><path d="M18.5 20v-5"/></svg>'
  },
  'frontend-slides': { // 前端幻灯片：演示屏
    g: 'linear-gradient(180deg,#ffb03a,#ff9500)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8.5 20h7"/><path d="M8 9.5h3.5M8 12h6"/></svg>'
  },
  'huashu-design': { // 花叔设计：设计魔杖 = 视觉设计
    g: 'linear-gradient(180deg,#c779e8,#bf5af2)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 9.5-9.5"/><path d="m14.5 4.5 1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M20 13.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/></svg>'
  },
  'kami-pdf': { // Kami 排版：文档版面
    g: 'linear-gradient(180deg,#4fd2dc,#30b0c7)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12.5h4M10 15.5h4M10 18.5h2.5"/></svg>'
  },
  // —— 工具 ——
  'utools': { // uTools 启动器：火箭 = 一键呼出
    g: 'linear-gradient(180deg,#9fa3ad,#63676f)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5c3.2 2.2 4.8 5.6 4.8 9.2L14.3 14h-4.6L7.2 11.7c0-3.6 1.6-7 4.8-9.2Z"/><circle cx="12" cy="9.2" r="1.6"/><path d="M9 15c-1.4 1-2.1 2.5-2.1 4.2 1.7 0 3.2-.7 4.2-2M15 15c1.4 1 2.1 2.5 2.1 4.2-1.7 0-3.2-.7-4.2-2"/></svg>'
  },
  'listary': { // Listary 文件搜索：放大镜
    g: 'linear-gradient(180deg,#ffd25e,#ffb800)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg>'
  },
  'uu-remote': { // UU远程：屏幕 + 上行箭头 = 远程接入
    g: 'linear-gradient(180deg,#5de0b8,#12b892)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M12 14V8"/><path d="m9.5 10.5 2.5-2.5 2.5 2.5"/></svg>'
  },
  'snipaste': { // Snipaste 贴图：图钉 = 钉在桌面
    g: 'linear-gradient(180deg,#ff9d7a,#f7674a)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l-1.2 6L17 12v2H7v-2l3.2-3z"/><path d="M12 14v7"/></svg>'
  },
  'guanlihot': { // 管理HOT：火焰 = HOT 即视觉母题，琥珀橙与现有冷色系拉开
    g: 'linear-gradient(180deg,#ffb340,#ff6b2c)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=\"M12 21a5.5 5.5 0 0 0 5.5-5.5c0-3.5-3-5-4.2-9.5-1.6 2.2-2.3 3.8-2.3 5.5 0 1-.5 1.8-1.3 1.8-.9 0-1.5-.8-1.5-2-1 1.5-1.7 3-1.7 4.7A5.5 5.5 0 0 0 12 21z\"/></svg>'
  },
  // —— 风格 ——
  'apple-design': { // Apple 风格：嵌套圆角方 = squircle 母题本身
    g: 'linear-gradient(180deg,#9aa4bd,#5c6884)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><rect x="8.5" y="8.5" width="7" height="7" rx="2.2"/></svg>'
  },
  // —— 课程 ——
  'agent-design-book': { // 智能体设计与应用：摊开的书 = 课程与著作
    g: 'linear-gradient(180deg,#3fd08b,#0fa465)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4h5.7a3.8 3.8 0 0 1 3.8 3.8V20a3 3 0 0 0-3-2.8H2.5z"/><path d="M21.5 4h-5.7A3.8 3.8 0 0 0 12 7.8V20a3 3 0 0 1 3-2.8h6.5z"/></svg>'
  }
};

function cardLogo(id, title) {
  var l = CARD_LOGOS[id];
  if (!l) return '';
  return '<span class="app-icon"' + (title ? ' title="' + title + '"' : '') + ' style="background:' + l.g + '">' + l.svg + '</span>';
}
