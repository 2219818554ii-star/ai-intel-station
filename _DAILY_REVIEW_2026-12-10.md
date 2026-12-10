# 2026-12-10 全栏目维护记录（WorkBuddy）

口径：以 `_WORKBUDDY_DAILY_INSTRUCTIONS.md` 文首「2026-11-12 用户变更」为最高优先级；内容日、来源数据日、核查日分开记录。

- 起点：API 无缓存核实远端 main = 本地 HEAD = origin/main = `477c366`（0/0），无人另推；`cqut.js.bak`、历史 `_DAILY_REVIEW_*` / `_funds_review_*` / `_RELEASE_REVIEW`、`_rank_apply` 草稿与 `funds_refresh_tmp.json` 原样保留，未夹带、未强推。
- 校园通知（全量覆盖）：逐栏核查学校首页、学校要闻 xxyw、工作动态 gzdt、学校通知 xxtz1、部门通知 bmtz、科研/教务/研究生院/学生工作/图书馆等 `/tzgg/bmtz/` 子栏目、招标 zbxx、人才培养 rcpy、学术科研 xsky、对外合作 dwhz、学术讲座 xsjz，以及化学化工学院首页与研究生院首页。今日 WebFetch 可读首页（不带查询串）、xxtz1、bmtz、xxyw/gzdt/rcpy/xsky/dwhz（部分需 `?x=1`）、各通知子栏目、zbxx、xsjz、chem 首页、yjsy 首页；文化活动 whhd 列表、chem 通知列表与 `?x=1&a=1`、yjsy 通知公告/学术活动列表及部分单篇返回「local fallback disabled」或无可读正文，按受阻保留、不判死链、不补造。按 URL + 标题/事件三重去重补收 29 条：12-10 新发 11（73584 入党积极分子结业考试单篇实证、73585 深圳教育局调研、73561 AI素养讲座、73586 天翼AI大赛闭幕式、73569 智能网联汽车大赛、73564 税收案例大赛、73567 产教科融合成果大赛、73582 科研经费认领单篇实证、73581 诚信考研班会、73570 交叉创新验收公示、73568 期刊谷分享会单篇实证）；12-09 新发与漏收 13（73554 新闻学堂、73549 新文科银奖、73560 IEEE代表团、73553 杨尚昆故里共建、73546 专题思政课、73547 FPGA竞赛三等奖、73559 弘毅讲坛831期、73557 科研启动基金任务书、73552 优创优帮选拔赛、73551 教改验收会地点变更、73550 四六级交通车、73544 申博推进会、73542 学科交叉中心推进会）；12-08 补漏 4（73516/73515 两江讲坛、5571 化工学院摄影比赛单篇实证、73504 四六级考试通知）；12-04 补漏 1（73558 弘毅讲坛826期）。73565/73564、73548/73549、73555/73553、5594/73559、73495/73568 为同事件或同名镜像不另收；公示中个人姓名与联系方式不复述。679→708 条；CQUT_UPDATED 由 12-09 推进至 12-10（真实增量）、CHECKED=12-10；`_merge_cqut_news.js` 幂等重算 rel 384（强 354 / 可能 30），默认全量展示。
- 日报 API：`/dailies?limit=3` 与 `/dailies/2026-12-10` 压缩头 HTTP 200，索引最新 12-10（Google 宣布 Gemini agent for business 全球推出），单篇正文可读；未改浏览器刷新逻辑。
- 模型与工具榜：两次独立读取 Artificial Analysis 官方当前榜，前 20 项精确型号/推理档位/Index 分与库内 12-09 选录逐项一致（榜首 Claude Fable 5.2 max=65、第20 Claude Haiku 5.5 max=37），官方仍标 MiniMax-M4 Max=47（同 12-05 证据型号）；成本/耗时/首 token 延迟实时抖动不当新分。无新模型与新 Index，只滚 RANK_CHECKED=12-10，UPDATED 维持 12-09。
- 全国赛事 183 项：cpipc 官网首页 WebFetch 可读，最新大赛通知仍为 2026-05 赛程与承办单位征集，12-03 三条为赛事新闻，未见新报名开放或退役公告；183 项身份基线不变，只滚 COMP_CHECKED=12-10。
- 精选报名：cpipc 无新报名/退役公告；重理工 RoboMaster 单篇今日 WebFetch 受阻（不判死链），沿用 12-08 已核实的 2026-12-20 报名表截止与本研均可；巴渝工匠仍无明确报名截止。2 条活跃、11 条退役身份与依据不变，只滚 MATCH_CHECKED=12-10。
- AI 学习：CS50 AI、Kaggle Learn、Learn Prompting、Elements of AI、deeplearning.ai 入口 HTTP 200；Google ML 速成课连接超时（出口问题，不判死链），不删收藏/已看。
- TED：`charlie_robinson_why_you_thought_school_was_a_waste_of_time` 单篇 WebFetch 可读，标题与 November 2018 一致，页面未显示公开累计播放数，署名 Janine Esbrand 与库内 Charlie Robinson 记录不符仍待独立复核；不改身份/年份/播放采样，只滚 TED_CHECKED=12-10。
- 成长讲坛：B站官方 view API（完整浏览器请求头）读取 BV1va4y1s7k8 HTTP 200 / apiCode 0，BV/标题与库内精确一致，播放 3680636→3680831；仅该条 play 与 playCapturedAt 更新 12-10，证据 `_forum_plays_2026-12-10.json`（sha256=93ad040f…）；其余条目保留原采集日，不称全量同期刷新或全片可播。FORUM_CHECKED=12-10。
- 期刊：`_refresh_magazines.py --today 2026-12-10 --workers 3 --timeout 8` 实际运行，13/19 成功（renwu、blogweekly、globalpeople、neweekly、atlantic、economist 受阻保留旧文章与原日期），逐刊证据在 `_magazines_refresh.json`；MAGAZINES_CHECKED=12-10，三类榜单语义未变。
- 基金：refresh 4/4 + `_apply_funds.py` → Public NAV changed: True，FUNDS_UPDATED/CHECKED=12-10；账户金额、日收益、持有收益、累计收益、余额宝快照与历史档案冻结，证据 `_funds_review_2026-12-10.json`。
- 首页/我的阅读/科研归档：构建后自检覆盖路由、收藏/已读/未看优先、持久化与科研双文件 digest；个人阅读数据未写入公开仓库。
