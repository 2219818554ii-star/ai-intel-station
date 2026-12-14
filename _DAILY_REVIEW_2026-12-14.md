# 2026-12-14 全栏目维护记录（WorkBuddy）

口径：以 `_WORKBUDDY_DAILY_INSTRUCTIONS.md` 文首「2026-11-12 用户变更」为最高优先级；内容日、来源数据日、核查日分开记录。

- 起点：API 无缓存核实远端 main = 本地 HEAD = origin/main = `0027193a`（0/0），无人另推；`cqut.js.bak`、历史 `_DAILY_REVIEW_*` / `_funds_review_*` / `_RELEASE_REVIEW`、`_rank_apply` 草稿与 `funds_refresh_tmp.json` 原样保留，未夹带、未强推。
- 校园通知（全量覆盖）：逐栏核查学校首页、学校通知 xxtz1、部门通知 bmtz、招标 zbxx、学术讲座 xsjz、学校要闻 xxyw、科研通知 kytz，以及化学化工学院与研究生院。今日 WebFetch 可读首页（?x=1）、xxtz1、bmtz、xsjz、chem 通知列表，73615 单篇正文已逐字读取；招标、要闻、科研通知与研究生院通知公告返回 404 或「local fallback disabled」，按受阻保留、不判死链、不补造。按 URL + 标题/事件三重去重补收 4 条：12-14 新发 3（73615 思政工作例会单篇实证、73612 校领导接待日、73611 教师系列职称任职资格公示），12-11 漏收 1（73598 转发「科技强体」重点专项等 2 项申报指南）。73611/73612/73615 涉个人姓名电话按最小必要原则不复述；73598 与库内 73485 为不同专项分别保留；学术讲座栏目条目均已入库无新增。709→713 条；CQUT_UPDATED 由 12-11 推进至 12-14（真实增量）、CHECKED=12-14；`_merge_cqut_news.js` 幂等重算 rel 386（强 355 / 可能 31），默认全量展示。
- 日报 API：`/dailies` 与 `/dailies/2026-12-14` 压缩头 HTTP 200，索引最新 12-14（数学教授评 OpenAI 扩展黎曼猜想证明），单篇正文可读；未改浏览器刷新逻辑。
- 模型与工具榜：**真更新**。两次独立读取 Artificial Analysis 官方当前榜一致，前20第2位出现 GPT-6.3 Astra (max)=64（与库内 GPT-6.2 Astra max=62 为不同版本型号），新增独立模型卡并替换 AA 选录第2行；GPT-6.2 Astra (max)=62 退出前20但卡片与历史分保留。其余型号/档位/Index 未变，成本/耗时/首 token 延迟抖动不当新分；官方今日标「MiniMax-M4 Max」分数仍 47 且与 12-05/12-09 证据同型号，观测与卡片沿用 MiniMax-M4 以免混档。51→52 卡、RANK_UPDATED/CHECKED=12-14，生成 `_rank_review_2026-12-14.json`，aaApplied 与选录逐项一致。
- 全国赛事 183 项：cpipc 官网首页今日 WebFetch 返回「local fallback disabled」（受阻，不判死链），未见新报名开放或退役公告；183 项身份基线不变，只滚 COMP_CHECKED=12-14。
- 精选报名：沿用 12-08 已核实的 RoboMaster 官方正文 2026-12-20 报名表截止且本研均可，截止未到；巴渝工匠仍无明确报名截止。2 条活跃、11 条退役身份与依据不变，只滚 MATCH_CHECKED=12-14。
- AI 学习：Kaggle Learn、deeplearning.ai、Prompting Guide 入口 HTTP 200；CS50 AI、Learn Prompting、Google ML 速成课连接超时（出口问题，不判死链），不删收藏/已看。
- TED：`charlie_robinson_why_you_thought_school_was_a_waste_of_time` 单篇 WebFetch 可读，标题与 November 2018 一致，页面未显示公开累计播放数，署名 Janine Esbrand 与库内 Charlie Robinson 记录不符仍待独立复核；不改身份/年份/播放采样，只滚 TED_CHECKED=12-14。
- 成长讲坛：B站官方 view API（完整浏览器请求头）读取 BV1va4y1s7k8 HTTP 200 / apiCode 0，BV/标题与库内精确一致，播放 3680878→3681299；仅该条 play 与 playCapturedAt 更新 12-14，证据 `_forum_plays_2026-12-14.json`（sha256=45560cf3…）；其余条目保留原采集日，不称全量同期刷新或全片可播。FORUM_CHECKED=12-14。
- 期刊：`_refresh_magazines.py --today 2026-12-14 --workers 3 --timeout 8` 实际运行，11/19 成功（renwu、blogweekly、globalpeople、neweekly、nfpeople、scientificamerican、atlantic、economist 受阻保留旧文章与原日期），逐刊证据在 `_magazines_refresh.json`，MAGAZINES_CHECKED=12-14，三类榜单语义未变。
- 基金：refresh 4/4 + `_apply_funds.py` → Public NAV changed: True，FUNDS_UPDATED/CHECKED=12-14；账户金额、日收益、持有收益、累计收益、余额宝快照与历史档案冻结，证据 `_funds_review_2026-12-14.json`。
- 首页/我的阅读/科研归档：构建后自检覆盖路由、收藏/已读/未看优先、持久化与科研双文件 digest；个人阅读数据未写入公开仓库。
- 验收：_build.py 三份一致（理工内联=713==cqut "t":713）；_selfcheck.js 600/0（首轮因 review 的 MiniMax-M4 观测名与卡片 iaaModel 不匹配 599/1，修正为同一型号名后归零，未改断言）；scope 9/0、freshness 51/0、cloud 82/0；全部 JS/Python 回归 OK；preship --skip-remote 8/1警告/0失败。
