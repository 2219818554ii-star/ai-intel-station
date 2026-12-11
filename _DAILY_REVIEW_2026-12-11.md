# 2026-12-11 全栏目维护记录（WorkBuddy）

口径：以 `_WORKBUDDY_DAILY_INSTRUCTIONS.md` 文首「2026-11-12 用户变更」为最高优先级；内容日、来源数据日、核查日分开记录。

- 起点：API 无缓存核实远端 main = 本地 HEAD = origin/main = `4f2e5f6`（0/0），无人另推；`cqut.js.bak`、历史 `_DAILY_REVIEW_*` / `_funds_review_*` / `_RELEASE_REVIEW`、`_rank_apply` 草稿与 `funds_refresh_tmp.json` 原样保留，未夹带、未强推。
- 校园通知（全量覆盖）：逐栏核查学校首页、学校要闻 xxyw、工作动态 gzdt、学校通知 xxtz1、部门通知 bmtz、招标 zbxx、人才培养 rcpy、学术科研 xsky、对外合作 dwhz、文化活动 whhd、学术讲座 xsjz，以及化学化工学院与研究生院。今日 WebFetch 可读首页（不带查询串）、xxtz1、bmtz（?x=1）、zbxx、xsky、dwhz、xsjz（?x=1）、研究生院学术活动 xshd；xxyw、gzdt、rcpy、whhd、chem 首页与通知列表、yjsy 通知公告及 73589 单篇返回「local fallback disabled」或无权访问，按受阻保留、不判死链、不补造。按 URL + 标题/事件三重去重补收 1 条：12-11 新发 73589 花溪校区第一实验楼停电通知（据首页通知公告写有边界摘要，单篇无权访问、不补停电时段与范围）。库内 73565/73564、73548/73549、73555/73553、73495/73568、yjsy 5594/73559 等为同事件镜像，不另收。708→709 条；CQUT_UPDATED 由 12-10 推进至 12-11（真实增量）、CHECKED=12-11；`_merge_cqut_news.js` 幂等重算 rel 385（强 354 / 可能 31），默认全量展示。
- 日报 API：`/dailies?limit=3` 与 `/dailies/2026-12-11` 压缩头 HTTP 200，索引最新 12-11（Claude Duet 取消等候名单），单篇正文可读；未改浏览器刷新逻辑。
- 模型与工具榜：两次独立读取 Artificial Analysis 官方当前榜，前 20 项精确型号/推理档位/Index 分与库内 12-09 选录逐项一致（榜首 Claude Fable 5.2 Max=65、第20 Claude Haiku 5.5 Max=37），成本/耗时/首 token 延迟实时抖动不当新分。无新模型与新 Index，只滚 RANK_CHECKED=12-11，UPDATED 维持 12-09。
- 全国赛事 183 项：cpipc 官网首页 WebFetch 可读，最新大赛通知仍为 2026-05 赛程与承办单位征集，12-03 三条为赛事新闻，未见新报名开放或退役公告；183 项身份基线不变，只滚 COMP_CHECKED=12-11。
- 精选报名：cpipc 无新报名/退役公告；重理工 RoboMaster 单篇今日 WebFetch 受阻（不判死链），沿用 12-01 已核实的 2026-12-20 报名表截止与本研均可；巴渝工匠仍无明确报名截止。2 条活跃、11 条退役身份与依据不变，只滚 MATCH_CHECKED=12-11。
- AI 学习：CS50 AI、Kaggle Learn、Learn Prompting、deeplearning.ai、Prompting Guide 入口 HTTP 200；Google ML 速成课连接超时（出口问题，不判死链），不删收藏/已看。
- TED：`charlie_robinson_why_you_thought_school_was_a_waste_of_time` 单篇 WebFetch 可读，标题与 November 2018 一致，页面未显示公开累计播放数，署名 Janine Esbrand 与库内 Charlie Robinson 记录不符仍待独立复核；不改身份/年份/播放采样，只滚 TED_CHECKED=12-11。
- 成长讲坛：B站官方 view API（完整浏览器请求头）读取 BV1va4y1s7k8 HTTP 200 / apiCode 0，BV/标题与库内精确一致，播放 3680831→3680878；仅该条 play 与 playCapturedAt 更新 12-11，证据 `_forum_plays_2026-12-11.json`（sha256=62eb0810…）；其余条目保留原采集日，不称全量同期刷新或全片可播。FORUM_CHECKED=12-11。
- 期刊：`_refresh_magazines.py --today 2026-12-11 --workers 3 --timeout 8` 实际运行，13/19 成功（renwu、blogweekly、globalpeople、neweekly、atlantic、economist 受阻保留旧文章与原日期），逐刊证据在 `_magazines_refresh.json`；文章 URL 新增 24 / 移出 27 均有单篇明确日期支持，MAGAZINES_CHECKED=12-11，三类榜单语义未变。
- 基金：refresh 4/4 + `_apply_funds.py` → Public NAV changed: False，FUNDS_CHECKED=12-11 而 FUNDS_UPDATED 诚实维持 12-10；账户金额、日收益、持有收益、累计收益、余额宝快照与历史档案冻结，证据 `_funds_review_2026-12-11.json`。
- 首页/我的阅读/科研归档：构建后自检覆盖路由、收藏/已读/未看优先、持久化与科研双文件 digest；个人阅读数据未写入公开仓库。
