// ATOM-Table 技能数据
// 字段：id / name / category / github（可为空） / intro（可选，介绍网页相对路径） / desc / introHtml（功能介绍的 HTML 片段，只写功能不写技术细节）
const SKILLS = [
  {
    "id": "iso-explode-film",
    "name": "iso-explode-film",
    "category": "视频",
    "github": "https://github.com/Warrickchenxin/iso-explode-film",
    "desc": "把实体产品变成 30 秒拆装广告片：自动完成拆解动画与成片制作。",
    "introHtml": "<p>iso-explode-film 把一件实体产品变成 30 秒的拆装广告片：你提供产品资料，它自动规划拆装顺序、生成零件逐个拆开再装回的动画，并配上节奏合适的成片。</p><p>支持多种视觉风格，成品中的每一帧都会经过质量检查，确保拆装顺序与产品的真实结构一致。</p>"
  },
  {
    "id": "diagram-design", "intro": "diagram-design-intro/",
    "name": "diagram-design",
    "category": "图表",
    "github": "https://github.com/cathrynlavery/diagram-design",
    "desc": "画出杂志编辑风格的精美图表：架构图、流程图、时序图等。",
    "introHtml": "<p>diagram-design 专做「拿得出手」的图表：把架构图、流程图、时序图、对比图、路线图等画成杂志编辑风格，画面干净、重点清晰。</p><p>你描述想表达的内容，它选择合适的图型并排版成图，适合放进文章、PPT和文档里。</p>"
  },
  {
    "id": "frontend-slides", "intro": "frontend-slides-intro/",
    "name": "frontend-slides",
    "category": "PPT",
    "github": "",
    "desc": "用网页技术制作PPT：内容进，可放映的网页PPT出。",
    "introHtml": "<p>frontend-slides 把你的主题内容做成网页PPT：翻页流畅、排版精致，浏览器里直接放映，也方便分享链接。</p><p>适合需要在线演示、远程分享或想跳出传统 PPT 模板的场合。</p>"
  },
  {
    "id": "huashu-design",
    "name": "huashu-design",
    "category": "PPT",
    "github": "",
    "desc": "PPT视觉设计技能：把内容排版成有设计感的成套PPT。",
    "introHtml": "<p>huashu-design 负责PPT的「设计感」：从内容里提炼视觉方向，逐页排版、逐页检查，最终输出成套的PPT作品。</p><p>它的特点是每一套PPT都有自己的视觉主题，版式不重复、不留大片空白，可按需要导出 PDF。</p>"
  },
  {
    "id": "kami-pdf", "intro": "kami-pdf-intro/",
    "name": "kami-pdf",
    "category": "PPT",
    "github": "",
    "desc": "好内容，值得好版面：把Agent产出的文字直接排成PDF、PNG与可编辑的PPT。",
    "introHtml": "<p>kami（日文「紙」）为 AI Agent 提供一整套排版规则与文档模板：对话里产出的文字直接变成可以交付的文档——PDF、PNG，以及可二次编辑的 PowerPoint。</p><p>内置九种文档模板与一套克制的视觉语言，强调「为什么需要一套排版规则」：好内容要有好版面，交付才算完成。</p>"
  }
];
