// ATOM-Table 获奖数据
// 字段：id / project（项目名，对应作品）/ award（奖项等级）/ contest（赛事全名）/ track（赛道）
//       group（组别）/ org（主办单位）/ date（获奖/公布日期）/ work（作品全名）
//       host（主持人，按官方名单如实记录）/ unit（所在单位）/ role（本人在该项目中的角色，可为空）
//       level（赛事级别：国家级 / 校级，用于区分展示）
//       status（记录性质：award 获奖 / finalist 入围决赛，缺省视为 award）
//       awardNote（奖项附加说明，可为空）
//       desc（简介）/ links（官方报道与名单链接数组，元素 {label, url}）
const AWARDS = [
  {
    "id": "ledgercred",
    "project": "信账 LedgerCred",
    "award": "山东赛区一等奖",
    "awardNote": "赛区第 2 名 · 晋级全国决赛",
    "status": "award",
    "contest": "全国人工智能应用创新大赛 · 山东赛区",
    "track": "本科生组",
    "group": "本科生组",
    "org": "中国技术经济学会",
    "date": "2026-11",
    "level": "国家级",
    "work": "信账 LedgerCred：小微企业会计账簿增信达标智能体",
    "host": "陈语菲（队长 · NextX 队）",
    "unit": "中国海洋大学",
    "role": "指导教师",
    "desc": "面向小微企业融资难的核心症结：账簿不规范，导致银行无法据以增信。智能体把散乱的流水、票据与凭证整理成符合银行口径的规范账簿，逐项检查达标情况并指出缺口，让「经营得好」能被账目证明。山东区域赛共 112 支队伍晋级，该作品以 89.24 分获本科生组第 2 名并晋级全国决赛。",
    "links": [
      { "label": "中国海洋大学管理学院 · 获奖名单公示", "url": "https://ibs.ouc.edu.cn/2026/1203/c20598a542961/page.htm" }
    ]
  },
  {
    "id": "yingxiaoli-qzwz",
    "project": "营小理",
    "award": "入围决赛",
    "status": "finalist",
    "contest": "全国高校「启真问智」教育教学 AI 大赛",
    "track": "教育教学智能体赛道",
    "group": "全国本科高校组",
    "org": "浙江大学 · 中国人工智能学会",
    "date": "2026-12",
    "level": "国家级",
    "work": "营小理 — 市场营销智能体",
    "host": "王益国",
    "unit": "中国海洋大学",
    "role": "团队负责人",
    "desc": "从全国本科高校的参赛作品中入围现场决赛。决赛于 2026 年 12 月 18 日在杭州举行，采用现场展示与答辩形式，按赛道分设特等奖、一等奖、二等奖、三等奖与优胜奖。",
    "links": [
      { "label": "大赛组委会 · 决赛通知与入围名单", "url": "http://mp.weixin.qq.com/s?__biz=MzY4NDE3NDc0OA==&mid=2247484059&idx=1&sn=e09fbef104deb61531b3b682a94b0da6" }
    ]
  },
  {
    "id": "mkt-integrated",
    "project": "市场营销一体化智能体",
    "award": "二等奖",
    "contest": "中国海洋大学 2026 年智能体创新应用大赛",
    "track": "",
    "group": "校级赛事",
    "org": "中国海洋大学 · 网信办",
    "date": "2026-07",
    "level": "校级",
    "work": "市场营销教学/科研/竞赛一体化智能体",
    "host": "王益国",
    "unit": "管理学院",
    "role": "主持人",
    "desc": "把市场营销专业的教学、科研与学科竞赛三件事接到同一条智能体链路上：教学侧沉淀课程案例与知识点，科研侧归集文献与数据线索，竞赛侧复用素材与模板，让同一份专业内容在不同场景间流转增值，而不是各做一遍。作品面向「AI+服务」主题，基于学校 AI 服务大厅平台开发并具备上线服务能力。",
    "links": [
      { "label": "中国海洋大学 · 大赛通知", "url": "https://nic.ouc.edu.cn/2026/0511/c4653a525993/page.htm" }
    ]
  },
  {
    "id": "renqun",
    "project": "人群模拟",
    "award": "优秀奖",
    "contest": "中国教育技术协会「AI+教育」创新应用技能大赛",
    "track": "大学生 OPC 创新创业 AI agent 赛道",
    "group": "大学生 AI 创新创业组",
    "org": "中国教育技术协会",
    "date": "2026-11",
    "level": "国家级",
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
    "level": "国家级",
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
