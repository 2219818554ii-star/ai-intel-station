/* AI 情报站 - 成长讲坛：系列 -> 视频；保留既有BV直达链接。
   2026-10-14：上次B站view API全量抓取播放量（历史快照）。
   2026-10-18：按已有标题/UP主整理分组，剔除错讲者、同名误命中、游戏与八卦，完整课程/本人访谈优先。
   2026-10-22：官方pagelist核验分P及总时长；view API/播放页受限，未刷新播放量。
   2026-10-23：完整响应的分P与总时长未变，保留原元数据采集日期；播放统计继续受限。
   2026-10-24：完整响应的分P与总时长未变，保留原元数据采集日期；播放统计继续受限。
   2026-10-25：独立核实9个BV的新播放数并单列采集日期；未核实项仍为10月14日，元数据日期不变。
   2026-10-26：全量尝试194个BV；11个已核实播放变化单列采集日期，其他项保留原逐条日期，元数据日期不变。
   2026-11-01：全量尝试194个BV；5个已核实播放变化单列采集日期，其他项保留原逐条日期，元数据日期不变。
   整理证据见 _learning_review_2026-10-18.json；本次联网记录见 _learning_review_2026-11-01.json；没有为了凑数补入未经核实的视频。 */
/* 2026-12-02 抽样：B站 view API 完整浏览器请求头请求 BV1va4y1s7k8 与 BV1Az4y1v7Z8 均返回 HTTP 412 / code -412，无完整官方响应；不更新任何逐条播放数与采集日，不生成当日证据文件，不声称全部视频可播，只滚 CHECKED。 */
/* 2026-12-03 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3678663→3679475 与逐条采集日更新为 12-03，证据见 _forum_plays_2026-12-03.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-04 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3679475→3679730 与逐条采集日更新为 12-04，证据见 _forum_plays_2026-12-04.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-05 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3679730→3679982 与逐条采集日更新为 2026-12-05，证据见 _forum_plays_2026-12-05.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-06 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3679982→3680222 与逐条采集日更新为 2026-12-06，证据见 _forum_plays_2026-12-06.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-08 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680453→3680518 与逐条采集日更新为 2026-12-08，证据见 _forum_plays_2026-12-08.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-09 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680518→3680636 与逐条采集日更新为 2026-12-09，证据见 _forum_plays_2026-12-09.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-16 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3681299→3681651 与逐条采集日更新为 2026-12-16，证据见 _forum_plays_2026-12-16.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-25 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3682049→3682816 与逐条采集日更新为 2026-12-25，证据见 _forum_plays_2026-12-25.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-26 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8 返回 HTTP 412 / apiCode -412（request was banned），无完整官方响应；播放数与逐条采集日不更新，FORUM_UPDATED 与全局 FORUM_PLAY_CAPTURED_AT 保留原值，不称全量同期刷新或全片可播，只滚 FORUM_CHECKED=2026-12-26。 */
window.FORUM_CHECKED = "2027-01-02";
/* 2026-11-25 抽样复核：B站官方 view API 以完整浏览器请求头读取 BV1Az4y1v7Z8，HTTP 200 / apiCode 0，标题与计数可读；未逐条验证全部视频，单条 playCapturedAt 与 FORUM_PLAY_CAPTURED_AT 不动，只滚 CHECKED。 */
/* 2026-11-28 抽样：B站 view API 以完整浏览器请求头请求 BV1Az4y1v7Z8 返回 HTTP 412，无完整官方响应；未更新任何逐条播放数与采集日，不断言全部视频可播，只滚 CHECKED。 */
/* 2026-11-29 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，标题与计数一致；仅该条 play 与逐条采集日更新为 11-29，其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-01 抽样：B站 view API 完整请求头再次读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题/计数与库内一致；仅该条 play 3678239→3678663 与逐条采集日更新为 12-01，证据见 _forum_plays_2026-12-01.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-10 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680636→3680831 与逐条采集日更新为 12-10，证据见 _forum_plays_2026-12-10.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-11 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680831→3680878 与逐条采集日更新为 12-11，证据见 _forum_plays_2026-12-11.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
/* 2026-12-14 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680878→3681299 与逐条采集日更新为 12-14，证据见 _forum_plays_2026-12-14.json；其余条目保留原日期，不称全量同期刷新或全片可播。 */
window.FORUM_UPDATED = "2026-11-05";
window.FORUM_PLAY_CAPTURED_AT = "2026-10-14";
window.FORUM_REVIEW_NOTE = "11月6日逐项请求全部194个独立BV，均取得HTTP 200完整官方响应：187条经BV、标题、播放数一致验证后更新播放并各自标注采集日2026-11-06，其中2条标题按官方原文对齐连续空格；7条为官方62002/62012「稿件不可见」，保留原播放且不带独立采集日，回退历史采集日2026-10-14，记录返回码但不自动删除系列条目。187条同期采集、7条为历史值，整体非全量同期刷新；分P与总时长沿用原核验，不能据统计响应声称全片可播。 2026-11-15 复核：194条系列元数据（标题/UP主/分P/总时长）未变，本次仅滚 CHECKED；播放量未重新抓取（需B站view API完整请求头，_refresh_forum.py旧裸UA仍待修正），保留11-06逐条采集日与10-14历史值，不冒充全量刷新。 2026-11-26 抽样 B 站 view API 返回 HTTP 412/code -412，无完整官方响应；播放数与逐条采集日不更新，不声称全量同期核实。 2026-12-07 首次抽样 B站 view API（完整浏览器请求头）读取 BV1va4y1s7k8 返回 HTTP 412 / code -412，无完整官方响应；当日第二次抽样取得完整官方响应 HTTP 200 / code 0，BV/标题与库内一致；仅该条 play 3680222→3680453 与逐条采集日更新为 2026-12-07，证据见 _forum_plays_2026-12-07.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-08 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680453→3680518 与逐条采集日更新为 2026-12-08，证据见 _forum_plays_2026-12-08.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-09 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680518→3680636 与逐条采集日更新为 2026-12-09，证据见 _forum_plays_2026-12-09.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-10 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680636→3680831 与逐条采集日更新为 2026-12-10，证据见 _forum_plays_2026-12-10.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-11 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680831→3680878 与逐条采集日更新为 2026-12-11，证据见 _forum_plays_2026-12-11.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-14 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3680878→3681299 与逐条采集日更新为 12-14，证据见 _forum_plays_2026-12-14.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-16 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；仅该条 play 3681299→3681651 与逐条采集日更新为 2026-12-16，证据见 _forum_plays_2026-12-16.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-17 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3681651→3681832 与逐条采集日更新为 2026-12-17，证据见 _forum_plays_2026-12-17.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-18 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3681832→3682049 与逐条采集日更新为 2026-12-18，证据见 _forum_plays_2026-12-18.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-27 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3682816→3683027 与逐条采集日更新为 2026-12-27，证据见 _forum_plays_2026-12-27.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2026-12-30 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3683027→3683369 与逐条采集日更新为 2026-12-30，证据见 _forum_plays_2026-12-30.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2027-01-01 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3683463→3683605 与逐条采集日更新为 2027-01-01，证据见 _forum_plays_2027-01-01.json；其余条目保留原日期，不称全量同期刷新或全片可播。 2027-01-02 抽样：B站 view API 完整请求头读取 BV1va4y1s7k8，HTTP 200 / apiCode 0，BV/标题与库内一致；本次响应顶层 view 缺省，播放数取官方 stat.view；仅该条 play 3683605→3683671 与逐条采集日更新为 2027-01-02，证据见 _forum_plays_2027-01-02.json；其余条目保留原日期，不称全量同期刷新或全片可播。";
window.FORUM_CATS = ["名人与企业家","国学讲坛","阳明心学"];
window.FORUM_SERIES = [
  {cat:"名人与企业家", who:"马云", desc:"创业经历、教育与经营主题的演讲和访谈。优先从完整演讲入手，再看短剪辑。", vids:[
    {"t":"马云斯坦福演讲：世界在改变 你要采取行动","bvid":"BV1Az4y1v7Z8","up":"识君SHIJUN","dur":"34:39","play":211986,"pageCount":1,"durationSeconds":2079,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"马云在上海外滩金融峰会上的演讲，内容劲爆，火力全开。","bvid":"BV1va4y1s7k8","up":"小娃放牛","dur":"21:30","play":3683671,"pageCount":1,"durationSeconds":1290,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2027-01-02"},
    {"t":"2020年！马云，首次直播谈论 当代年轻人压力。","bvid":"BV17z4y1R7Wm","up":"云中方知雾","dur":"5:30","play":294571,"pageCount":1,"durationSeconds":330,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【马云】想看十年前马云的演讲吗？极其经典并有预见性的演讲","bvid":"BV1Fx411t758","up":"從吾遊","dur":"72:35","play":149556,"pageCount":2,"durationSeconds":4355,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"马云演讲全集","bvid":"BV1PM411i7F3","up":"超越思考","dur":"575:38","play":109463,"pageCount":10,"durationSeconds":34538,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"马云在台湾的霸气演讲：你们应该去大陆看看，你们知道的太少！不愧是中国的首富，硬气","bvid":"BV19b411z7oP","up":"谋者言生白","dur":"18:41","play":3545807,"pageCount":1,"durationSeconds":1121,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【全弹幕装填】官号删前原片实况！马云“商业本身就是最大的公益”演讲","bvid":"BV1aA411t7c5","up":"一砚墨红","dur":"3:35","play":1409200,"pageCount":1,"durationSeconds":215,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"雷军", desc:"小米创始人每年一场的「年度演讲」，讲风口上的选择逻辑与长期主义心态。", vids:[
    {"t":"【一往无前】小米十周年 雷军公开演讲全程录播","bvid":"BV14Z4y1M7En","up":"小米公司","dur":"174:59","play":832642,"pageCount":1,"durationSeconds":10499,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【演讲回顾】2023雷军年度演讲纯净版","bvid":"BV1pu4y1q7GG","up":"小米公司","dur":"73:30","play":716813,"pageCount":1,"durationSeconds":4410,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【演讲回顾】2024雷军年度演讲纯净版","bvid":"BV1n2421Z7Uu","up":"小米公司","dur":"74:02","play":548488,"pageCount":1,"durationSeconds":4442,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"雷军史上最励志，最振奋人心的演讲没有之一！","bvid":"BV13izCY1EA4","up":"账号已注销","dur":"53:38","play":393937,"pageCount":1,"durationSeconds":3218,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【高能混剪】雷军年度演讲2024（金句版）","bvid":"BV1jE421w7By","up":"AndyTalk","dur":"6:06","play":373225,"pageCount":1,"durationSeconds":366,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【全程回放】2023雷军年度演讲","bvid":"BV12u4y1q7ns","up":"UplusTech","dur":"197:35","play":293145,"pageCount":1,"durationSeconds":11855,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"雷军：成功并不取决于你多努力、多聪明 听完后醍醐灌顶","bvid":"BV1sk4y1R7Tj","up":"-1该用户已成仙1-","dur":"11:38","play":1625481,"pageCount":1,"durationSeconds":698,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【短的发布会】雷军社恐求学回忆录？小米MIX Fold3怒怼友商你叠徕了！","bvid":"BV1zx4y1f7Zc","up":"短的发布会","dur":"3:57","play":1193669,"pageCount":1,"durationSeconds":237,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"雷军：相信自己，一往无前","bvid":"BV18f4y197P1","up":"雷军","dur":"95:28","play":1047606,"pageCount":1,"durationSeconds":5728,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"雷军还是那个雷军，但是小米它变了【雪鸡观察局200】","bvid":"BV11r4y197qs","up":"动动枪DongDongGun","dur":"9:57","play":1026069,"pageCount":1,"durationSeconds":597,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"马斯克", desc:"科技创业、第一性原理与人工智能等话题的访谈，另含传记和第三方评论；字幕以视频页为准。", vids:[
    {"t":"【附文稿】（完整版）埃隆·马斯克2026首次访谈：探讨人工智能、机器人技术、能源、教育、寿命和太空探索对近未来的影响。","bvid":"BV1Jq6SBkEdU","up":"YouTube访谈实录","dur":"172:10","play":818458,"pageCount":1,"durationSeconds":10330,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【马斯克演讲】一场会让你哭泣的励志演讲！","bvid":"BV1az421z7ei","up":"TED演讲汇","dur":"11:23","play":427259,"pageCount":1,"durationSeconds":683,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【完整字幕版】2019年世界人工智能大会。马云对话马斯克马斯克（Elon Musk），他们聊了AI、移民火星、拯救地球等等","bvid":"BV1q4411q7QL","up":"微言微聊","dur":"47:28","play":121869,"pageCount":1,"durationSeconds":2848,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【美音】（无删减）埃隆·马斯克传 Elon Musk 《乔布斯传》作者新作 英文原版书","bvid":"BV1iz421h7Sh","up":"翻倒巷小书房","dur":"1227:32","play":97639,"pageCount":20,"durationSeconds":73652,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"埃隆马斯克-历年视频合集","bvid":"BV1734y1z7pP","up":"三石超越百岁","dur":"860:49","play":37580,"pageCount":25,"durationSeconds":51649,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"硅谷新右翼买断特朗普，马斯克背后的老爷们图什么？","bvid":"BV1uAwheFEFj","up":"小王Albert","dur":"6:32","play":1578875,"pageCount":1,"durationSeconds":392,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"马斯克：如何学习任何东西 - 第一性原理","bvid":"BV133411r7zx","up":"captain_落七北","dur":"4:48","play":887488,"pageCount":1,"durationSeconds":288,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【学习大佬的说话艺术】马斯克教你，如何吊打BBC记者！","bvid":"BV18F411y7ac","up":"鹏城杰森","dur":"16:56","play":799137,"pageCount":1,"durationSeconds":1016,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"马斯克纽约助选五分钟演讲：政府效率部将节省2万亿预算，美国将达历史新高度","bvid":"BV1ng1GY9EBY","up":"瓦砾村夫","dur":"5:11","play":543890,"pageCount":1,"durationSeconds":311,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"乔布斯", desc:"2005 斯坦福毕业演讲「Stay hungry, stay foolish」，三个故事讲热爱、失去与死亡。", vids:[
    {"t":"乔布斯在斯坦福大学毕业典礼上的演讲（中英字幕）","bvid":"BV1oW411h7Ea","up":"风上面的天","dur":"14:25","play":1598497,"pageCount":1,"durationSeconds":865,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【油管5000w播放】乔布斯在斯坦福大学毕业典礼上的演讲！","bvid":"BV1T2YLeYE3g","up":"TED口语官方","dur":"14:25","play":157489,"pageCount":1,"durationSeconds":865,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"每当深处低谷，听听这段讲话 | 重温经典 | 乔布斯在斯坦福大学毕业典礼上的演讲","bvid":"BV1BBuBzVENh","up":"青云英语每日更新","dur":"14:38","play":62203,"pageCount":1,"durationSeconds":878,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"乔布斯 1983 年的这场演讲，提前看穿了 50 年，这场演讲里，一共有 10 个关键预言，后来几乎全部应验这是一场被严重低估的演讲。【完整版】","bvid":"BV1ahB1BVExB","up":"spanking_","dur":"54:51","play":42311,"pageCount":1,"durationSeconds":3291,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"乔布斯 史上最著名的演讲：求知若饥，虚心若愚","bvid":"BV12N411G7QQ","up":"名言语录QUOTES","dur":"15:38","play":21586,"pageCount":1,"durationSeconds":938,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"中文·高清 乔布斯 2007年iPhone发布会完整版","bvid":"BV1C441187qa","up":"LeowangWorld-王川","dur":"79:20","play":1343854,"pageCount":1,"durationSeconds":4760,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"乔布斯1995年谈微软，巨人的思想真的太可怕了！强烈建议大家收藏","bvid":"BV1fh411r7nd","up":"外星人点看","dur":"4:05","play":402322,"pageCount":1,"durationSeconds":245,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"乔布斯斯坦福大学演讲（高清 中英文字幕）","bvid":"BV1Us411i7Ym","up":"風見ヽ隼人","dur":"14:24","play":303854,"pageCount":1,"durationSeconds":864,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"现场被技术男羞辱不懂技术？乔布斯的回应也太秀了吧！","bvid":"BV18A411n7CQ","up":"油兔英语笔记","dur":"13:15","play":290425,"pageCount":3,"durationSeconds":795,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"任正非", desc:"访谈、经营观点与华为相关人物观察。先听本人完整回答，再对照第三方评论。", vids:[
    {"t":"任正非首次接受央视专访（2019）","bvid":"BV1ea411R7Uc","up":"o_o_o_o","dur":"25:09","play":103986,"pageCount":1,"durationSeconds":1509,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"完整版中文字幕来了！任正非对话美国科技大咖并巧妙回应尖锐问题","bvid":"BV1Wx411o7BF","up":"中国日报","dur":"103:23","play":417194,"pageCount":1,"durationSeconds":6203,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"暴君、傀儡、赌徒、硬汉、商业思想家，任正非的多重面孔【奔流·任正非】","bvid":"BV1oTrsYzEb2","up":"大象放映室","dur":"25:06","play":878749,"pageCount":1,"durationSeconds":1506,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"任正非 · 人物","bvid":"BV1bZ4y1Q7bJ","up":"枕头软睡得香","dur":"59:37","play":173217,"pageCount":4,"durationSeconds":3577,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"华为任正非接受采访，谈当下的华为与担当。骨子里的自信！","bvid":"BV1Z4411j7Gb","up":"可爱的小潇潇","dur":"14:48","play":141711,"pageCount":1,"durationSeconds":888,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"任正非采访演讲合集","bvid":"BV1J64y117fC","up":"青山客呀","dur":"911:03","play":102714,"pageCount":11,"durationSeconds":54663,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"华为为何组建军团？原来是学谷歌！任正非、余承东来站台，绕过美国制裁？【小丹尼】","bvid":"BV14341187eH","up":"DannyData小丹尼","dur":"13:35","play":440737,"pageCount":1,"durationSeconds":815,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【任正非最新霸气专访】我每天洗澡，清清白白，无需跟美国证明什么","bvid":"BV1Nt411g7nx","up":"油兔英语笔记","dur":"12:24","play":171561,"pageCount":2,"durationSeconds":744,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【人物志】广东百强民企：任正非、正威王文银、恒大许家印、万科王石、美的方洪波、比亚迪王传福、TCL李东生、顺丰王卫、怡亚通周国辉、立白陈凯旋（全28集）","bvid":"BV1Pi4y1372S","up":"农夫CC","dur":"756:34","play":155691,"pageCount":28,"durationSeconds":45394,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"曹德旺", desc:"制造业经营与创业经历的专访，另收录相关纪录片、人物观察。", vids:[
    {"t":"曹德旺专访完整版","bvid":"BV1uV411q7Yf","up":"商业视界短视频","dur":"21:53","play":150670,"pageCount":1,"durationSeconds":1313,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【完整版】14岁辍学到身价165亿，曹德旺笑谈致富路","bvid":"BV1oU4y1h7J4","up":"东南卫视","dur":"36:45","play":31250,"pageCount":1,"durationSeconds":2205,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"神魔曹德旺：捐160亿，挨20年骂，曹德旺究竟做错了什么？","bvid":"BV1a8BoBrE84","up":"饭统戴老板","dur":"20:28","play":402498,"pageCount":1,"durationSeconds":1228,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"美国工厂（2019）| “周六都给我滚进来加班！”资本家们如是说。","bvid":"BV1FaB1YPEEb","up":"moka1992","dur":"148:56","play":181753,"pageCount":12,"durationSeconds":8936,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"曹德旺采访视频-破口大骂","bvid":"BV1xT411n7oZ","up":"叶落c-c","dur":"13:51","play":55040,"pageCount":1,"durationSeconds":831,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"程邀｜对话曹德旺：创业这50年，我的初心没有变","bvid":"BV1au6iBWEj4","up":"程里哥","dur":"23:49","play":19427,"pageCount":1,"durationSeconds":1429,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"硬刚美国！备受制裁，却反手告赢了商务部，狠人曹德旺有多猛？","bvid":"BV1Mt4y1k7wm","up":"年轻人评评理","dur":"11:31","play":359317,"pageCount":1,"durationSeconds":691,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"曹德旺清华演讲被嘲“学历低”，他几句话说得“清华才子”哑口无言","bvid":"BV1Ky4y1V7Zt","up":"东七说","dur":"5:08","play":85612,"pageCount":1,"durationSeconds":308,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【人物志】行业龙头：曹德旺、万隆、张近东、王石、王健林、王卫、郑俊怀、王旭宁、孙飘扬、陈邦、刘庆峰、赵文权、吴光明、黄巧灵、王中军（全24集）","bvid":"BV1da4y1572G","up":"农夫CC","dur":"726:35","play":44957,"pageCount":24,"durationSeconds":43595,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"张一鸣", desc:"字节跳动创始人反复强调「延迟满足感」：把眼光放长的人赢面更大。", vids:[
    {"t":"【张一鸣】₂₀₁₇｜趁年轻完成知识和信息的原始积累","bvid":"BV1qa4y1V7a7","up":"励志演说君","dur":"15:17","play":278820,"pageCount":1,"durationSeconds":917,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"张一鸣的创业之路（合集）更新至2020","bvid":"BV1gp4y1B7wu","up":"羊驼FF","dur":"271:38","play":138844,"pageCount":13,"durationSeconds":16298,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"张一鸣早期最精彩的采访没有之一","bvid":"BV19m411q7Jp","up":"B站金融学院","dur":"24:01","play":131105,"pageCount":2,"durationSeconds":1441,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【中国超经典名人演讲视频集】两弹元勋，科学家，企业家，大学教授，校长，艺人，经济学家-口才，励志，人生，挑战，落泪，勇气，智慧，野心，搞笑，牛人","bvid":"BV1ut411n7Yv","up":"向往诗和远方qq","dur":"263:00","play":119902,"pageCount":39,"durationSeconds":15780,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"每个创业者至少看五遍以上的访谈，不是三遍！ （张一鸣）","bvid":"BV1z7T7zJE9c","up":"B站金融大学","dur":"11:45","play":115607,"pageCount":2,"durationSeconds":705,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【值得观看】张一鸣：字节跳动CEO深度专访 趁年轻完成知识的原始积累！！！","bvid":"BV16x4y1V7KJ","up":"万众创薪","dur":"60:23","play":99506,"pageCount":3,"durationSeconds":3623,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"张一鸣批判的“互联网黑话”到底有多坑？【差评君】","bvid":"BV1Mv411h76n","up":"差评君","dur":"6:37","play":385050,"pageCount":1,"durationSeconds":397,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"字节跳动 创始人张一鸣谈竞争对手模仿抖音为何不成功","bvid":"BV1cE41137Bj","up":"呆头小韭菜","dur":"3:00","play":181507,"pageCount":1,"durationSeconds":180,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"抖音创始人张一鸣：给青年人的建议，每一位年轻人值得收藏！","bvid":"BV1Rz4y1n7Ev","up":"ForbesTalk","dur":"17:58","play":44430,"pageCount":1,"durationSeconds":1078,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【字节跳动】 张一鸣 演讲访谈合集","bvid":"BV1dY4y1u7nP","up":"滚雪球之路","dur":"117:45","play":40327,"pageCount":6,"durationSeconds":7065,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"俞敏洪", desc:"新东方创始人成名演讲：在绝望中寻找希望，普通人靠努力对抗出身。", vids:[
    {"t":"【个人演讲】俞敏洪励志演讲集（共12p）","bvid":"BV1Mx411M77R","up":"不羁智士","dur":"505:59","play":377974,"pageCount":12,"durationSeconds":30359,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"俞敏洪励志演讲【当你意志消沉的时候可以多看几遍】","bvid":"BV1Zs411X7cj","up":"快读慢画","dur":"33:47","play":306970,"pageCount":6,"durationSeconds":2027,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"俞敏洪：不要与别人比较，否则会进入死胡同…","bvid":"BV1Gr4y1z7fs","up":"敢为天下后_","dur":"5:13","play":247182,"pageCount":1,"durationSeconds":313,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"俞敏洪谈人和人的差距，字字诛心一针见血，杨澜听得心服口服！","bvid":"BV19V4y197iP","up":"PC-262","dur":"24:30","play":231076,"pageCount":1,"durationSeconds":1470,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【俞敏洪】星空演讲·中年男人的成长（完整版）","bvid":"BV1fM4y1w7V5","up":"牛牛复利","dur":"22:20","play":170096,"pageCount":1,"durationSeconds":1340,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"俞敏洪最精彩演讲之一：永远不要放弃你自己","bvid":"BV1ZzhJzjEor","up":"B站名人演讲","dur":"21:48","play":75515,"pageCount":1,"durationSeconds":1308,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"新东方现状：60岁的俞敏洪，也忍不住泪流满面！","bvid":"BV1xY411j7mX","up":"摸金正能量","dur":"4:22","play":2278628,"pageCount":1,"durationSeconds":262,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【搬运】俞敏洪：献给那些自卑又渴望成功的人","bvid":"BV1Vb411v7yS","up":"阿凡提923","dur":"5:35","play":504176,"pageCount":1,"durationSeconds":335,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"亲情告急、公司内斗、版权危机，俞敏洪的九死一生【奔流·俞敏洪】P2","bvid":"BV1v8411q7PJ","up":"大象放映室","dur":"28:54","play":416031,"pageCount":1,"durationSeconds":1734,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【俞敏洪 Talk丨“永远不要放弃你自己”","bvid":"BV1jk4y1s7qr","up":"VoyarSchindenn","dur":"21:48","play":275932,"pageCount":1,"durationSeconds":1308,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"稻盛和夫", desc:"经营哲学、六项精进与人生主题的演讲和解读，区分本人讲话、讲解与有声读物。", vids:[
    {"t":"稻盛和夫 最经典的演讲：人为什么活着？","bvid":"BV1Yz421X7ad","up":"名言语录QUOTES","dur":"43:22","play":79172,"pageCount":1,"durationSeconds":2602,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"稻盛和夫--经营十二条","bvid":"BV11K4y1j7Dv","up":"志恩先生","dur":"159:21","play":63262,"pageCount":12,"durationSeconds":9561,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"稻盛和夫给年轻人的忠告丨工作秘籍活法心法","bvid":"BV1RzZyYTEPK","up":"以沐小芳有声","dur":"371:37","play":44605,"pageCount":52,"durationSeconds":22297,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"稻盛和夫的经营哲学-六项精进(全集)","bvid":"BV1uy4y1j7G9","up":"静笃书院","dur":"83:09","play":41448,"pageCount":2,"durationSeconds":4989,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"心灵管理-稻盛和夫","bvid":"BV1e64y1u7Es","up":"志恩先生","dur":"65:49","play":40393,"pageCount":1,"durationSeconds":3949,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【京瓷】稻盛和夫哲学：京瓷能成为世界500强企业，创始人功不可没","bvid":"BV1tJ411B7BL","up":"十万个品牌故事","dur":"10:07","play":45138,"pageCount":1,"durationSeconds":607,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"稻盛和夫最经典的演讲：一秒顿顿悟的人生哲学","bvid":"BV1C45NzgEJa","up":"财经大观园","dur":"43:22","play":40076,"pageCount":1,"durationSeconds":2602,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"稻盛和夫 六项精进：普通人也可以掌握的人生逆袭之法","bvid":"BV1L1421d71D","up":"名言语录QUOTES","dur":"20:33","play":13089,"pageCount":1,"durationSeconds":1233,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【人物志】工业科技：任正非、韦尔奇、松下幸之助、稻盛和夫（全9集）","bvid":"BV1kg4y1z734","up":"农夫CC","dur":"323:02","play":11185,"pageCount":9,"durationSeconds":19382,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"名人与企业家", who:"曾毓群", desc:"动力电池与产业经营的本人访谈、主旨演讲，另含相关产业观察；第三方观点不代表讲者本人。", vids:[
    {"t":"【宁德时代】曾毓群 对话 【红杉资本】沈南鹏","bvid":"BV13M4y1V7Vw","up":"B站迷你股东","dur":"65:01","play":8008,"pageCount":1,"durationSeconds":3901,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"宁德时代 曾毓群 的主旨演讲 【2023世界动力电池大会 】 6月9日","bvid":"BV1fh4y1B7cU","up":"土豆丝彭talk","dur":"10:03","play":1683,"pageCount":1,"durationSeconds":603,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"曾毓群全英文专访，一口流利口语畅谈宁德时代的未来…","bvid":"BV19Ptpe2EaF","up":"精彩英语演讲","dur":"27:02","play":1410,"pageCount":1,"durationSeconds":1622,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"宁德时代创始人曾毓群最新全英文访谈@尼古拉唐根播客","bvid":"BV12UsremEVm","up":"闹海商业知识库","dur":"27:02","play":867,"pageCount":1,"durationSeconds":1622,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【价投148】宁德时代中报，市值＝2迪的电池龙头，还能高速增长吗？","bvid":"BV1sgbM6zEEd","up":"努力学习的阿乐","dur":"20:32","play":2483,"pageCount":1,"durationSeconds":1232,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"不用宁德时代的电池能否降车价？孙少军直播20260904","bvid":"BV1dYaK6oE88","up":"小幸运0_0","dur":"14:13","play":3441,"pageCount":1,"durationSeconds":853,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"下一任中国首富 可能是曾毓群  中国首富，可能要换人了。这次不是搞房地产、不是搞互联网的，也不是卖水的，是一个造电池的福建人。  曾毓群，宁德时代创始人，听听他","bvid":"BV1ncopBgEBL","up":"奇偶兄弟","dur":"12:02","play":1104,"pageCount":1,"durationSeconds":722,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"易中天", desc:"百家讲坛最火的一档，用大白话讲三国人物与权谋，历史入门首选。", vids:[
    {"t":"易中天《易中天品三国》52集全","bvid":"BV1ATPQz5EVd","up":"歌曲有声书分享","dur":"2000:01","play":990972,"pageCount":52,"durationSeconds":120001,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"有声文学《易中天品三国》全52集","bvid":"BV1SBoMBmEJz","up":"小仙爱听书","dur":"2001:17","play":187883,"pageCount":52,"durationSeconds":120077,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"易中天品三国（完结）易中天 精品有声剧","bvid":"BV1LwKS6mEqK","up":"柚子听书","dur":"2113:11","play":73674,"pageCount":56,"durationSeconds":126791,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"易中天品三国（全52集）","bvid":"BV1MLojBiEDa","up":"朱家小仙","dur":"2001:06","play":66730,"pageCount":10,"durationSeconds":120066,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"“回头再看易中天的访谈‘拼爹当然是传统’，才发现他的言辞真是犀利”","bvid":"BV1GzXXYkEaZ","up":"名家讲堂","dur":"3:03","play":911462,"pageCount":1,"durationSeconds":183,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"“中国人为什么没有信仰？易中天一阵见血的指出问题所在”","bvid":"BV1HhP7enEjR","up":"名家讲堂","dur":"7:46","play":619067,"pageCount":2,"durationSeconds":466,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"（全程高（污）能！）易中天中科大演讲2","bvid":"BV1Ss411q7Fi","up":"赫尔莫斯之鸟","dur":"34:28","play":612812,"pageCount":1,"durationSeconds":2068,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"王立群", desc:"河南大学教授讲《史记》，人物心理分析极细，历史与人性观察必看。", vids:[
    {"t":"【视频】王立群读史记（全集）","bvid":"BV1tpjQ6TEsX","up":"小仙听国学","dur":"10171:41","play":685813,"pageCount":46,"durationSeconds":610301,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王立群】读史记-秦始皇（47集全）","bvid":"BV1J9jU6EEgw","up":"书中漫步者","dur":"1728:17","play":247228,"pageCount":47,"durationSeconds":103697,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王立群读史记之《大风歌》","bvid":"BV1pRfFBQE8b","up":"白龙烈烈","dur":"1663:40","play":266470,"pageCount":45,"durationSeconds":99820,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"B站最全版【震撼视频】王立群读史记 (全集)，带你领略经典魅力！","bvid":"BV1D4oPBzEyY","up":"B站明德至善书院","dur":"8705:09","play":80207,"pageCount":44,"durationSeconds":522309,"metadataCheckedAt":"2026-10-22"},
    {"t":"王立群读史记：通古今之变，识人性之常","bvid":"BV1mgLj6eEW1","up":"小仙听国学","dur":"9884:44","play":87566,"pageCount":46,"durationSeconds":593084,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【国史演义】汉高祖刘邦（王立群）","bvid":"BV1Qt411T79J","up":"老叟八十还犁田","dur":"192:48","play":702201,"pageCount":8,"durationSeconds":11568,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王立群教授：什么特质的人容易成功？","bvid":"BV12rcpeTEta","up":"名人开悟语录","dur":"6:34","play":217035,"pageCount":2,"durationSeconds":394,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"易中天对话王立群：两位大家的思想碰撞，发人深思","bvid":"BV1EqkUB6EmW","up":"名家讲堂","dur":"32:46","play":141699,"pageCount":2,"durationSeconds":1966,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王立群：从刘邦对他的父亲，可以看出刘邦的人品","bvid":"BV18DqxYsEtz","up":"高伯文化","dur":"8:07","play":139576,"pageCount":1,"durationSeconds":487,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"于丹", desc:"论语、庄子与人生主题的讲座和读书内容，已剔除同名新闻主播与人物八卦。", vids:[
    {"t":"于丹品读《论语》《庄子》系列","bvid":"BV1g9H6e1ED4","up":"史海守望","dur":"929:30","play":89735,"pageCount":25,"durationSeconds":55770,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"《论语》心得","bvid":"BV1jb411h7q2","up":"龙马乾坤","dur":"187:07","play":30012,"pageCount":5,"durationSeconds":11227,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"于丹《论语心得 | 庄子心得》系列合集","bvid":"BV1YwkZBxEZh","up":"朱家小仙的跟班","dur":"672:45","play":8414,"pageCount":4,"durationSeconds":40365,"metadataCheckedAt":"2026-10-22"},
    {"t":"于丹趣品人生第1集","bvid":"BV1zb41167SX","up":"赛斯Seth资料学习","dur":"39:17","play":4668,"pageCount":1,"durationSeconds":2357,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"于丹讲座1","bvid":"BV16s41127ss","up":"嘻嘻哈哈打怪兽_","dur":"35:38","play":4346,"pageCount":8,"durationSeconds":2138,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【人生规划】于丹：从情绪中发现真自我","bvid":"BV1dW411t7QC","up":"筱思云呓","dur":"23:31","play":2780,"pageCount":1,"durationSeconds":1411,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"于丹感悟人生第7集","bvid":"BV1zb41167Ru","up":"赛斯Seth资料学习","dur":"40:04","play":2506,"pageCount":1,"durationSeconds":2404,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"蒙曼", desc:"中央民大教授讲武则天，史学功底与讲故事能力俱佳。", vids:[
    {"t":"蒙曼·【至尊红颜】合集","bvid":"BV1jW411L7pP","up":"文史阁","dur":"192:37","play":1173122,"pageCount":8,"durationSeconds":11557,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼《武则天》","bvid":"BV1JWeCzxEDR","up":"优视部落","dur":"1723:22","play":985719,"pageCount":33,"durationSeconds":103402,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"《武则天》蒙曼 全32讲 合集","bvid":"BV1sqP4z2ErS","up":"西方白莲花","dur":"1047:26","play":213862,"pageCount":28,"durationSeconds":62846,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼隋唐史之武则天","bvid":"BV1yh4y1E7gz","up":"瓦尔登散人","dur":"1198:35","play":165014,"pageCount":32,"durationSeconds":71915,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼·【新杏坛】合集","bvid":"BV1Jx411Y7Pb","up":"文史阁","dur":"861:50","play":36284,"pageCount":22,"durationSeconds":51710,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼·【演讲】合集","bvid":"BV1nx411a7Lg","up":"文史阁","dur":"204:49","play":19417,"pageCount":4,"durationSeconds":12289,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼讲座：红妆时代——大唐宫廷女性风貌","bvid":"BV1ca4y1e7go","up":"文采飘逸","dur":"114:36","play":8146,"pageCount":1,"durationSeconds":6876,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"蒙曼说清明--清明节能不能祝福节日快乐?","bvid":"BV1wY4y1H7Q3","up":"文采飘逸","dur":"6:10","play":5448,"pageCount":1,"durationSeconds":370,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"鲍鹏山", desc:"从《水浒》看中国人的处世与人格，观点犀利。", vids:[
    {"t":"【听书】鲍鹏shan《新说水浒》63集全+1期特别节目","bvid":"BV11JDdYNEgW","up":"闲鱼听书","dur":"2489:13","play":387255,"pageCount":64,"durationSeconds":149353,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山说水浒: 鲁智深","bvid":"BV1mJ411A7ZS","up":"NameReset","dur":"509:38","play":195401,"pageCount":14,"durationSeconds":30578,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山精解论语（讲透为人处世）","bvid":"BV1ECJJzWE98","up":"朵辣AA梦","dur":"663:12","play":145931,"pageCount":45,"durationSeconds":39792,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山《百家讲坛》全集（音频）","bvid":"BV1FvbDzYEjN","up":"朱家小仙","dur":"4047:45","play":131247,"pageCount":88,"durationSeconds":242865,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【听书·鲍鹏山《新说水浒》】一口气看完系列63集全","bvid":"BV1i1421k7Vp","up":"始皇迷弟","dur":"2503:14","play":93353,"pageCount":5,"durationSeconds":150194,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山新说《水浒》","bvid":"BV1VaeaznEDK","up":"史海守望","dur":"2344:46","play":90677,"pageCount":60,"durationSeconds":140686,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"君王的驭民宝典《商君书》--鲍鹏山","bvid":"BV1ps411d7xJ","up":"立夏的夏栎","dur":"94:00","play":270648,"pageCount":1,"durationSeconds":5640,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山：“中国是唯一一个把本民族文化经典排除在教育资源之外的。”","bvid":"BV1LbFQzsEXG","up":"慢一点呢_","dur":"3:07","play":247242,"pageCount":1,"durationSeconds":187,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山教授演讲：中国的教育，是一个打工仔的教育！","bvid":"BV1q54Az9Ew9","up":"账号已注销","dur":"3:28","play":61727,"pageCount":1,"durationSeconds":208,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"鲍鹏山演讲：道德就是一个大骗局，堪比演唱会还精彩！","bvid":"BV1CYpfz5Ebc","up":"放开他让wo来","dur":"3:04","play":60978,"pageCount":1,"durationSeconds":184,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"郦波", desc:"从五百年来王阳明等讲座入手，兼看诗词、历史与人物主题的演讲。", vids:[
    {"t":"【五百年来王阳明】传奇开始的地方，知行合一（郦波）","bvid":"BV1h44y1D7mU","up":"始皇迷弟","dur":"917:28","play":429753,"pageCount":26,"durationSeconds":55048,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"4K高清全集！郦波讲《五百年来王阳明》全 26 集，他会揭秘哪些王阳明不为人知的故事？","bvid":"BV1V4oKBEEx4","up":"B站明德至善书院","dur":"1545:58","play":141658,"pageCount":28,"durationSeconds":92758,"metadataCheckedAt":"2026-10-22"},
    {"t":"【百家讲坛】郦波：五百年来王阳明","bvid":"BV1CihGzNEAy","up":"B站人文社科学院","dur":"812:40","play":67957,"pageCount":23,"durationSeconds":48760,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"知行合一：郦波精讲五百年来王阳明","bvid":"BV15pdRBHEox","up":"朱家小仙的跟班","dur":"883:22","play":27643,"pageCount":25,"durationSeconds":53002,"metadataCheckedAt":"2026-10-22"},
    {"t":"精彩讲阳明文化，波解读王阳明26 集完整呈现，讲坛重磅提升文化底蕴","bvid":"BV1iJdCB9ErG","up":"闻道致远学院","dur":"2117:30","play":29057,"pageCount":29,"durationSeconds":127050,"metadataCheckedAt":"2026-10-22"},
    {"t":"【转载】看苏轼走出别样的人生地图  主讲人：郦波","bvid":"BV1tx411Q7zN","up":"ClownArgo","dur":"40:19","play":31253,"pageCount":1,"durationSeconds":2419,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛最感人的一段，郦波哽咽：人生最孤独最痛苦的时刻，无人理解，独自面对。#百家讲坛","bvid":"BV12XEZ6oE3m","up":"百家讲师","dur":"3:30","play":40397,"pageCount":1,"durationSeconds":210,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛进中南之郦波老师讲楚辞（P28-P46是杨雨老师和郦波老师的问答彩蛋哦）","bvid":"BV13E411B7sb","up":"肥猫一筐","dur":"165:10","play":15215,"pageCount":46,"durationSeconds":9910,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛的最感动的片段 郦波教授真情流露！#百家讲坛","bvid":"BV171bE6xEru","up":"百家大讲堂","dur":"3:20","play":16200,"pageCount":1,"durationSeconds":200,"metadataCheckedAt":"2026-10-22"}
  ]},
  {cat:"国学讲坛", who:"康震", desc:"北师大教授讲八大家的文章与人生，提文字表达与文学素养。", vids:[
    {"t":"康震-唐宋八大家","bvid":"BV1mt41167J4","up":"一点零一的N次方","dur":"283:00","play":291983,"pageCount":7,"durationSeconds":16980,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【唐宋八大家】人见人爱苏东坡","bvid":"BV13F411K7Df","up":"始皇迷弟","dur":"660:43","play":223630,"pageCount":18,"durationSeconds":39643,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"康震《唐宋八大家》视频全集","bvid":"BV1Ryp1zbEUM","up":"优视部落","dur":"3856:09","play":149523,"pageCount":17,"durationSeconds":231369,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"唐宋八大家【王安石】（康震）","bvid":"BV1Nr4y1t7Gx","up":"始皇迷弟","dur":"752:51","play":124203,"pageCount":21,"durationSeconds":45171,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【北师大-康震】中国古代文学史-第4讲隋唐五代部分（隋与初唐文学、盛唐诗歌、李白、杜甫、中唐诗歌、晚唐诗歌、唐代散文的发展、唐五代词、唐传奇与唐代通俗文学）","bvid":"BV1G7411j7m4","up":"学习资源搬运工","dur":"1773:36","play":104195,"pageCount":82,"durationSeconds":106416,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【康震】演讲：怎样做一名好老师","bvid":"BV1rx411k7Ds","up":"青春风采lucy","dur":"8:00","play":73101,"pageCount":1,"durationSeconds":480,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【康震】苏东坡的夜晚，藏着每个成年人的情绪解药","bvid":"BV1TiPKzoEjG","up":"人民文学出版社166","dur":"16:55","play":39955,"pageCount":1,"durationSeconds":1015,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"康震老师2026跨年演讲：人人都爱苏东坡！","bvid":"BV1WUvfBtEGL","up":"有典有故","dur":"15:53","play":36239,"pageCount":1,"durationSeconds":953,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【个人演讲】康震《诗词、境界、人生》专题讲座（上、下）","bvid":"BV1HW411B7DH","up":"不羁智士","dur":"77:39","play":15187,"pageCount":2,"durationSeconds":4659,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"国学讲坛", who:"阎崇年", desc:"百家讲坛开山级节目，讲清朝十二帝疑案，历史科普经典。", vids:[
    {"t":"【清十二帝·疑案】顺治·康熙·雍正·乾隆（阎崇年）","bvid":"BV1Ac411s7rM","up":"始皇迷弟","dur":"320:26","play":160783,"pageCount":8,"durationSeconds":19226,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"阎崇年老师《明亡清兴60年》 全46集","bvid":"BV1LXeyzsEqt","up":"朱家小仙的跟班","dur":"2107:59","play":97920,"pageCount":9,"durationSeconds":126479,"metadataCheckedAt":"2026-10-22"},
    {"t":"阎崇年《清十二帝疑案》","bvid":"BV1Tpe7zcEDU","up":"优视部落","dur":"1781:11","play":95987,"pageCount":41,"durationSeconds":106871,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【清十二帝·疑案】努尔哈赤·皇太极（阎崇年）","bvid":"BV17M4y1m7NV","up":"始皇迷弟","dur":"156:28","play":59349,"pageCount":4,"durationSeconds":9388,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【清十二帝·疑案】嘉庆·道光·咸丰（阎崇年）","bvid":"BV1RL41127cX","up":"始皇迷弟","dur":"237:33","play":54313,"pageCount":6,"durationSeconds":14253,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【清十二帝·疑案】光绪皇帝·上中下（阎崇年）","bvid":"BV1ZT411s7uL","up":"始皇迷弟","dur":"119:58","play":21324,"pageCount":3,"durationSeconds":7198,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"郦波 · 心学入门", desc:"第 1 步首选：把王阳明一生讲成故事，零基础听懂心学从哪来。", vids:[
    {"t":"【五百年来王阳明】传奇开始的地方，知行合一（郦波）","bvid":"BV1h44y1D7mU","up":"始皇迷弟","dur":"917:28","play":429753,"pageCount":26,"durationSeconds":55048,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"4K高清全集！郦波讲《五百年来王阳明》全 26 集，他会揭秘哪些王阳明不为人知的故事？","bvid":"BV1V4oKBEEx4","up":"B站明德至善书院","dur":"1545:58","play":141658,"pageCount":28,"durationSeconds":92758,"metadataCheckedAt":"2026-10-22"},
    {"t":"【百家讲坛】郦波：五百年来王阳明","bvid":"BV1CihGzNEAy","up":"B站人文社科学院","dur":"812:40","play":67957,"pageCount":23,"durationSeconds":48760,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"知行合一：郦波精讲五百年来王阳明","bvid":"BV15pdRBHEox","up":"朱家小仙的跟班","dur":"883:22","play":27643,"pageCount":25,"durationSeconds":53002,"metadataCheckedAt":"2026-10-22"},
    {"t":"精彩讲阳明文化，波解读王阳明26 集完整呈现，讲坛重磅提升文化底蕴","bvid":"BV1iJdCB9ErG","up":"闻道致远学院","dur":"2117:30","play":29057,"pageCount":29,"durationSeconds":127050,"metadataCheckedAt":"2026-10-22"},
    {"t":"【转载】看苏轼走出别样的人生地图  主讲人：郦波","bvid":"BV1tx411Q7zN","up":"ClownArgo","dur":"40:19","play":31253,"pageCount":1,"durationSeconds":2419,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛最感人的一段，郦波哽咽：人生最孤独最痛苦的时刻，无人理解，独自面对。#百家讲坛","bvid":"BV12XEZ6oE3m","up":"百家讲师","dur":"3:30","play":40397,"pageCount":1,"durationSeconds":210,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛进中南之郦波老师讲楚辞（P28-P46是杨雨老师和郦波老师的问答彩蛋哦）","bvid":"BV13E411B7sb","up":"肥猫一筐","dur":"165:10","play":15215,"pageCount":46,"durationSeconds":9910,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"百家讲坛的最感动的片段 郦波教授真情流露！#百家讲坛","bvid":"BV171bE6xEru","up":"百家大讲堂","dur":"3:20","play":16200,"pageCount":1,"durationSeconds":200,"metadataCheckedAt":"2026-10-22"}
  ]},
  {cat:"阳明心学", who:"董平 · 浙大公开课", desc:"从董平的王阳明心学公开课搭建框架，理解心即理、知行合一与致良知。", vids:[
    {"t":"【公开课】浙江大学：王阳明心学 董平（全9讲）","bvid":"BV1wX4y1L7Rw","up":"农夫CC","dur":"335:15","play":309843,"pageCount":9,"durationSeconds":20115,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"“吾性自足,不假外求”，王阳明龙场悟道。","bvid":"BV1GA411m7A6","up":"一蓑玉羽","dur":"7:30","play":117688,"pageCount":1,"durationSeconds":450,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【文化】王阳明心学（董平教授·浙江大学）·九讲全","bvid":"BV1e4411D7nv","up":"美友影音","dur":"335:16","play":73597,"pageCount":9,"durationSeconds":20116,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王阳明：教你如何静坐，诚意与慎独","bvid":"BV1sY411o7uM","up":"邂逅经典文化","dur":"6:41","play":4870,"pageCount":1,"durationSeconds":401,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王阳明心学~董平","bvid":"BV1ZuJyzXEJx","up":"米道转化者","dur":"330:11","play":2371,"pageCount":9,"durationSeconds":19811,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【董平】阳明心学（全）","bvid":"BV1Jt4y127P4","up":"将仓","dur":"335:16","play":15735,"pageCount":9,"durationSeconds":20116,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"《堂主小酌话阳明》浙大董平酒后畅谈王阳明心学（上）","bvid":"BV1Dt411o7tf","up":"即鹿无虞入于林中","dur":"25:44","play":8979,"pageCount":1,"durationSeconds":1544,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王阳明心学】浙江大学董平公开课","bvid":"BV1L64y117Jx","up":"荟呀荟学习","dur":"335:15","play":7192,"pageCount":9,"durationSeconds":20115,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"浙江大学董平（稽山王阳明研究院院长）王阳明诞辰550周年阳明故里开放仪式上的演讲","bvid":"BV1ne4y147ys","up":"青年阳明学苑","dur":"4:57","play":510,"pageCount":1,"durationSeconds":297,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"王德峰 · 复旦讲座", desc:"第 2 步进阶：复旦王德峰用哲学讲心学与人生，适合想知道「为什么」的人。", vids:[
    {"t":"【王德峰教授讲座】王阳明心学 （全8讲）","bvid":"BV15Z4y1R76Z","up":"账号已注销","dur":"279:09","play":4566837,"pageCount":7,"durationSeconds":16749,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王德峰】重温阳明心学，寻觅人生意义","bvid":"BV1gN4y1J7to","up":"王德峰","dur":"18:37","play":781016,"pageCount":1,"durationSeconds":1117,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王德峰wonderful讲读《传习录》——《阳明心学的当代意义》深度课程全12天","bvid":"BV15X4y1v7pi","up":"星际图腾飞飞","dur":"3510:47","play":112229,"pageCount":200,"durationSeconds":210647,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王阳明心学《传习录》•王德峰教授讲座，自己逐字逐句俢的字幕","bvid":"BV1ts4y1U7jb","up":"迪斯马斯克DS","dur":"202:03","play":111755,"pageCount":19,"durationSeconds":12123,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"（8节全）王德峰/1-2王阳明心学及其现代意义/3-8今天为什么学国学","bvid":"BV1QxgRzJENd","up":"松林斋","dur":"372:35","play":105558,"pageCount":8,"durationSeconds":22355,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"复旦哲学课堂-王德峰讲心学","bvid":"BV1pK4y1g7VW","up":"yunvoo","dur":"171:12","play":1374651,"pageCount":2,"durationSeconds":10272,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王德峰】复旦大学 王德峰-谈资本论【全3集】[高清版]","bvid":"BV1Rv411G756","up":"韭菜牛顿","dur":"363:28","play":800505,"pageCount":3,"durationSeconds":21808,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王德峰合集【足量！】感受哲学王子的魅力吧","bvid":"BV1Eq4y1B7B4","up":"贰马当先","dur":"3415:38","play":660967,"pageCount":36,"durationSeconds":204938,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王德峰】心不安定，这是最好的解决办法","bvid":"BV1uD4y1C7LG","up":"王德峰教授的小学生","dur":"3:13","play":520490,"pageCount":1,"durationSeconds":193,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"典籍里的中国", desc:"央视节目合集与相关片段。学习传习录时可先找对应一期，再结合原典阅读。", vids:[
    {"t":"纪录片《典籍里的中国》央视（全22集）","bvid":"BV1B121BGEAf","up":"小仙爱听书","dur":"2125:15","play":784621,"pageCount":18,"durationSeconds":127515,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【央视纪录片】《典籍里的中国 第一季》全11期 4K高码（2021）","bvid":"BV15xJzzqE2d","up":"YouTube全球速递","dur":"810:11","play":287423,"pageCount":9,"durationSeconds":48611,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"[典籍里的中国]第一季全1080P-更至第11期[传习录] 20211010","bvid":"BV1Mr4y1P7ua","up":"千古風流","dur":"1104:33","play":124113,"pageCount":12,"durationSeconds":66273,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【原版视频】一开口就是高分作文！央视节目里的宝藏文案（一）","bvid":"BV1UY41187oe","up":"央视网快看","dur":"5:13","play":592506,"pageCount":1,"durationSeconds":313,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"典籍里的中国（下架），完整版央视频APP上见，辛苦了","bvid":"BV1if4y1s7sk","up":"油炸黄金","dur":"5:55","play":3716632,"pageCount":1,"durationSeconds":355,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【典籍里的中国】泪目！央视又一金句爆出的文学综艺  从典籍中感受先人的治国理念与经世之道","bvid":"BV1mb4y197c9","up":"麦田格写作与阅读","dur":"269:59","play":9389,"pageCount":3,"durationSeconds":16199,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"当撒贝宁带着先辈们看到这个盛世时 #典籍里的中国","bvid":"BV1cT411271F","up":"小毅很优秀","dur":"4:17","play":1677,"pageCount":1,"durationSeconds":257,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"撒贝宁道：泪点低莫入，备好纸巾，管理情绪！#典籍里的中国 #典籍里的中国 1 #一代人的回忆 #神级现场 #历史","bvid":"BV1MGtaeAE75","up":"b明月清风ili","dur":"4:09","play":1490,"pageCount":1,"durationSeconds":249,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"传习录精读", desc:"第 3 步：心学「圣经」原文，配讲解版一天两三条慢慢品。", vids:[
    {"t":"王阳明&传习录","bvid":"BV1G4411L7w8","up":"WithEric","dur":"1205:30","play":2717799,"pageCount":48,"durationSeconds":72330,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"国学-《传习录》讲读by王德峰(字幕➕ppt版）全7天22课150节","bvid":"BV16Z4y147Ja","up":"芮颖酱","dur":"1778:18","play":2075550,"pageCount":151,"durationSeconds":106698,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王德峰教授讲《传习录》（全7讲）","bvid":"BV1ZL4y137UF","up":"账号已注销","dur":"250:54","play":779764,"pageCount":7,"durationSeconds":15054,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【西南大学】孟凡君教授逐句讲透《传习录》（完结）","bvid":"BV1qp4y187SY","up":"琴剑书馆孟凡君","dur":"2217:40","play":363701,"pageCount":36,"durationSeconds":133060,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"30 分钟重塑你的《传习录》世界观！它是一本教你在红尘俗世中，修炼出强大内核的武林秘籍！一口气看懂【传习录：心学修炼指南】","bvid":"BV1qK5T6pEoa","up":"一麟读书","dur":"34:27","play":169106,"pageCount":1,"durationSeconds":2067,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"度阴山 · 通俗解读", desc:"度阴山相关的王阳明讲解、有声读物与历史内容。课程、原著与配音解读以视频页标注为准。", vids:[
    {"t":"度阴山讲王阳明（合集）","bvid":"BV1494y1f7TX","up":"账号已注销","dur":"323:54","play":27866,"pageCount":4,"durationSeconds":19434,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【有声书】知行合一王阳明   [欲成大事着 必读王阳明] 致良知 何为良知？","bvid":"BV13yNyeJE4j","up":"闲鱼听书","dur":"1118:59","play":268965,"pageCount":74,"durationSeconds":67139,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"有声书《王阳明：知行合一》心即理、知行合一、致良知","bvid":"BV1cm411C7mx","up":"朱家小仙的跟班","dur":"1118:59","play":97311,"pageCount":74,"durationSeconds":67139,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【有声书】知行合一王阳明1+2合集完结   [欲成大事着,必读王阳明] 致良知 何为良知？","bvid":"BV1cwEizYEqK","up":"勤者读书听书","dur":"1607:48","play":22578,"pageCount":108,"durationSeconds":96468,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【知行合一五千年】度阴山讲中国史 两部全","bvid":"BV1RdopBaE2m","up":"听书音乐喵","dur":"1457:53","play":6473,"pageCount":78,"durationSeconds":87473,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]},
  {cat:"阳明心学", who:"心学实践", desc:"原典诵读、心学课程与不同作者的主题解读。读完后选一件真实小事练习，避免只收藏。", vids:[
    {"t":"王阳明《传习录·徐爱录》诵读：此心光明，亦复何言【由“春风不可负”点播】","bvid":"BV11u4y1h7Ry","up":"诵读客","dur":"38:00","play":99872,"pageCount":1,"durationSeconds":2280,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"【王德峰教授讲座】王阳明心学 （全8讲）","bvid":"BV15Z4y1R76Z","up":"账号已注销","dur":"279:09","play":4566837,"pageCount":7,"durationSeconds":16749,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"王阳明&传习录","bvid":"BV1G4411L7w8","up":"WithEric","dur":"1205:30","play":2717799,"pageCount":48,"durationSeconds":72330,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"五百年来王阳明~郦波","bvid":"BV1w7WVzQE3Z","up":"米道转化者","dur":"617:34","play":25057,"pageCount":17,"durationSeconds":37054,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"弱者靠意志力硬撑，强者用“事上练”碾压。——王阳明","bvid":"BV1C1AuzWEwN","up":"砺心社TheSoulforge","dur":"31:26","play":14750,"pageCount":1,"durationSeconds":1886,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"},
    {"t":"人物-熊逸[王阳明：一切心法1+2]全72集,普通读者罕有知道，王阳明原是一个被翻案的奸佞。《明实录》里的王阳明不但奸邪，还很有几分色厉内荏的丑态，是一个墙头草","bvid":"BV1xo4y1T7cU","up":"听书时间","dur":"1116:45","play":5191,"pageCount":56,"durationSeconds":67005,"metadataCheckedAt":"2026-10-22","playCapturedAt":"2026-11-06"}
  ]}
];
window.XINXUE_GUIDE = {
 "intro": "王阳明（1472–1529）：明代思想家、军事家，中国历史上少有的「立德、立功、立言」三不朽。心学核心就一句——力量在你自己心里，不在外面。",
 "steps": [
  {
   "t": "① 听故事",
   "d": "先看郦波《五百年来王阳明》（央视网百家讲坛免费），把心学的来龙去脉搞明白，别急着读原文。"
  },
  {
   "t": "② 搭框架",
   "d": "用董平 / 王德峰的课（YouTube/B站），掌握「心即理、知行合一、致良知」三大命题的内在逻辑。"
  },
  {
   "t": "③ 读原典",
   "d": "翻《传习录》，配合讲解版，一天两三条慢慢品，不必求快。"
  },
  {
   "t": "④ 落到事上",
   "d": "在真实场景里练：遇事先向内看（省察克治），想明白就立刻做（知行合一）。"
  }
 ],
 "concepts": [
  {
   "k": "心即理",
   "d": "天理不在外面的事物上，就在你心里。判断是非的标准，内心本来就有。"
  },
  {
   "k": "知行合一",
   "d": "真知必然带出行动；知而不行，只是未知。别把「听懂了」当成「做到了」。"
  },
  {
   "k": "致良知",
   "d": "把内心本来就有的良知（是非判断）扩充开来，落实到每一件事上。"
  },
  {
   "k": "四句教",
   "d": "无善无恶心之体／有善有恶意之动／知善知恶是良知／为善去恶是格物。"
  }
 ]
};
