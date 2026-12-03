// ATOM-Table 获奖数据
// 字段：id / project（项目名，对应作品）/ award（奖项等级）/ contest（赛事全名）/ track（赛道）
//       group（组别）/ org（主办单位）/ date（获奖/公布日期）/ work（作品全名）
//       host（主持人，按官方名单如实记录）/ unit（所在单位）/ role（本人在该项目中的角色，可为空）
//       desc（简介）/ links（官方报道与名单链接数组，元素 {label, url}）
const AWARDS = [
  {
    "id": "renqun",
    "project": "人群模拟",
    "award": "优秀奖",
    "contest": "中国教育技术协会「AI+教育」创新应用技能大赛",
    "track": "大学生 OPC 创新创业 AI agent 赛道",
    "group": "大学生 AI 创新创业组",
    "org": "中国教育技术协会",
    "date": "2026-11",
    "work": "数字人群模拟推演平台",
    "host": "张盛烜",
    "unit": "信息科学与工程学部",
    "role": "参与成员",
    "desc": "以生成式人群框架重建调研对象：把目标人群拆成维度，再为每个维度配上分布、相关与偏离，让上千个虚拟受访者带着真实的分歧作答。调研从「找人说真话」变成「先预演再验证」，在正式投放前就能看见结论会往哪走。",
    "links": [
      { "label": "中国教育技术协会 · 获奖名单公布", "url": "https://www.caet.org.cn/site/content/1361.html" },
      { "label": "中国海洋大学 · 新闻网报道", "url": "https://news.ouc.edu.cn/2026/1113/c550a123196/page.htm" }
    ]
  },
  {
    "id": "zhengjian",
    "project": "报告审核",
    "award": "优秀奖",
    "contest": "中国教育技术协会「AI+教育」创新应用技能大赛",
    "track": "AI+教学赛道",
    "group": "高等教育组",
    "org": "中国教育技术协会",
    "date": "2026-11",
    "work": "证鉴 — 基于证据链穿透的工程教育质量评价智能体",
    "host": "王益国",
    "unit": "管理学院",
    "role": "主持人",
    "desc": "以「证据链穿透」为核心方法，把工程教育认证自评报告的审核从人工抽检升级为可追溯的智能审核：每条结论都必须定位到原文证据，缺失、存疑、符合三态可判定，让质量评价从「经验判断」走向「有据可依」。",
    "links": [
      { "label": "中国教育技术协会 · 获奖名单公布", "url": "https://www.caet.org.cn/site/content/1361.html" },
      { "label": "中国海洋大学 · 新闻网报道", "url": "https://news.ouc.edu.cn/2026/1113/c550a123196/page.htm" }
    ]
  }
];
