# 2026-12-25 全栏目维护记录

## 起点与边界
- 远端 main、本地 HEAD、origin/main 均为 `0451a0dbb1e4be0f5ab4d2206d90d30382b86d09`，未发现他人新推送。
- 工作树保留 12-20 中断轮次遗留的期刊、理工、基金改动及全部历史备份；本轮在其基础上继续，未覆盖 `cqut.js.bak`、`cqut.js.bak1220` 或历史 review。
- 科研 `research-data.json` / `research-details.json`、阅读与云同步保护文件无改动；未读取个人云密钥、未访问真实 D1、未调用付费模型。

## 内容核查与更新
- **校园通知**：核查主站学校要闻、工作动态、通知公告、部门通知、采购招标、人才培养、学术科研、学术讲座及化学化工学院等入口；对外合作、文化活动、研究生院部分列表/单篇本轮无可读正文，按受阻保留，不判死链。候选 56 条，镜像去重后实际新增 37 条，CQUT 776→813；`CQUT_UPDATED/CHECKED=2026-12-25`。`_merge_cqut_news.js` 幂等重算后相关 426 条（强 390 / 可能 36），默认仍展示全量。
- **模型榜**：Artificial Analysis 官方当前榜三次读取一致，模型卡 54→59，新增 Claude Opus 5.6 (max)=65、Claude Sonnet 5.6 (max)=59、Gemini Helium (xhigh)=55、Kimi K3.2 Flash (max)=44、SubQ Savant 1.5=38；20 个既有精确型号/档位分数同步变化。AA 前20成本、耗时、首 token 延迟和上下文按官方读数更新；v4.3/TB/SWE 历史与旧卡全部保留。证据：`_rank_review_2026-12-25.json`。
- **期刊**：实际运行 `_refresh_magazines.py --today 2026-12-25 --workers 3 --timeout 8`，13/19 成功；renwu、blogweekly、globalpeople、neweekly、atlantic、economist 受阻，保留旧文章和原日期。`MAGAZINES_CHECKED=2026-12-25`。
- **基金**：4/4 公开净值完整证据，应用后公开净值更新至 2026-12-25；账户金额、dayPL、holdPL、holdPct、cumulativePL、amtDate、navAt、余额宝及历史档案均未变。证据：`_funds_review_2026-12-25.json`（并保留 12-20 中断轮证据）。
- **成长讲坛**：B站官方 view API 完整响应核实 BV1va4y1s7k8，标题一致、view=3,682,816，仅更新该条 `play` 与独立采样日；`FORUM_CHECKED=2026-12-25`，`FORUM_UPDATED=2026-11-05`、全局播放采集日不变，未冒充全量同期。证据：`_forum_plays_2026-12-25.json`。
- **精选报名**：RoboMaster 官方单篇本轮受 WAF 阻挡，沿用已核实原文“2026-12-20 前提交报名表、本研均可”，截止已过且无延期证据，有据退役；新增重理工第二十届“挑战杯”校赛官方线索，硕士研究生可报，学院报送节点 2027-01-18（院内可能更早）；巴渝工匠仍无明确截止，继续保留。当前活跃 2 / 退役 12。证据：`_content_review_2026-12-25.json`。
- **全国赛事**：183 项身份基线不变；`COMP_CHECKED=2026-12-25`，未见新报名开放、延期或资格变更通知。
- **TED**：官方单篇标题与 November 2018 可读，页面未显示公开累计播放数；讲者署名与库内身份仍不一致，未改身份、年份或播放采样；`TED_CHECKED=2026-12-25`。
- **AI 学习**：逐一核查 49 个现有资源入口，44 个 HTTP 200，5 个暂不可达，按受阻保留，不删除、不猜课程状态。证据：`_learning_review_2026-12-25.json`。
- **日报**：索引与 2026-12-25 单篇 API 均 HTTP 200，索引 count=180，未改浏览器刷新逻辑。

## 验收
- `_build.py` 三份产物一致，理工内联 813 条。
- `_selfcheck.js`：600 通过 / 0 失败。
- CQUT scope：9/0；source freshness：51/0；cloud：82/0。
- 全部指定期刊、科研、preship、基金公开净值 Python/JS 回归通过。
- 发布前 `_preship.py --skip-remote`：8 通过 / 1 警告（仅有未提交改动）/ 0 失败。
