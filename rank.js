/* AI 情报站 - 实力排行榜数据（每日自动更新） */
/* 2026-12-26 真更新：两次独立 WebFetch 读取 Artificial Analysis 官方当前榜一致，前20新增 Ling 3.3 Flash (max)=41、Muse Wonder Full (max)=46、Muse Wonder (max)=40、Qwen4 Max=39、Mistral 5 Flash (max)=37；多张既有卡 Index 分变化（MiniMax-M4=43、Kimi K3.1 Pro=43、GLM-5.4 Max=37、MiMo-V2.6-Pro=27、Beam 1.0=15、Nemotron 3.5 Super VL=13 等）已同步。成本/耗时/首 token/上下文按当日官方读数更新，v4.3/TB/SWE 与旧卡全部保留，未核实价格/评级/TB 留空。 */
/* 2026-11-19 复核：罗浩要求每天检查即真更新。已据独立官方抓取补入当日新上榜的 10 张模型卡（含榜首 Claude Fable 5.2 (max)=65），AA选录20项同步更新；旧卡与v4.3历史、TB/SWE保留，新卡未核实字段留空，不冒充全榜即时刷新。 */
window.RANK_UPDATED = "2027-01-01";
/* 2026-11-15 复核：Artificial Analysis Intelligence Index 已到 v5.0.1（2026-11 发布，重评 CritPt v2）。本页已录 iaa 分数（Kimi K3.1 Pro 46、Claude Opus 5.5 59、GPT-6 Astra 57、Claude Sonnet 5.5 55、GPT-6.1 Sol 55、Gemini 4 Argon 50、Grok 4.7 35 等）与 v5.0.1 当前榜一致；但 11-05 之后新上榜的 Claude Fable 5.2（#1，Intelligence Index 65）、Gemini 4 Carbon、GPT-6.1 Terra 等尚未补入本页。本次仅滚 CHECKED、不滚 UPDATED，新条目择机补录，不冒充全量即时刷新。 */
window.RANK_CHECKED = "2027-01-02";
/* 2026-12-17 复核：两次 WebFetch 读取 Artificial Analysis 官方当前榜，前20项精确型号/推理档位/智能 Index 分与 12-16 选录逐项一致（榜首 Claude Fable 5.2 max=65、第20 Amazon Ergo=38）；官方仍标 MiniMax-M4 Max，与 12-05 证据同一型号沿用 iaaModel MiniMax-M4。单次成本/耗时/首 token 延迟实时抖动不当新分。无新模型与新 Index 分，RANK_UPDATED 维持 12-16，只滚 CHECKED=12-17。 */
/* 2026-11-16 复核：Artificial Analysis LLM Leaderboard 当前榜首仍为 Claude Fable 5.2 (max)=65，其后 Gemini 4 Carbon (high)=60、Claude Opus 5.5 (max)=59、GPT-6 Astra (max)=57、GPT-6.1 Sol (max)=55，本页已录模型 v5 分数与官方一致；新上榜项仍按 11-15 说明择机补录（涉及 _rank_review 证据与断言，属逻辑/设计范畴留 Codex），本次不滚 UPDATED、不改模型。 */
/* 2026-12-25 真更新：Artificial Analysis 官方当前榜三次读取一致，前20新增 Claude Opus 5.6、Claude Sonnet 5.6、Gemini Helium、Kimi K3.2 Flash、SubQ Savant 1.5；多张既有卡 Index 分变化，已同步模型卡与 AA 选录。成本/耗时/首 token/上下文按第三次官方读数更新，v4.3/TB/SWE 与旧卡保留。 */
window.RANK = {
  "models": [
    {
      "name": "Claude Fable 5.2",
      "vendor": "Anthropic（美国）",
      "price": "AA单次任务成本约$26.54（非API单价）；具体价格核对厂商官网",
      "iaa": 62,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Claude Fable 5.2 (max) = 65分，位列第1。价格栏为AA单次任务成本约$26.54（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Claude Fable 5.2 Max, Default Fallback = 62 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Fable 5.2 (max)"
    },
    {
      "name": "GPT-6.2 Astra",
      "vendor": "OpenAI（美国）",
      "price": "AA单次任务成本约$4.00（非API单价）；具体价格核对厂商官网",
      "iaa": 62,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：GPT-6.2 Astra (max) = 62分，位列第2。价格栏为AA单次任务成本约$4.00（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6.2 Astra (max)"
    },
    {
      "name": "GPT-6.3 Astra",
      "vendor": "OpenAI（美国）",
      "price": "AA 单次任务成本约 $6.13（非 API 单价）；具体价格本次未核实",
      "iaa": 61,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-14 两次独立读取 Artificial Analysis 官方当前榜：GPT-6.3 Astra (max) = 64分，位列第2；与库内 GPT-6.2 Astra (max)=62 为不同版本型号，不合并、不混档，旧卡与其历史分保留。仅精确型号/推理档位与 Index 分有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 GPT-6.3 Astra Max = 61 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6.3 Astra (max)"
    },
    {
      "name": "DeepSeek V4.1 Flash 1214",
      "vendor": "DeepSeek（中国）",
      "price": "AA 单次任务成本约 $0.86（非 API 单价）；具体价格本次未核实",
      "iaa": 40,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-16 两次独立读取 Artificial Analysis 官方当前榜：DeepSeek V4.1 Flash 1214 (max) = 41 分，位列第18；与库内 DeepSeek V4.1 Flash 1017 (max)=32 为不同版本型号，不合并、不混档，旧卡与其历史分保留。仅精确型号/推理档位与 Index 分有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 DeepSeek V4.1 Flash 1214 Max = 40 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "DeepSeek V4.1 Flash 1214 (max)"
    },
    {
      "name": "Gemini 4 Neon",
      "vendor": "Google（美国）",
      "price": "AA单次任务成本约$6.44（非API单价）；具体价格核对厂商官网",
      "iaa": 59,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Gemini 4 Neon (xhigh) = 61分，位列第3。价格栏为AA单次任务成本约$6.44（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。2026-11-25 复核：AA 官方当前榜同型号/推理档位分数为 62 分，已同步当前分；其余字段未在本轮重新认证。 2026-12-25 复核：Artificial Analysis 官方当前榜 Gemini 4 Neon Xhigh = 59 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini 4 Neon (xhigh)"
    },
    {
      "name": "Gemini 4 Carbon",
      "vendor": "Google（美国）",
      "price": "AA单次任务成本约$4.90（非API单价）；具体价格核对厂商官网",
      "iaa": 55,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Gemini 4 Carbon (high) = 60分，位列第4。价格栏为AA单次任务成本约$4.90（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Gemini 4 Carbon High = 55 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini 4 Carbon (high)"
    },
    {
      "name": "GPT-6.2 Sol",
      "vendor": "OpenAI（美国）",
      "price": "AA单次任务成本约$1.01（非API单价）；具体价格核对厂商官网",
      "iaa": 54,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：GPT-6.2 Sol (max) = 57分，位列第6。价格栏为AA单次任务成本约$1.01（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 GPT-6.2 Sol Max = 54 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6.2 Sol (max)"
    },
    {
      "name": "Gemini 4 Hydrogen",
      "vendor": "Google（美国）",
      "price": "AA单次任务成本约$3.16（非API单价）；具体价格核对厂商官网",
      "iaa": 51,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Gemini 4 Hydrogen (xhigh) = 54分，位列第8。价格栏为AA单次任务成本约$3.16（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Gemini 4 Hydrogen Xhigh = 51 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini 4 Hydrogen (xhigh)"
    },
    {
      "name": "GPT-6.1 Terra",
      "vendor": "OpenAI（美国）",
      "price": "AA单次任务成本约$0.96（非API单价）；具体价格核对厂商官网",
      "iaa": 47,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：GPT-6.1 Terra (max) = 51分，位列第9。价格栏为AA单次任务成本约$0.96（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 GPT-6.1 Terra Max = 47 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6.1 Terra (max)"
    },
    {
      "name": "Qwen4 Max",
      "vendor": "阿里巴巴 / 通义（中国）",
      "price": "AA单次任务成本约$3.27（非API单价）；具体价格核对厂商官网",
      "iaa": 39,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Qwen4 Max = 43分，位列第13。价格栏为AA单次任务成本约$3.27（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Qwen4 Max = 39 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Qwen4 Max"
    },
    {
      "name": "Muse Ember",
      "vendor": "Meta（美国）",
      "price": "AA单次任务成本约$0.14（非API单价）；具体价格核对厂商官网",
      "iaa": 36,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Muse Ember (max) = 36分，位列第15。价格栏为AA单次任务成本约$0.14（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Muse Ember (max)"
    },
    {
      "name": "Tencent Hy4",
      "vendor": "腾讯（中国）",
      "price": "AA单次任务成本约$1.03（非API单价）；具体价格核对厂商官网",
      "iaa": 32,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月19日核对AA官方当前榜：Tencent Hy4 = 35分，位列第17。价格栏为AA单次任务成本约$1.03（非API每百万单价），API价格/主观评级/TB2.1本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较。新模型无v4.3历史分，iaaHistorical.value留null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Tencent Hy4 = 32 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Tencent Hy4"
    },
    {
      "name": "Kimi K3.1 Pro",
      "vendor": "Moonshot / 月之暗面（中国）",
      "price": "具体API价格与可用性请核对厂商官网",
      "iaa": 43,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Kimi K3.1 Pro = 46分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月24日核对AA当前榜与10月23日官方评测公告：智能指数55，1M上下文；公告另列TB4.0为67%，不能填入本页TB2.1列。该公告称权重尚未发布，不能把未来开放计划写成已经开源。价格、产品可用性与主观等级本次不作推断。2026-11-25 复核：AA 官方当前榜同型号/推理档位分数为 47 分，已同步当前分；其余字段未在本轮重新认证。 2026-12-25 复核：Artificial Analysis 官方当前榜 Kimi K3.1 Pro Max = 43 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": 55,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Kimi K3.1 Pro"
    },
    {
      "name": "Claude Opus 5.5",
      "vendor": "Anthropic（美国）",
      "price": "API $4/$20 每百万",
      "iaa": 59,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Claude Opus 5.5 (max) = 59分。本轮为所示max档，不沿用此前with fallback档位的分数。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-22 发布，AA 智能指数 v4.3 最高分 58（超越 Fable 5.1 / Astra 的 53）；TB4.0 59.6%（xhigh，与 Astra 并列第一）。价格较 Opus 5 降 20%（$4/$20）。agentic 知识工作领先（AA-Briefcase 1822 Elo）。⚠ 本页 tb 列仍用 TB2.1 旧口径，Opus 5.5 无 TB2.1 公开分，故留空。中文偏弱。",
      "iaaHistorical": {
        "value": 58,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Opus 5.5 (max)"
    },
    {
      "name": "Claude Sonnet 5.5",
      "vendor": "Anthropic（美国）",
      "price": "API $2/$10 每百万",
      "iaa": 55,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "A",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Claude Sonnet 5.5 (max) = 55分。本轮为所示max档，不沿用此前with fallback档位的分数。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-28 发布，Opus 5.5 同门中杯（5 档 effort：low/medium/high/xhigh/max）；AA 智能指数 v4.3 = 56（max，仅次于 Opus 5.5 的 58，居 AA 榜第 2，较 Sonnet 5 +18 点）。定价 $2/$10，与 Sonnet 5 持平、比 Opus 5.5 便宜一半；1M 上下文、多模态（图/PDF），编码与 agent 强（TB4.0 64%）。⚠ 仅 TB4.0 公开分，无 TB2.1，tb 列留空；中文偏弱，且 max 档 token 消耗极大（约 193K/任务，AA 称史上最高）。",
      "iaaHistorical": {
        "value": 56,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Sonnet 5.5 (max)"
    },
    {
      "name": "Claude Fable 5.1",
      "vendor": "Anthropic（美国）",
      "price": "Pro $17–20/月；API $10/$50 每百万",
      "iaa": 49,
      "tb": 91.4,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "C",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Claude Fable 5.1 (max) = 49分。本轮为所示max档，不沿用此前with fallback档位的分数。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日核对AA官方当前榜：max with fallback智能指数53，与GPT-6 Astra(max)、Gemini4 Argon(high)同分；Opus5.5(max with fallback)为58，故不再称AA并列第一。TB2.1旧收录91.4%保留，与TB4.0不可直接比较。",
      "iaaHistorical": {
        "value": 53,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Fable 5.1 (max)"
    },
    {
      "name": "GPT-6 Astra",
      "vendor": "OpenAI（美国）",
      "price": "API $10/$50 每百万",
      "iaa": 57,
      "tb": 89.9,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "C",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：GPT-6 Astra (max) = 57分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日核对AA官方当前榜：max档智能指数53；同一型号xhigh为52、high为51，努力档位必须一同比较。本页tb列89.9%为TB2.1历史口径，本次未改。产品可用性、价格与科学题单成绩不由这次榜单核验推断。",
      "iaaHistorical": {
        "value": 53,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6 Astra (max)"
    },
    {
      "name": "Claude Opus 5",
      "vendor": "Anthropic（美国）",
      "price": "Pro $17–20/月；API $5/$25 每百万",
      "iaa": null,
      "tb": 89.1,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数51为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】投票榜 coding 冠军（image-to-WebDev 第一），价格仅 Fable 5.1 一半（$5/$25）；TB2.1 89.1%（TB4.0 49.0%）。英文/代码极强，中文偏弱。",
      "iaaHistorical": {
        "value": 51,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Claude Fable 5",
      "vendor": "Anthropic（美国）",
      "price": "Pro $17–20/月；API $10/$50 每百万",
      "iaa": null,
      "tb": 83.1,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "C",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数50为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】LMArena 文本盲测长期第一（体感最佳）；AA 50。配 Claude Code 时 SWE-bench Verified 达 95%。综合 S 但价格高。",
      "iaaHistorical": {
        "value": 50,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Claude Haiku 5.5",
      "vendor": "Anthropic（美国）",
      "price": "API $0.10/$0.50 每百万（≤100K tokens；>100K 为 $0.50/$2.50）",
      "iaa": 34,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "B",
        "多模态": "B",
        "长上下文": "B",
        "中文": "B",
        "性价比": "S",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Claude Haiku 5.5 (max) = 36分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-10-07 Anthropic 发布，Haiku 系列最新小模型（Opus 5.5 / Sonnet 5.5 同门最小档），面向成本敏感的高并发任务（摘要/分类/路由/子智能体/浏览器操作）。⚠ AA 智能指数 v4.3 = 43（Artificial Analysis 实测，max effort，182 个同级模型中第 2；来源 promtime 引 AA），运行成本较 Haiku 4.5 低约 75%。TB4.0 39.2%（xhigh）；无 TB2.1 公开分，tb 列留空。GDPval-AA v2.1 1620、OSWorld 2.1 72.4%、HLE(no tools)45.9%、FrontierCode 1.1 46.4%。1M 上下文、图文输入，首款支持可调 effort 的 Haiku；性价比 S，但非前沿模型。2026-11-25 复核：AA 官方当前榜同型号/推理档位分数为 37 分，已同步当前分；其余字段未在本轮重新认证。 2026-12-25 复核：Artificial Analysis 官方当前榜 Claude Haiku 5.5 Max = 34 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": 43,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Haiku 5.5 (max)"
    },
    {
      "name": "GPT-5.6 Sol",
      "vendor": "OpenAI（美国）",
      "price": "Plus $20/月；API $4/$20 每百万",
      "iaa": null,
      "tb": 89.5,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数47为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】AA 47、TB2.1 89.5%（与 Astra 同档）；⚠ TB4.0 掉到 39.9%，与 Astra 拉开 19.2 分。代码 Agent 指数 67，生态最全。中文与代码均强，性价比优于 Claude。",
      "iaaHistorical": {
        "value": 47,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "GPT-6 Sol",
      "vendor": "OpenAI（美国）",
      "price": "API $2/$10 每百万",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "A",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数48为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】2026-09-22 发布，GPT-5.6 Sol 的继任者（Codex / ChatGPT Work，非 Chat；API gpt-6-sol）；较 GPT-5.6 Sol 降价约 50%（约 $2/$10）。⚠ AA 智能指数 v4.3.2 官方确认 48（theairankings 9/22 复核，原「待核实」已核实）；TB2.1 暂无，tb 列留空。中文与代码均强，性价比提升明显.",
      "iaaHistorical": {
        "value": 48,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "GPT-6.1 Sol",
      "vendor": "OpenAI（美国）",
      "price": "API $2/$10 每百万",
      "iaa": 55,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "A",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：GPT-6.1 Sol (max) = 55分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-30 OpenAI DevDay 发布，GPT-6 Sol 的升级中杯（Codex / ChatGPT Work / API gpt-6.1-sol），距 GPT-6 Sol 仅一周。定价维持 $2/$10 不变，主打 agentic coding / 计算机操作 / 专业工作。⚠ AA 智能指数 v4.3 = 52（max，多源证实：theairankings 9/29 changelog、felloai、mlllm.io 引 Artificial Analysis「52 vs Astra 53 / Opus 5.5 58」、unifically 称 10th of 221 models），较 GPT-6 Sol(48) +4、仅低于 Astra(53) 1 分。据称 DeepSWE v1.1 75.2%、软件工程评测接近 Astra，成本仅约 Astra 1/5。TB2.1 暂无，tb 列留空；中文与代码均强，性价比突出。",
      "iaaHistorical": {
        "value": 52,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GPT-6.1 Sol (max)"
    },
    {
      "name": "GPT-5.6 Luna",
      "vendor": "OpenAI（美国）",
      "price": "API $0.10/$0.50 每百万",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "B",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "S",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数37为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】2026-09-22 与 GPT-6 Sol 同期发布，GPT-5.6 Sol 同门极致低价版（API $0.10/$0.50，约为 GPT-5.6 Sol 五折）；AA 智能指数 v4.3.2 = 37（同档 DeepSeek V4 Pro 36）。⚠ 定位轻量高-volume 场景，TB2.1 暂无，tb 列留空。性价比 S。",
      "iaaHistorical": {
        "value": 37,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Grok 4.6",
      "vendor": "xAI（美国）",
      "price": "API $2/$6 每百万",
      "iaa": null,
      "tb": 88.4,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "A",
        "长上下文": "B",
        "中文": "B",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数44为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】8 月后训练刷新，AA 跳至 44；TB2.1 88.4%。价格低、长任务回合少。中文/长上下文略逊。",
      "iaaHistorical": {
        "value": 44,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Grok 4.7",
      "vendor": "xAI（美国）",
      "price": "API $2/$6 每百万",
      "iaa": 34,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "A",
        "长上下文": "B",
        "中文": "B",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Grok 4.7 (xhigh) = 35分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-21 正式发布（GA），参数 2.1 万亿；AA 智能指数 v4.3 确认 46.4（xhigh，显示为 46），较 Grok 4.6 的 44 提升约 2 点；TB4.0 24.7%（high）。⚠ 无 TB2.1 公开分，tb 列留空；价格 $2/$6（xAI 定价）。 2026-12-25 复核：Artificial Analysis 官方当前榜 Grok 4.7 Xhigh = 34 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": 46,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Grok 4.7 (xhigh)"
    },
    {
      "name": "Muse Spark 1.3",
      "vendor": "Meta（美国）",
      "price": "闭源（开发者发布）",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "B",
        "中文": "C",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数48为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】2026-09-02 发布，AA 48（8 点跃升）；开发者发布、无消费端入口；agent 行全面落后（Meta 自家图）；TB4.0 约 33.3%（AA 口径）。英文生态为主。",
      "iaaHistorical": {
        "value": 48,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "MuseWonder (Full)",
      "vendor": "Meta（美国）",
      "price": "仅 MuseCode 订阅（Power $50/月、Maximum $200/月）",
      "iaa": 46,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "B",
        "性价比": "C",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Muse Wonder Full (max) = 50分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-10-13 Meta 发布（北京时间凌晨），Muse 系列满血旗舰；不按 token 售卖、仅 MuseCode 订阅（Power $50/月 / Maximum $200/月），面向最重编码 / 长程 agent / computer use。AA 智能指数 = 56（Artificial Analysis 实测，最高 effort；VentureBeat / The Signal / capitalandcompute 多源佐证，仅次于 Opus 5.5 的 58，超过 GPT-6 Astra / Gemini 4 Argon / Fable 5.1 的 53）。tb 列无可靠 TB2.1 分，留空。t 评级为基于定位的初步估计. 2026-12-25 复核：Artificial Analysis 官方当前榜 Muse Wonder Full Max = 46 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": 56,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Muse Wonder Full (max)"
    },
    {
      "name": "MuseWonder",
      "vendor": "Meta（美国）",
      "price": "API $4/$20 每百万（MetaModel API / MuseCode 开放）",
      "iaa": 40,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "A",
        "长上下文": "A",
        "中文": "B",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Muse Wonder (max) = 44分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-10-13 Meta 发布，Muse 系列标准前沿版（MuseWonderFull 的同门可调用档），通过 MetaModel API 与 MuseCode 开放。AA 智能指数 = 52（Artificial Analysis 实测，最高 effort；多源佐证，与 GPT-6.1 Sol 持平，仅低于 GPT-6 Astra / Gemini 4 Argon / Fable 5.1 的 53 与 Opus 5.5 58 / Sonnet 5.5 56）。tb 列无可靠 TB2.1 分，留空。t 评级为基于定位的初步估计. 2026-12-25 复核：Artificial Analysis 官方当前榜 Muse Wonder Max = 40 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": 52,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Muse Wonder (max)"
    },
    {
      "name": "GLM-5.3 / GLM-5.3-Flash",
      "vendor": "智谱 Zhipu（中国）",
      "price": "Flash 开源 MIT；API $0.15/$0.50 每百万",
      "iaa": null,
      "tb": 84.3,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "A",
        "中文": "S",
        "性价比": "A",
        "开源": "A"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。官方将GLM-5.3(max)32分与GLM-5.3-Flash28分分别列出，本合并卡不混填一个数。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数45为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】国产综合最强之一；Flash 版 8-26 发布即 MIT 开源、AA 42、性价比之王（列表价 $0.15/$0.50）。中文 S。",
      "iaaHistorical": {
        "value": 45,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Kimi K3",
      "vendor": "Moonshot AI（中国）",
      "price": "免费商用 / API 低价",
      "iaa": null,
      "tb": 85,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "A",
        "中文": "A",
        "性价比": "A",
        "开源": "A"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数44为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】AA 44、Terminal-Bench 85.0；长上下文与中文强，部分权重开源可自部署。",
      "iaaHistorical": {
        "value": 44,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Gemini 3.8 Flash",
      "vendor": "Google（美国）",
      "price": "API $0.75/$3.75 每百万（2027 起翻倍）",
      "iaa": 31,
      "tb": 87.6,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "S",
        "长上下文": "S",
        "中文": "A",
        "性价比": "A",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Gemini 3.8 Flash (high) = 31分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-02 发布，Google 当前主力 workhorse；多模态/超长上下文（1M）标杆，TB2.1 87.6%。⚠ TB4.0 仅 19.7%（新榜难度陡增，同模型跌幅最大）。价格友好（限时）。",
      "iaaHistorical": {
        "value": 41,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini 3.8 Flash (high)"
    },
    {
      "name": "Gemini 4 Argon",
      "vendor": "Google（美国）",
      "price": "API $2/$10 每百万（首发促销价，后续 $4/$20）",
      "iaa": 51,
      "tb": null,
      "t": {
        "综合": "S",
        "推理": "S",
        "代码": "S",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Gemini 4 Argon (high) = 50分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-09-30 Google DeepMind 发布（Koray Kavukcuoglu 署名），Gemini 4 系列首款旗舰，面向长周期软件工程 / 企业知识工作(法律·金融) / 网络安全防御。先经 Fairwind Program 向受信任网络防御者开放，后续向付费 API 与 Google AI Ultra 用户开放。亮点：100 万 token 输出上限、DeepSWE v1.1 77.9%（据 Google 发布材料）。⚠ AA 智能指数官方核实 = 53（felloai 10/1 引 Artificial Analysis，与 Astra 持平，仅次于 Opus 5.5 58 / Sonnet 5.5 56）；TB2.1 暂无，tb 列留空。本页已按核实值定级，t 评级维持基于定位的初步估计.2026-11-25 复核：AA 官方当前榜同型号/推理档位分数为 51 分，已同步当前分；其余字段未在本轮重新认证。",
      "iaaHistorical": {
        "value": 53,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini 4 Argon (high)"
    },
    {
      "name": "Gemini 3.1 Pro",
      "vendor": "Google（美国）",
      "price": "API $2/$12 每百万",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "S",
        "代码": "A",
        "多模态": "A",
        "长上下文": "S",
        "中文": "A",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数None为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】现仍在售的真正旗舰 Pro（3.5 Pro 一再跳票）；GPQA Diamond 94.3%、ARC-AGI-1 98%。最强纯推理与超长上下文，价格高于 Flash。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Qwen3.8-Max",
      "vendor": "阿里巴巴（中国）",
      "price": "闭源顶配 / Qwen3.8-Flash-Next 开源",
      "iaa": 34,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "A",
        "中文": "A",
        "性价比": "A",
        "开源": "A"
      },
      "note": "11月5日核对AA v5.0：Qwen3.8 Max (0902) = 34分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日核对AA官方当前榜：Qwen3.8 Max (0902)智能指数45，原收录40混淆了Max与Flash-Next等不同型号。tb列仍为Terminal-Bench2.1，未核得该型号旧版成绩，留空。",
      "iaaHistorical": {
        "value": 45,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Qwen3.8 Max (0902)"
    },
    {
      "name": "DeepSeek V4.1 Flash 1017 (max)",
      "vendor": "DeepSeek（中国）",
      "price": "API每百万token（错峰/高峰）：输入未命中$0.15/$0.30、命中$0.003/$0.006；输出$0.60/$1.20",
      "iaa": 32,
      "tb": null,
      "t": {},
      "note": "11月5日核对AA v5.0：DeepSeek V4.1 Flash 1017 (max) = 33分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月27日核对DeepSeek官方API：调用名deepseek-flash当前指向V4.1-Flash-1017，1M上下文，支持思考与非思考；默认思考high，也可显式关闭。AA45仍是1017的max档评测，不能套给本站JSON任务调整的非思考调用。需要本人API Key与账户额度；官方文档api-docs.deepseek.com，控制台platform.deepseek.com。价格依峰谷和缓存命中区分，本次未重测TB2.1或专项等级。2026-11-25 复核：AA 官方当前榜同型号/推理档位分数为 32 分，已同步当前分；其余字段未在本轮重新认证。",
      "iaaHistorical": {
        "value": 45,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "DeepSeek V4.1 Flash 1017 (max)"
    },
    {
      "name": "DeepSeek V4.1-Flash",
      "vendor": "DeepSeek（中国）",
      "price": "旧版历史快照；现行Flash API按量付费，价格见1017卡",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "A",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "A",
        "开源": "—"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数39为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】本卡保留旧版V4.1 Flash的AA max=39历史值，不代表当前官方API版本。10月27日官方文档说明deepseek-v4-flash与deepseek-v4-flash-vision-exp所对应原型号已退役，兼容请求由V4.1-Flash-1017承接并按Flash价格计费；新接入使用deepseek-flash。旧39分及专项等级保持原记录，不因兼容别名改成45分；原“限时预览”不再作为现行API状态。",
      "iaaHistorical": {
        "value": 39,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "DeepSeek V4 Pro",
      "vendor": "DeepSeek（中国）",
      "price": "开源免费 / API 低价",
      "iaa": 23,
      "tb": 78.7,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "A",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "S",
        "开源": "S"
      },
      "note": "11月5日核对AA v5.0：DeepSeek V4 Pro 0813 (max) = 23分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】DeepSWE 1.1 80.6%（开源权重最高）；性价比/开源双 S，可完全自部署。综合与英文稍弱。",
      "iaaHistorical": {
        "value": 36,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "DeepSeek V4 Pro 0813 (max)"
    },
    {
      "name": "Mistral Large 4 (预览)",
      "vendor": "Mistral（法国）",
      "price": "API $1.36/$4.18 每百万（预览价）",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "B",
        "多模态": "A",
        "长上下文": "B",
        "中文": "C",
        "性价比": "B",
        "开源": "A"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数38为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】2026-10-06 Mistral 发布公开预览版（代号 le Chonk）：1T 总参数 / 49B 激活、原生多模态（文本+图像），权重拟 10 月底开放（Apache 2.0 路线，待官方确认）。⚠ AA 智能指数 v4.3 = 38（Artificial Analysis 实测，称其为「美国与中国之外最聪明模型」），Cyber Index 50；官方自报 Harvey Legal Agent 15%、金融建模对标 Kimi K3。tb 列暂无可靠 TB2.1 分，留空。法语/欧洲合规强、中文弱，开放权重路线值得关注（本页以 AA 整数收录，t 评级为基于定位的初步估计）。",
      "iaaHistorical": {
        "value": 38,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Hunyuan 混元",
      "vendor": "腾讯（中国）",
      "price": "Hy4 Preview 开源（Apache 2.0）",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "B",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "B",
        "开源": "A"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数None为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】国产主力，中文与性价比均衡；Hy4 Preview 8-28 开源（770B，Apache 2.0），适合国内合规与本地化。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "Llama 4",
      "vendor": "Meta（美国）",
      "price": "开源权重",
      "iaa": null,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "B",
        "多模态": "B",
        "长上下文": "B",
        "中文": "C",
        "性价比": "B",
        "开源": "S"
      },
      "note": "11月5日官方AA v5.0未取得本卡对应型号与档位的精确匹配，当前分数留空。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】11月1日AA v5.0当前榜未找到与本卡名称和版本严格对应的结果，当前分数留空。v5于10月27日更换评测组合，不与旧v4.3分数直接比涨跌。原分数None为旧版历史记录。【以下为升级前历史说明，价格、专项等级与其他基准未在本轮重新认证】经典开源底座，生态与工具链最成熟；中文弱，是许多自部署方案的首选底模。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": null
    },
    {
      "name": "MiniMax-M3.1-Flash",
      "vendor": "MiniMax（中国）",
      "price": "API（本次未核价）",
      "iaa": 29,
      "tb": null,
      "t": {},
      "note": "11月5日核对AA v5.0：MiniMax-M3.1-Flash = 29分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月20日核对AA官方榜及10月19日评测更新：M3.1-Flash智能指数43、1M上下文。它与旧M3（29分）分开收录；本次未核验完整专项成绩、TB2.1与当前价格，因此均不猜填。",
      "iaaHistorical": {
        "value": 43,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "MiniMax-M3.1-Flash"
    },
    {
      "name": "MiniMax M3",
      "vendor": "MiniMax（中国）",
      "price": "开源权重 / API",
      "iaa": 19,
      "tb": null,
      "t": {
        "综合": "B",
        "推理": "B",
        "代码": "B",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "B",
        "开源": "A"
      },
      "note": "11月5日核对AA v5.0：MiniMax-M3 = 19分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日核对AA官方当前榜：MiniMax-M3智能指数29，补入原空值。该分只代表AA综合评测；开放权重与产品价格需另查厂商，不能由分数推断。",
      "iaaHistorical": {
        "value": 29,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "MiniMax-M3"
    },
    {
      "name": "Ling 3.1 Flash 1019",
      "vendor": "InclusionAI（中国）",
      "price": "API/权重开放与价格待核实",
      "iaa": 30,
      "tb": null,
      "t": {},
      "note": "11月5日核对AA v5.0：Ling 3.1 Flash 1019 = 30分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月23日核对AA官方当前榜与10月22日评测更新：1019独立版本智能指数44、上下文1.05M。旧Ling3.1模型卡不能证明1019权重已开放；本次未核实该版本API开放、价格、TB2.1及专项分级，均不猜填。",
      "iaaHistorical": {
        "value": 44,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Ling 3.1 Flash 1019"
    },
    {
      "name": "MiMo V2.6 Pro",
      "vendor": "小米 Xiaomi（中国）",
      "price": "开放权重（可自部署）",
      "iaa": 27,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "B",
        "中文": "B",
        "性价比": "A",
        "开源": "S"
      },
      "note": "11月5日核对AA v5.0：MiMo-V2.6-Pro = 30分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日直接核对AA官方当前榜：MiMo-V2.6-Pro智能指数46，已取得一手来源，撤去原“单一报道待复核”说明。tb列为TB2.1旧口径，尚无本次核实成绩，留空。",
      "iaaHistorical": {
        "value": 46,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "MiMo-V2.6-Pro"
    },
    {
      "name": "StepFun Step 5 Preview",
      "vendor": "阶跃星辰 StepFun（中国）",
      "price": "API 预览（权重拟 2026-10-15 释出）",
      "iaa": 29,
      "tb": null,
      "t": {
        "综合": "A",
        "推理": "A",
        "代码": "A",
        "多模态": "B",
        "长上下文": "B",
        "中文": "A",
        "性价比": "B",
        "开源": "—"
      },
      "note": "11月5日核对AA v5.0：Step 5 Preview = 29分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】10月19日核对AA官方当前榜：Step5 Preview智能指数44、1M上下文。10月15日拟开放权重是旧计划，本次未核实是否落实，不能据此改为已开源；TB2.1暂无核实成绩，留空。",
      "iaaHistorical": {
        "value": 44,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Step 5 Preview"
    },
    {
      "name": "Step 5",
      "vendor": "阶跃星辰 StepFun（中国）",
      "price": "AA 单次任务成本约 $2.53（非 API 单价）；具体价格本次未核实",
      "iaa": 37,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "12月1日核对 Artificial Analysis 官方当前榜：Step 5 = 40分，位列第15；与库内 Step 5 Preview（29分）是不同型号，不合并、不混档。仅精确型号与 Index 分经两次官方读取核实；API 价格、主观评级、TB2.1 未核实，故评级留「—」、tb 留空。新模型无 v4.3 历史分，iaaHistorical.value 留 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Step 5 = 37 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Step 5"
    },
    {
      "name": "Amazon Ergo",
      "vendor": "Amazon Frontier Model Research（美国）",
      "price": "AA 单次任务成本约 $1.67（非 API 单价）；具体价格本次未核实",
      "iaa": 35,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "12月2日核对 Artificial Analysis 官方当前榜：Amazon Ergo = 38分，位列第16；为 Amazon Frontier Model Research 发布的开源权重 MoE 模型，本站只记录官方 Index 分与单次任务成本，API 单价、主观评级、TB/SWE 未核实故留空。新模型无 v4.3 历史分，iaaHistorical.value 留 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Amazon Ergo = 35 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Amazon Ergo"
    },
    {
      "name": "Muse Ember 1.1",
      "vendor": "Meta（美国）",
      "price": "AA 单次任务成本约 $0.0773（非 API 单价）；具体价格本次未核实",
      "iaa": 37,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "12月9日两次独立读取 Artificial Analysis 官方当前榜：Muse Ember 1.1 (max) = 41分，位列第17；与本页既有 Muse Ember (max)=36 为不同型号，不合并、不混档，旧卡与其历史分保留。仅精确型号/推理档位与 Index 分有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Muse Ember 1.1 Max = 37 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Muse Ember 1.1 (max)"
    },
    {
      "name": "MiniMax-M4",
      "vendor": "MiniMax（中国）",
      "price": "AA 单次任务成本约 $1.74（非 API 单价）；具体价格本次未核实",
      "iaa": 43,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "12月5日核对 Artificial Analysis 官方当前榜两次：MiniMax-M4 = 47分，位列第12。新模型只记录精确型号与官方 Index 分，API 单价、主观评级、TB2.1 与 SWE 未核实故留空；无 v4.3 历史分，iaaHistorical.value 留 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 MiniMax-M4 Max = 43 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "MiniMax-M4"
    },
    {
      "name": "GLM-5.4 Max",
      "vendor": "智谱 Zhipu（中国）",
      "price": "AA 单次任务成本约 $5.08（非 API 单价）；具体价格本次未核实",
      "iaa": 37,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "12月5日核对 Artificial Analysis 官方当前榜两次：GLM-5.4 (max) = 42分，位列第16；与库内 GLM-5.3 / GLM-5.3-Flash 为不同型号，不合并、不混档。新模型只记录精确型号与官方 Index 分，API 单价、主观评级、TB2.1 与 SWE 未核实故留空；无 v4.3 历史分，iaaHistorical.value 留 null。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "GLM-5.4 Max"
    },
    {
      "name": "Reflection Beam",
      "vendor": "Reflection（美国）",
      "price": "开放权重（许可待官方确认）",
      "iaa": 15,
      "tb": null,
      "t": {
        "综合": "C",
        "推理": "C",
        "代码": "C",
        "多模态": "C",
        "长上下文": "C",
        "中文": "C",
        "性价比": "B",
        "开源": "A"
      },
      "note": "11月5日核对AA v5.0：Beam 1.0 = 18分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-10-16 Reflection 发布首款模型 Beam（Beam 1.0），为其首个模型发布。⚠ AA 智能指数 v4.3 = 30（Artificial Analysis 官方 changelog；AA 称其为美国开放权重模型第 2），仅单一官方来源、分数待复核；tb 列无可靠 TB2.1 分，留空。定位开放权重新锐，实际智能处于下游梯队，t 评级为基于定位的初步估计。",
      "iaaHistorical": {
        "value": 30,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Beam 1.0"
    },
    {
      "name": "NVIDIA Nemotron 3.5 Super VL",
      "vendor": "NVIDIA（美国）",
      "price": "开放权重",
      "iaa": 13,
      "tb": null,
      "t": {
        "综合": "C",
        "推理": "C",
        "代码": "C",
        "多模态": "B",
        "长上下文": "C",
        "中文": "C",
        "性价比": "B",
        "开源": "A"
      },
      "note": "11月5日核对AA v5.0：Nemotron 3.5 Super VL = 14分。v5与旧v4.3不作直接涨跌比较；历史快照独立保留。【此前说明，未在本轮重测其余价格、专项等级或TB/SWE】2026-10-15 NVIDIA 发布 Nemotron 3.5 Super VL（视觉-语言大模型），AA 智能指数 v4.3 = 26（Artificial Analysis 官方 changelog，称其为当前美国领先开放权重模型）；同批 Nemotron 3.5 Bolt 74B-A9B = 21、Upstage Solar Pro 4 = 27。⚠ tb 列无可靠 TB2.1 分，留空；定位开放权重视觉-语言底座，t 评级为基于定位的初步估计。",
      "iaaHistorical": {
        "value": 26,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Nemotron 3.5 Super VL"
    },
    {
      "name": "Mistral 5 Flash Max",
      "vendor": "Mistral AI（法国）",
      "price": "AA 单次任务成本约 $0.83（非 API 单价）；具体价格本次未核实",
      "iaa": 37,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-18 两次独立读取 Artificial Analysis 官方当前榜：Mistral 5 Flash (max) = 40 分，位列第20；与库内既有 Mistral 5 Flash 系列为不同精确型号/推理档位，不合并、不混档，旧卡与历史分保留。仅精确型号/推理档位与 Index 分有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Mistral 5 Flash Max = 37 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Mistral 5 Flash (max)"
    },
    {
      "name": "Claude Opus 5.6",
      "vendor": "Anthropic（美国）",
      "price": "AA 单次任务成本约 $11.54（非 API 单价）；厂商与 API 价格本次未核实",
      "iaa": 65,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-25 两次独立读取 Artificial Analysis 官方当前榜，并在第三次读取中核对任务指标：Claude Opus 5.6 (max) = 65 分，官方第 1 位。仅精确型号/推理档位、Index 分与 AA 单次任务成本有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Claude Opus 5.6 Max, Default Fallback = 65 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Opus 5.6 (max)"
    },
    {
      "name": "Claude Sonnet 5.6",
      "vendor": "Anthropic（美国）",
      "price": "AA 单次任务成本约 $7.96（非 API 单价）；厂商与 API 价格本次未核实",
      "iaa": 59,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-25 两次独立读取 Artificial Analysis 官方当前榜，并在第三次读取中核对任务指标：Claude Sonnet 5.6 (max) = 59 分，官方第 5 位。仅精确型号/推理档位、Index 分与 AA 单次任务成本有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Claude Sonnet 5.6 Max, Default Fallback = 59 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Claude Sonnet 5.6 (max)"
    },
    {
      "name": "Gemini Helium",
      "vendor": "Google（美国）",
      "price": "AA 单次任务成本约 $3.80（非 API 单价）；厂商与 API 价格本次未核实",
      "iaa": 55,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-25 两次独立读取 Artificial Analysis 官方当前榜，并在第三次读取中核对任务指标：Gemini Helium (xhigh) = 55 分，官方第 7 位。仅精确型号/推理档位、Index 分与 AA 单次任务成本有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Gemini Helium Xhigh = 55 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Gemini Helium (xhigh)"
    },
    {
      "name": "Kimi K3.2 Flash",
      "vendor": "Moonshot / 月之暗面（中国）",
      "price": "AA 单次任务成本约 $1.64（非 API 单价）；厂商与 API 价格本次未核实",
      "iaa": 44,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-25 两次独立读取 Artificial Analysis 官方当前榜，并在第三次读取中核对任务指标：Kimi K3.2 Flash (max) = 44 分，官方第 12 位。仅精确型号/推理档位、Index 分与 AA 单次任务成本有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 Kimi K3.2 Flash Max = 44 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Kimi K3.2 Flash (max)"
    },
    {
      "name": "SubQ Savant 1.5",
      "vendor": "未核实",
      "price": "AA 单次任务成本约 $0.92（非 API 单价）；厂商与 API 价格本次未核实",
      "iaa": 38,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-25 两次独立读取 Artificial Analysis 官方当前榜，并在第三次读取中核对任务指标：SubQ Savant 1.5 = 38 分，官方第 18 位。仅精确型号/推理档位、Index 分与 AA 单次任务成本有据，API 单价、主观评级、TB/SWE 未核实故留空，v4.3 历史值 null。 2026-12-25 复核：Artificial Analysis 官方当前榜 SubQ Savant 1.5 = 38 分，已同步当前 Index；其余价格、专项评级、TB/SWE 未在本轮重新认证。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "SubQ Savant 1.5"
    },
    {
      "name": "Ling 3.3 Flash",
      "vendor": "未核实",
      "price": "AA 单次任务成本未显示（--）；厂商与 API 价格本次未核实",
      "iaa": 41,
      "tb": null,
      "t": {
        "综合": "—",
        "推理": "—",
        "代码": "—",
        "多模态": "—",
        "长上下文": "—",
        "中文": "—",
        "性价比": "—",
        "开源": "—"
      },
      "note": "2026-12-26 两次独立 WebFetch 读取 Artificial Analysis 官方当前榜：Ling 3.3 Flash = 41 分，官方第 15 位。仅精确型号/推理档位与智能 Index 有据，单次任务成本/耗时/首 token 延迟未显示，API 单价、主观评级、TB/SWE 留空，v4.3 历史值 null。",
      "iaaHistorical": {
        "value": null,
        "version": "4.3",
        "snapshotAsOf": "2026-10-27"
      },
      "iaaVersion": "5.0",
      "iaaModel": "Ling 3.3 Flash"
    },
{
        "name": "Grok 5",
        "vendor": "xAI（美国）",
        "price": "AA单次任务成本约$2.98（非API单价）；具体价格核对厂商官网",
        "iaa": 60,
        "tb": null,
        "t": {
            "综合": "—",
            "推理": "—",
            "代码": "—",
            "多模态": "—",
            "长上下文": "—",
            "中文": "—",
            "性价比": "—",
            "开源": "—"
        },
        "note": "2027-01-01 核对 Artificial Analysis 官方当前榜：Grok 5 High = 60 分，位列第4，单次任务成本约$2.98、耗时4.5分钟、首token 17.70秒、上下文500k。API价格/主观评级/TB本次未核实，故评级留「—」、tb留空。v5与旧v4.3不作直接涨跌比较，新模型无v4.3历史分，iaaHistorical.value留null。",
        "iaaHistorical": {
            "value": null,
            "version": "4.3",
            "snapshotAsOf": "2026-10-27"
        },
        "iaaVersion": "5.0",
        "iaaModel": "Grok 5 (high)"
    }
  ],
  "tools": [
    {
      "name": "Claude Code",
      "model": "按账号可用的 Claude 模型选择",
      "price": "订阅或API计费，以官方方案为准",
      "tb": 89.1,
      "sv": 95,
      "t": {
        "上手": "B",
        "开源": "—"
      },
      "note": "10月20日核对官方文档：支持终端、IDE扩展、桌面与网页，可读写项目、运行命令、使用子代理及hooks。表中TB2.1与SWE为历史模型/工具配对记录，不能代表当前默认模型；成本随模型、任务和方案变化。"
    },
    {
      "name": "OpenAI Codex",
      "model": "按账号可用模型选择",
      "price": "ChatGPT订阅或API计费，以官方方案为准",
      "tb": 89.5,
      "sv": 88.7,
      "t": {
        "上手": "B",
        "开源": "—"
      },
      "note": "官方文档提供本地桌面、CLI、IDE扩展及云端项目工作流，具体能力依账号和环境。TB2.1历史收录89.5%；SWE历史配对见独立榜单，不把旧成绩归给当前默认模型。"
    },
    {
      "name": "opencode",
      "model": "可配置模型与供应商",
      "price": "客户端开源；模型费用依供应商",
      "tb": null,
      "sv": null,
      "t": {
        "上手": "C",
        "开源": "S"
      },
      "note": "官方文档支持在终端中使用编码代理、配置模型与供应商、连接开发工具。适合需要自行选择模型的项目；实际表现取决于模型与配置，本次未取得同口径可比较的成绩。"
    },
    {
      "name": "Cursor",
      "model": "按账号可用模型选择",
      "price": "以官方订阅和用量方案为准",
      "tb": null,
      "sv": 74.1,
      "t": {
        "上手": "A",
        "开源": "—"
      },
      "note": "官方文档提供编辑器Agent、规则、MCP与CLI等入口，适合结合代码编辑器查看和修改项目。表中SWE74.1为历史记录，本次未核得当前同环境新成绩。"
    },
    {
      "name": "Gemini CLI",
      "model": "可用Gemini模型，依账号与配置",
      "price": "额度和计费依认证方式与官方方案",
      "tb": 70.7,
      "sv": 80.6,
      "t": {
        "上手": "B",
        "开源": "—"
      },
      "note": "官方文档支持终端代码理解、文件操作、命令执行和MCP，可按任务选模型。旧TB70.7与SWE80.6只代表原历史配对；不沿用固定免费请求数或跨工具优劣结论。"
    },
    {
      "name": "GitHub Copilot",
      "model": "可用模型依方案、客户端和组织策略",
      "price": "免费与付费方案，以官方额度为准",
      "tb": null,
      "sv": null,
      "t": {
        "上手": "A",
        "开源": "—"
      },
      "note": "官方文档提供代码建议、问答、评审及任务代理，可结合issues与PR工作流；功能取决于方案、客户端和组织设置。学生等资格用户可查看官方免费访问条件。"
    },
    {
      "name": "Google Antigravity",
      "model": "以账号当前可用模型为准",
      "price": "以官方当前方案为准",
      "tb": 71.2,
      "sv": 79.4,
      "t": {
        "上手": "A",
        "开源": "—"
      },
      "note": "官方文档提供Antigravity的产品与开发工作流入口。表中TB71.2/SWE79.4为历史记录；本次未取得当前模型、环境一致的速度与质量对照，不据旧吞吐量排名。"
    },
    {
      "name": "Cline / Aider",
      "model": "可配置云端或本地模型",
      "price": "依所选服务、模型与方案计费",
      "tb": null,
      "sv": null,
      "t": {
        "上手": "B",
        "开源": "S"
      },
      "note": "官方文档中Cline提供编辑器、终端等代理入口；Aider侧重终端结对编程和Git工作流。二者分别配置模型与权限，开源客户端不等于模型调用免费；本次无同口径成绩。"
    }
  ],
  "combos": [
    {
      "name": "Claude Code + Claude Fable 5 / Opus 5",
      "score": "S",
      "note": "历史工具与模型配对。SWE Verified95%与TB2.1 89.1%来自不同旧配对；选择前核对当前可用模型、成本和自己的项目效果，不视为当前综合榜首。"
    },
    {
      "name": "Codex CLI + GPT-5.6 Sol",
      "score": "S",
      "note": "历史模型配对，TB2.1收录89.5%。可从本地CLI或云端项目工作流入手，当前可选模型与权限以账号和官方文档为准。"
    },
    {
      "name": "opencode + 任意模型（如 Claude/GPT/Gemini/本地）",
      "score": "A",
      "note": "适合希望自行选择模型与供应商的终端工作流；质量和费用随底层模型、项目及代理配置变化。本站未取得可与其他组合直接比较的新成绩。"
    },
    {
      "name": "Cursor + 前沿模型",
      "score": "A",
      "note": "适合希望在代码编辑器内检查修改、按需调用Agent的工作流。先用自己的项目试验，再按方案、模型和使用量评估是否合适。"
    },
    {
      "name": "Google Antigravity + Gemini",
      "score": "A",
      "note": "适合从官方文档了解其开发工作流。旧模型吞吐量不代表当前组合，本次未取得同环境可比较的新速度或质量成绩。"
    },
    {
      "name": "Gemini CLI + Gemini 3.1/3.8",
      "score": "B",
      "note": "历史组合名称保留供追溯；当前按账号可用的Gemini模型配置。先核对认证方式、免费额度和计费，再在自己的任务上试用。"
    },
    {
      "name": "GitHub Copilot + 多模型",
      "score": "B",
      "note": "适合已在GitHub上管理代码、issues与PR的团队。具体模型、代理功能和免费资格依账号及组织策略，不作跨产品最低价承诺。"
    }
  ],
  "tables": {
    "aa": {
      "title": "Artificial Analysis v5.0 | 2027-01-01 官网默认榜单前20项",
      "unit": "分",
      "version": "5.0",
      "rows": [
              [
                      "Claude Opus 5.6 Max, Default Fallback",
                      65,
                      "$11.54",
                      "27.2",
                      "140.50",
                      "1M"
              ],
              [
                      "Claude Fable 5.2 Max, Default Fallback",
                      62,
                      "$32.67",
                      "51.9",
                      "257.39",
                      "1M"
              ],
              [
                      "GPT-6.3 Astra Max",
                      61,
                      "$9.33",
                      "19.3",
                      "191.39",
                      "1M"
              ],
              [
                      "Grok 5 High",
                      60,
                      "$2.98",
                      "4.5",
                      "17.70",
                      "500k"
              ],
              [
                      "Gemini 4 Neon Xhigh",
                      59,
                      "$10.79",
                      "23.5",
                      "53.84",
                      "1M"
              ],
              [
                      "Claude Sonnet 5.6 Max, Default Fallback",
                      59,
                      "$7.96",
                      "22.5",
                      "124.59",
                      "1M"
              ],
              [
                      "Gemini 4 Carbon High",
                      55,
                      "$8.74",
                      "28.9",
                      "68.79",
                      "1M"
              ],
              [
                      "Gemini Helium Xhigh",
                      55,
                      "$3.78",
                      "12.3",
                      "28.54",
                      "1M"
              ],
              [
                      "GPT-6.2 Sol Max",
                      54,
                      "$1.14",
                      "9.6",
                      "73.38",
                      "1M"
              ],
              [
                      "Gemini 4 Hydrogen Xhigh",
                      51,
                      "$3.72",
                      "14.8",
                      "47.80",
                      "1M"
              ],
              [
                      "GPT-6.1 Terra Max",
                      47,
                      "$1.08",
                      "15.5",
                      "170.25",
                      "1M"
              ],
              [
                      "Muse Wonder Full Max",
                      46,
                      "--",
                      "--",
                      "--",
                      "1M"
              ],
              [
                      "Kimi K3.2 Flash Max",
                      44,
                      "$1.13",
                      "32.7",
                      "39.76",
                      "1M"
              ],
              [
                      "MiniMax-M4 Max",
                      43,
                      "$1.80",
                      "38.6",
                      "130.88",
                      "1M"
              ],
              [
                      "Kimi K3.1 Pro Max",
                      43,
                      "$4.55",
                      "35.6",
                      "146.91",
                      "1M"
              ],
              [
                      "Ling 3.3 Flash",
                      41,
                      "$4.58",
                      "16.3",
                      "13.16",
                      "1M"
              ],
              [
                      "Muse Wonder Max",
                      40,
                      "$8.32",
                      "8.0",
                      "12.17",
                      "1M"
              ],
              [
                      "DeepSeek V4.1 Flash 1214 Max",
                      40,
                      "$1.17",
                      "21.8",
                      "30.40",
                      "1M"
              ],
              [
                      "Qwen4 Max",
                      39,
                      "$2.38",
                      "22.0",
                      "80.39",
                      "984k"
              ],
              [
                      "SubQ Savant 1.5",
                      38,
                      "$0.92",
                      "32.9",
                      "65.84",
                      "4M"
              ]
      ],
      "showTaskMetrics": true
    },
    "tb": {
      "title": "Terminal-Bench 2.1 · 历史收录Top10（2026-09；官方当前为4.0，本次未刷新旧分）",
      "capturedAt": "2026-09",
      "unit": "%",
      "rows": [
        [
          "Claude Fable 5.1",
          91.4
        ],
        [
          "GPT-6 Astra",
          89.9
        ],
        [
          "GPT-5.6 Sol",
          89.5
        ],
        [
          "Claude Opus 5",
          89.1
        ],
        [
          "Grok 4.6",
          88.4
        ],
        [
          "GPT-5.6 Terra",
          88
        ],
        [
          "Gemini 3.8 Flash",
          87.6
        ],
        [
          "Kimi K3",
          85
        ],
        [
          "GLM-5.3-Flash",
          84.3
        ],
        [
          "DeepSeek V4 Pro",
          78.7
        ]
      ]
    },
    "swe": {
      "title": "SWE-bench Verified · 历史收录（2026-08；本次未取得同口径新分数）",
      "unit": "%",
      "capturedAt": "2026-08",
      "rows": [
        [
          "Claude Code + Fable 5 — Verified",
          95
        ],
        [
          "Codex + GPT-5.5 — Verified",
          88.7
        ],
        [
          "Claude Code + Opus 4.8 — Verified",
          88.6
        ],
        [
          "Gemini CLI + Gemini 3.1 Pro — Verified",
          80.6
        ]
      ]
    },
    "swe_pro": {
      "title": "SWE-bench Pro · 历史收录（2026-08；本次未取得同口径新分数）",
      "unit": "%",
      "capturedAt": "2026-08",
      "rows": [
        [
          "Claude Code + Fable 5 — Pro",
          80.3
        ],
        [
          "Codex + GPT-5.5 — Pro",
          58.6
        ],
        [
          "Gemini CLI + Gemini 3.1 Pro — Pro",
          54.2
        ]
      ]
    }
  },
  "aaVersion": "5.0",
  "aaHistory": {
    "version": "4.3",
    "snapshotAsOf": "2026-10-27",
    "notice": "以下为升级前保留的v4.3快照，不能与当前v5.0比较或合并排序。",
    "rows": [
      [
        "Claude Opus 5.5 (max with fallback)",
        58
      ],
      [
        "Claude Sonnet 5.5 (max with fallback)",
        56
      ],
      [
        "Muse Wonder Full (max)",
        56
      ],
      [
        "Kimi K3.1 Pro",
        55
      ],
      [
        "Claude Fable 5.1 (max with fallback)",
        53
      ],
      [
        "GPT-6 Astra (max)",
        53
      ],
      [
        "Gemini 4 Argon (high)",
        53
      ],
      [
        "GPT-6.1 Sol (max)",
        52
      ],
      [
        "Muse Wonder (max)",
        52
      ],
      [
        "Muse Spark 1.3 (max) · 10/23历史值",
        48
      ],
      [
        "Grok 4.7 (xhigh)",
        46
      ],
      [
        "MiMo-V2.6-Pro",
        46
      ],
      [
        "Qwen3.8 Max (0902)",
        45
      ],
      [
        "DeepSeek V4.1 Flash 1017 (max)",
        45
      ],
      [
        "GLM-5.3 (max)",
        45
      ],
      [
        "Ling 3.1 Flash 1019",
        44
      ],
      [
        "Step 5 Preview",
        44
      ],
      [
        "Kimi K3 (max) · 10/23历史值",
        44
      ],
      [
        "Claude Haiku 5.5 (max)",
        43
      ],
      [
        "MiniMax-M3.1-Flash",
        43
      ]
    ]
  }
};

/* 局部核验边界：AA日期不代表旧TB/SWE/订阅价格全部重新核验。 */
window.RANK_CHECK_NOTE = "11月20日核对 Artificial Analysis 官网默认榜单，更新前20项及原站型号档位，并补充基准任务成本、耗时、首个答案 token 延迟和上下文。模型卡沿用此前有单独证据的采样，历史基准与工具评级仍按原口径展示。 2026-11-24 复核：官网当前榜前20项精确型号/推理档位/智能 Index 分与库内 11-20 选录逐项一致（榜首 Claude Fable 5.2 (max)=65），无新模型、无新 Index 分；单次任务的成本/耗时/首 token 延迟自身实时抖动，未当作新分数写入。RANK_CHECKED 滚至 11-24，UPDATED 维持 11-20。 2026-11-25 真更新：独立读取 Artificial Analysis 官方当前榜两次，5 个精确型号/推理档位的 Index 分发生变化（Gemini 4 Neon xhigh 61→62、Gemini 4 Argon high 50→51、Kimi K3.1 Pro 46→47、Claude Haiku 5.5 max 36→37、DeepSeek V4.1 Flash 1017 max 33→32），已同步 5 张模型卡与 AA 选录表并生成当日 review；榜首 Fable 5.2 (max)=65 不变。单次任务成本/耗时/首 token 延迟仍属实时抖动，保留 11-20 快照、不冒充今日重测；v4.3/TB/SWE 历史与其余卡片全部保留。 2026-11-26 复核：Artificial Analysis 官方当前榜前20项精确型号/推理档位/Index 分与库内 11-25 选录逐项一致（榜首 Fable 5.2 max=65）；单次任务成本/耗时/延迟实时抖动，不当作新分数写入。RANK_CHECKED 滚至 11-26，RANK_UPDATED 维持 11-25。 2026-11-27 复核：Artificial Analysis 官方当前榜前20项精确型号/推理档位/智能 Index 分与库内 11-25 选录逐项一致（榜首 Fable 5.2 max=65）；单次任务成本/耗时/延迟实时抖动，不当作新分数写入。RANK_CHECKED 滚至 11-27，RANK_UPDATED 维持 11-25。 2026-11-28 复核：Artificial Analysis 官方当前榜前20项精确型号/推理档位/智能 Index 分与库内 11-25 选录逐项一致（榜首 Claude Fable 5.2 (max)=65）；单次任务成本/耗时/延迟持续实时抖动，不当作新分数写入。RANK_CHECKED 滚至 11-28，RANK_UPDATED 维持 11-25。 2026-11-29 复核：Artificial Analysis 官方当前榜前20项精确型号/推理档位/智能 Index 分与库内 11-25 选录逐项一致（榜首 Claude Fable 5.2 (max)=65）；单次任务成本/耗时/首 token 延迟实时抖动，不当作新分数写入。RANK_CHECKED 滚至 11-29，RANK_UPDATED 维持 11-25。 2026-12-01 真更新：两次独立读取 Artificial Analysis 官方当前榜，榜首仍 Claude Fable 5.2 (max)=65，其余既有型号 Index 分未变；官方前20新出现「Step 5」=40（与库内 Step 5 Preview=29 为不同型号），已新增独立模型卡并替换 AA 选录第15行，GLM-5.3 (max)=32 仍在官方榜（第21位）且模型卡与历史分完整保留，仅按当前前20口径退出选录。新卡仅精确型号/Index 分有据，API 价格、评级、TB/SWE 留空不编，v4.3 历史值 null。新行单次任务成本/耗时/延迟来自当日官方读数，其余行仍沿用 11-20 快照，不把抖动当新分。生成 _rank_review_2026-12-01.json，aaApplied 与选录逐项一致；RANK_UPDATED/CHECKED=12-01。 2026-12-02 真更新：Artificial Analysis 官方当前榜前20新增 Amazon Ergo=38（第16位，与库内既有型号不重复），已新增独立模型卡并插入 AA 选录；DeepSeek V4.1 Flash 1017 (max)=32 官方降至第21位，按当前前20口径退出选录但卡片与历史分保留，GLM-5.3 (max)=32 官方第22位同样保留卡片。其余既有型号/推理档位 Index 分未变，单次成本/耗时/首 token 延迟持续抖动不当新分；新卡只记录精确型号与官方 Index，API 单价、评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-02.json；RANK_UPDATED/CHECKED=12-02。 2026-12-03 复核：Artificial Analysis 官方当前榜两次独立读取一致，前20项精确型号/推理档位/智能 Index 分与库内 12-02 选录逐项一致（榜首 Claude Fable 5.2 (max)=65）；单次任务成本/耗时/首 token 延迟持续实时抖动，不当作新分数写入。RANK_CHECKED 滚至 12-03，RANK_UPDATED 维持 12-02。 2026-12-05 真更新：Artificial Analysis 官方当前榜两次 WebFetch 独立读取一致，前20新增 MiniMax-M4=47（第12位）与 GLM-5.4 (max)=42（第16位），均已新增独立模型卡并插入 AA 选录；Grok 4.7 (xhigh)=35 与 Tencent Hy4=35 降至官方第21/22位，按前20口径退出选录但卡片与历史分保留。其余既有型号/档位 Index 分未变，单次成本/耗时/首 token 延迟实时抖动不当新分；新卡仅精确型号与官方 Index 有据，API 单价、评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-05.json；RANK_UPDATED/CHECKED=12-05。 2026-12-06 复核：两次独立读取 Artificial Analysis 官方当前榜，前20项精确型号/推理档位/智能 Index 分与库内 12-05 选录逐项一致（榜首 Claude Fable 5.2 max=65、第20 Muse Ember Max=36）；单次任务成本/耗时/首 token 延迟持续实时抖动，不当作新分数写入。无新模型与新 Index 分，只滚 RANK_CHECKED=12-06，RANK_UPDATED 维持 12-05。 2026-12-07 复核：两次独立读取 Artificial Analysis 官方榜，前20项精确型号/推理档位/Index 与 12-05 选录逐项一致（Fable5.2 max=65、第20 Muse Ember Max=36）；成本/耗时/首 token 延迟仍实时抖动，不当新分。只滚 RANK_CHECKED=12-07，RANK_UPDATED 维持 12-05。 2026-12-08 复核：两次独立读取 Artificial Analysis 官方当前榜，前20项精确型号/推理档位/Index 与 12-05 选录逐项一致（Fable5.2 max=65、第20 Muse Ember Max=36），成本/耗时/首 token 延迟抖动不当新分；无新模型与新 Index 分，只滚 RANK_CHECKED=12-08，RANK_UPDATED 维持 12-05。 2026-12-09 真更新：两次独立读取 Artificial Analysis 官方当前榜一致，前20新增 Muse Ember 1.1 (max)=41（第17位，与库内 Muse Ember (max)=36 为不同型号），已新增独立模型卡并插入 AA 选录；Muse Ember Max 降至榜外、卡片与历史分保留。GLM-5.4 Max、Step 5、Amazon Ergo、Claude Haiku 5.5 Max 的名称与 Index 分未变，单次任务成本/耗时/延迟抖动不当新分，沿用上一快照；官方今日将 MiniMax-M4 标为「MiniMax-M4 Max」，分数仍 47 且与 12-05 证据同一型号，卡片标签保留以免混档。新卡仅精确型号与 Index 有据，API 单价、主观评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-09.json；RANK_UPDATED/CHECKED=12-09。 2026-12-10 复核：两次独立读取 Artificial Analysis 官方当前榜一致，前20项精确型号/推理档位/智能 Index 分与库内 12-09 选录逐项一致（榜首 Claude Fable 5.2 max=65、第20 Claude Haiku 5.5 max=37），官方仍将 MiniMax-M4 标为「MiniMax-M4 Max」且分数 47 与 12-05 证据同型号；单次成本/耗时/首 token 延迟持续抖动，不当作新分数写入。无新模型与新 Index 分，只滚 RANK_CHECKED=12-10，RANK_UPDATED 维持 12-09。 2026-12-14 真更新：两次独立读取 Artificial Analysis 官方当前榜一致，前20第2位出现「GPT-6.3 Astra (max)=64」（与库内 GPT-6.2 Astra (max)=62 为不同版本型号），已新增独立模型卡并替换 AA 选录第2行；GPT-6.2 Astra (max)=62 退出当前前20但卡片与历史分完整保留。其余既有型号/推理档位/Index 分未变，单次任务成本/耗时/首 token 延迟持续实时抖动不当新分，沿用上一快照；新卡仅精确型号与官方 Index 有据，API 单价、主观评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-14.json，aaApplied 与选录逐项一致；RANK_UPDATED/CHECKED=12-14。 2026-12-16 真更新：两次独立读取 Artificial Analysis 官方当前榜一致，前20第18位出现「DeepSeek V4.1 Flash 1214 (max)=41」（与库内 DeepSeek V4.1 Flash 1017 (max)=32 为不同版本型号），已新增独立模型卡并插入 AA 选录第18行；Claude Haiku 5.5 (max)=37 退至官方第21位，按前20口径退出选录但卡片与历史分保留。其余既有型号/推理档位/Index 分未变，单次任务成本/耗时/首 token 延迟仍实时抖动不当新分；官方今日仍标「MiniMax-M4 Max」，与 12-05 证据同型号，观测与卡片 iaaModel 沿用 MiniMax-M4。新卡仅精确型号与官方 Index 有据，API 单价、主观评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-16.json，aaApplied 与选录逐项一致；RANK_UPDATED/CHECKED=12-16。 2026-12-18 真更新：两次独立 WebFetch 读取 Artificial Analysis 官方当前榜一致，前20第20位出现「Mistral 5 Flash (max)=40」（与库内既有 Mistral 卡为不同精确型号/推理档位），已新增独立模型卡并替换 AA 选录第20行；Amazon Ergo=38 退至官方第21位，按前20口径退出选录但卡片与历史分完整保留。其余型号/推理档位 Index 分未变，成本/耗时/首 token 延迟实时抖动不当新分；官方仍标「MiniMax-M4 Max」分数 47，与 12-05 证据同型号，观测与卡片 iaaModel 沿用 MiniMax-M4。新卡仅精确型号与官方 Index 有据，API 单价、主观评级、TB/SWE 留空，v4.3 历史值 null。生成 _rank_review_2026-12-18.json，aaApplied 与选录逐项一致；RANK_UPDATED/CHECKED=12-18。 2026-12-26 真更新：两次独立 WebFetch 读取 Artificial Analysis 官方当前榜一致，前20出现 Ling 3.3 Flash=41 等新上榜型号与多张既有卡 Index 变化（MiniMax-M4=43、Kimi K3.1 Pro=43、GLM-5.4 Max=37、MiMo-V2.6-Pro=27、Beam 1.0=15、Nemotron 3.5 Super VL=13）；已新增1张模型卡并同步 AA 选录与当日指标，旧卡/v4.3/TB/SWE 全部保留，生成 _rank_review_2026-12-26.json；RANK_UPDATED/CHECKED=2026-12-26。 2026-12-30 复核：两次独立 WebFetch 读取 Artificial Analysis v5.0 当前榜，前20精确型号/推理档位/智能 Index 与 12-26 选录逐项一致（Claude Opus 5.6 (max)=65、Claude Fable 5.2 (max)=62、第20 Muse Ember 1.1 (max)=37，同分并列含 GLM-5.4 Max/Mistral 5 Flash (max)/Step 5=37）；无新上榜模型或新 Index 分，成本/耗时/首 token 延迟实时抖动不当新分。RANK_UPDATED 维持 2026-12-26，仅滚 RANK_CHECKED=2026-12-30。 2027-01-01：两次独立 WebFetch 核对 AA v5.0 官方当前榜，新增真实模型 Grok 5 (high)=60（第4位），60→61卡；AA选录替换第20位 Muse Ember 1.1 (max)=37；旧卡与 v4.3/TB/SWE 全部保留，未核实价格/评级/TB留空，成本与耗时抖动不当作新 Index 分。 2027-01-02 两次独立 WebFetch 读取 Artificial Analysis v5.0 官方当前榜（/leaderboards/models 与 ?status=current），前20精确型号/推理档位/Intelligence Index 与 2027-01-01 选录逐项一致（Opus 5.6 max=65、Grok 5 high=60、第20 SubQ Savant 1.5=38），无新模型与新 Index 分；单次任务成本/耗时/首 token 抖动不当新分，RANK_UPDATED 维持 2027-01-01、只滚 CHECKED=2027-01-02。"
