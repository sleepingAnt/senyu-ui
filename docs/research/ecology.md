# 森语 UI ｜ 全球生境与自然运动调研

**研究目标**　找到能承担交互功能、经得住放大观察的自然结构。读图时先遮去颜色，检查能否从叶序、翅形、足的落点认出生物。再暂停动画，检查能否读出操作状态。

[查看切叶蚁步态交互图](./ant-study.html)　·　[16 个生境样本](#一生境样本)　·　[四季与物候](#二四季与物候)　·　[动作观察](#三动作观察)　·　[昆虫进度条](#四昆虫进度条)　·　[实现与验证](#五实现与验证)

## 观察结论

- **从一个地点出发。** 先确定地区、水分和生长条件，再选植物与动物。上一版将北非耳廓狐与美洲巨柱仙人掌同框，混淆了两地物种。索诺兰可以用仙人掌鹪鹩、访花蜂或食蜜蝙蝠。纳米布则有适合表现雾水的沙丘草和甲虫。[史密森尼国家动物园](https://nationalzoo.si.edu/animals/fennec-fox) · [美国国家公园管理局](https://www.nps.gov/tont/learn/nature/saguaro.htm) · [亚利桑那索诺拉沙漠博物馆](https://desertmuseum.org/books/nhsd_bees.php)
- **让动作表达数据。** 蚂蚁负重行走适合连续进度，尺蠖一伸一缩适合分段任务，水黾划水后滑行适合惯性滚动。把三者放在同一条轨道上匀速平移，会抹掉它们最有辨识度的特征。
- **区分季节、天气和昼夜。** 选择夏季可以提高雨林的湿润感，实际降雨应当是可独立开关的天气表现。选中冬季不应让所有地区同时落雪、结冰。潮位、物候和任务进度也要分开。
- **细节要有来处。** 松果鳞片绕着轴排列，荷叶脉从中心向外分叉，竹叶的脉走向与长轴一致。生物主体、远近层、阴影、反光和微小纹理均由几何与光照计算生成。禁止将原有贴图描边后嵌入 SVG。

## 一、生境样本

参考 [IUCN 全球生态系统分类](https://iucn.org/resources/conservation-tool/iucn-global-ecosystem-typology) 的层级方法。下表是为绘制和交互挑选的 **16 个地域样本**，涵盖陆地、淡水、海陆过渡带与近海。它们的尺度不同，不能当作全球生态系统的穷尽分类。表中“观察对象”来自资料，“可试做的交互”属于设计推演。同一行列出的物种未必在同一株植物、同一季节共现。

### 林下、林冠与灌丛

| 地区与环境 | 观察对象 | 可试做的交互 | 资料 |
|---|---|---|---|
| 01 英国温带落叶栎林 | 夏栎 *Quercus robur* 的短叶柄、圆裂片、长果梗与壳斗。冬尺蛾幼虫在春芽附近取食 | 用圆裂片构成按键受力面。尺蠖沿小枝丈量分段进度。橡实嵌入壳斗表示选中 | [林地信托](https://naturescalendar.woodlandtrust.org.uk/what-we-record-and-why/species-we-record/trees/oak-pedunculate/) · [英国皇家园艺学会](https://www.rhs.org.uk/biodiversity/winter-moth-caterpillars) |
| 02 阿拉斯加北方针叶林 | 黑云杉、白云杉、纸皮桦、山杨。红松鼠取食云杉球果种子，留下鳞片堆 | 云杉针叶沿小枝分布形成刻度，球果鳞片层叠形成折叠列表。桦皮横向纹理只用于低对比背景 | [迪纳利国家公园](https://www.nps.gov/im/cakn/dena.htm) · [松鼠与球果](https://npgallery.nps.gov/AssetDetail/aceb530e-d4e5-4433-9115-900e61d8a65a) |
| 03 中国江南毛竹林 | 毛竹地下竹鞭、笋箨、节与节间。黄脊竹蝗有背部黄纵纹和发达的后足 | 竹节标章节，节间表示局部进度。翻页时后足先收拢再蹬离，落定后叶片出现一次短振 | [毛竹生长](https://lyj.hunan.gov.cn/lyj/tslm_71206/lykp/syjs/201512/t20151227_2606572.html) · [黄脊竹蝗形态](https://lyj.hunan.gov.cn/tslm_71206/lykp/syjs/201512/t20151227_2618522.html) |
| 04 巴拿马低地热带湿林 | 林冠枝杈上的附生蕨、兰科、积水型凤梨。巴罗科罗拉多岛记录有切叶蚁 *Atta colombica* | 以枝杈承托层级菜单。切叶蚁衔叶沿枝搬运。凤梨叶丛围出的蓄水空间可以显示容量 | [史密森尼附生植物](https://striresearch.si.edu/rainforest/home/a-little-known-layer-piggyback-in-the-rainforest/) · [岛上蚁群调查](https://repository.si.edu/server/api/core/bitstreams/6d8bb1d1-2a4c-4a87-baa9-540c744ca570/content#page=1) · [搬运影像](https://www.si.edu/object/leaf-cutter-ants%3Ayt_zPyimcX70qk) |
| 05 意大利地中海常绿灌丛 | 乳香黄连木、欧石楠、草莓树、香桃木、迷迭香。地中海地区有多类野蜂和蜜蜂访花 | 常绿窄叶沿枝轴排列，适合密集的刻度和多级筛选。花序供访花蜂短暂停靠，显示焦点 | [意大利保护区](https://www.parks.it/mn.tempio.giove.anxur/Epar.php) · [地中海访花蜂研究](https://pubmed.ncbi.nlm.nih.gov/32097590/) |
| 06 澳大利亚东部硬叶林地 | 桉树上的竹节虫。山龙眼科佛塔树属 *Banksia* 的密集花序由许多小花组成 | 在静止的细枝中藏一只竹节虫，获得焦点时先抬前足。用小花逐圈展开显示一组任务完成度 | [澳大利亚博物馆](https://australian.museum/learn/animals/insects/leaf-and-stick-insects-order-phasmatodea/) · [澳大利亚国家植物园](https://anbg.gov.au/banksia/) |

### 草地、荒漠与寒地

| 地区与环境 | 观察对象 | 可试做的交互 | 资料 |
|---|---|---|---|
| 07 北美高草草原 | 大须芒草、柳枝稷、印度草。乳草叶对生，蓇葖果内有带丝毛的种子，是帝王蝶幼虫的重要食物来源 | 草茎成组传递阵风，穗端滞后。乳草果开裂、种子脱离，表达发送成功。帝王蝶停在乳草旁 | [高草草原](https://www.nps.gov/places/000/tallgrass-prairie-trails.htm) · [乳草与帝王蝶](https://www.nps.gov/articles/000/milkweed-and-monarchs.htm) |
| 08 东非稀树草原 | 肯尼亚莱基皮亚的膨刺金合欢与树栖蚂蚁。另一个可选地点是塞伦盖蒂的角马、斑马与羚羊群 | 近景用膨刺节点与小蚁巡游表示树形导航。迁徙只用于独立远景，避免用一片草地承载所有物种 | [金合欢与蚁](https://pubmed.ncbi.nlm.nih.gov/28307618/) · [联合国教科文组织](https://whc.unesco.org/en/list/156) |
| 09 美国亚利桑那州索诺兰荒漠 | 巨柱仙人掌纵棱可随含水量改变。仙人掌属 *Opuntia* 的扁掌是茎。仙人掌蜂 *Diadasia rinconis*、鹪鹩和食蜜蝙蝠 | 厚掌按钮轻压，刺座从边缘可见。用纵棱开合显示储量，访花蜂逐花停靠表示星级 | [巨柱仙人掌](https://www.nps.gov/tont/learn/nature/saguaro.htm) · [扁平茎](https://rangeplants.tamu.edu/plant/pricklypear/) · [仙人掌蜂](https://desertmuseum.org/books/nhsd_bees.php) · [传粉与散布](https://www.nps.gov/tont/learn/nature/saguaro.htm) |
| 10 纳米比亚纳米布海岸雾沙漠 | 沙丘草 *Stipagrostis sabulicola* 截留雾滴。部分 *Onymacris* 拟步甲会在雾中调整体姿收集水分 | 连接等待时草叶凝珠。恢复后两滴合并下滑，甲虫迎雾抬腹。不要把收雾行为套到所有拟步甲 | [纳米布沙海](https://whc.unesco.org/en/list/1430/) · [沙丘草集雾](https://pmc.ncbi.nlm.nih.gov/articles/PMC3385753/) · [甲虫行为](https://pubmed.ncbi.nlm.nih.gov/20637085/) |
| 11 阿拉斯加北极苔原 | 羊胡子草类的草墩、矮柳、矮桦、苔藓与地衣。驯鹿有开阔的蹄面 | 草墩边界适合做不规则选区。用细秆上的白色果毛响应风向，低矮灌木控制天际线 | [苔原植被](https://www.nps.gov/articles/000/fire-in-ecosystems-arctic-tundra.htm) · [驯鹿](https://www.nps.gov/bela/learn/nature/caribou.htm) |
| 12 落基山高山草甸 | 苔状蝇子草 *Silene acaulis* 长成紧密的垫状群落，岩面有地衣。美洲鼠兔储草，黄腹旱獭冬眠 | 小花聚成一簇表示分组计数。空间很小时只保留垫状外缘。雪季以储草堆代替反复出现的活跃动物 | [落基山国家公园](https://home.nps.gov/romo/learn/nature/alpine_tundra_ecosystem.htm) |

### 淡水、河口与海洋

| 地区与环境 | 观察对象 | 可试做的交互 | 资料 |
|---|---|---|---|
| 13 东亚浅水荷塘 | 莲 *Nelumbo nucifera* 有无缺口的盾状叶和放射分叉叶脉。常见睡莲浮叶带径向缺口。水黾和蜻蜓适合分别研究水面与空中运动 | 莲蓬孔位天然适合多选。荷叶承接露珠拖柄，睡莲叶缺口指示旋钮方向。水黾沿水面划行 | [荷叶脉与莲蓬](https://plant.sdut.edu.cn/2024/0103/c11388a508476/page.htm) · [中科院植物所](https://www.ib.cas.cn/2019gb/kepu/yuandi/201309/t20130926_3940028.html) · [水黾](https://www.nature.com/articles/nature01793) · [蜻蜓](https://pubmed.ncbi.nlm.nih.gov/17930724/) |
| 14 巴西潘塔纳尔洪泛平原 | 水位涨落改变草地与水体边界。浮生植物有槐叶萍属和大薸，保护区记录有巨型睡莲、凯门鳄与鹦鹉 | 可伸缩底部面板采用漫滩边界，浮叶随水位上移成群，退水后露出泥线。适用于容量对比 | [联合国教科文组织](https://whc.unesco.org/en/list/999/) · [水生植物群落](https://www.scielo.br/j/bjb/a/LYj6V7LRVFw3H5RXHKFPHqL/?lang=en) |
| 15 东南亚潮间带红树林 | 新加坡双溪布洛有不同形态的支柱根、呼吸根和在低潮泥面活动的弹涂鱼。马来西亚另有与海桑相关的萤火虫观赏点 | 支柱根用于层级导航，呼吸根用于水位刻度，潮位改变可见长度。夜间另做河岸萤火虫状态灯 | [根形](https://www.nparks.gov.sg/visit/parks/sungei-buloh-wetland-reserve/special-features/mangrove-plants) · [弹涂鱼](https://www.nparks.gov.sg/publications-resources/articles/awake-to-sungei-buloh-wetland-reserve) · [海桑与萤火虫](https://www.mdkt.gov.my/en/visitors/places-interest/laman-tun-sri-lanang) |
| 16 北美太平洋沿岸巨藻林 | 巨藻是大型褐藻。固着器抓住岩石，气囊托起叶状体，海胆和海星在基部活动 | 长列表使用系在底部的柔性侧轨，气囊显示当前位置。水流反向时末梢有延迟，固着点不动 | [蒙特雷湾水族馆](https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest) · [巨藻形态](https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-kelp) |

## 二、四季与物候

**物候**指发芽、开花、结果、迁徙等事件出现的时间与周期。保留统一的春、夏、秋、冬入口，同时展示所选地点的本地状态。下面每格是可绘制的**代表性镜头**，不是对具体日期、物种同现或天气出现概率的预测。南半球按当地季节理解。赤道附近采用四个浏览位置，给每个位置加本地名称。[美国国家物候网络](https://nps.usanpn.org/about/phenology) · [英国气象局](https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/rain/rainy-seasons) · [季节成因](https://www.metoffice.gov.uk/blog/2025/why-do-we-have-seasons)

| 样本 | 春 | 夏 | 秋 | 冬 |
|---|---|---|---|---|
| 栎林 | 芽鳞松开，幼虫上枝 | 圆裂叶舒展，果实青绿 | 壳斗与褐色橡实分离 | 保留枝叉、芽与落叶层 |
| 北方针叶林 | 枝梢融雪 | 新梢、针束形成明暗层 | 桦叶转黄，云杉保持绿色 | 针叶承雪，枝梢压低 |
| 毛竹林 | 笋箨包裹新笋 | 新竹展叶，节上白粉 | 竹叶仍绿，老秆泛灰 | 地下笋芽，地上留叶 |
| 巴拿马湿林 | 旱季末，林窗明亮 | 雨季初，附生凤梨存水 | 多雨，枝干湿暗 | 雨季末转旱，叶面渐干 |
| 地中海灌丛 | 访花蜂、花序 | 暑旱，革质叶高光 | 初雨后地表变深 | 冬雨与常绿叶 |
| 澳大利亚硬叶林 | 新梢和卷叶 | 叶影、竹节虫 | 木质果序 | 选择冬花型佛塔树 |
| 高草草原 | 低位新芽 | 乳草花球与幼虫 | 草穗、种荚、丝毛 | 干秆折弯，种荚空置 |
| 东非草原 | 本地雨期返青 | 草渐干，树下阴影变密 | 雨后出现新草带 | 枯草、果荚和兽径 |
| 索诺兰 | 冬雨充足时春花繁盛 | 干热前夏过渡到季风雨，巨柱果熟 | 退热，留干果壳 | 冬雨，休眠种子等待萌发 |
| 纳米布 | 雾沿沙脊上移 | 热沙与短阴影 | 沙纹重排，叶面结滴 | 冷色海雾，草丛截水 |
| 北极苔原 | 小片融雪 | 果毛、矮灌木、浅水 | 矮桦转色 | 风蚀雪纹覆盖草墩 |
| 高山草甸 | 雪缘出芽 | 垫状植物开花 | 红叶与储草堆 | 石缝积雪，隐藏冬眠者 |
| 荷塘 | 卷叶钻出水面 | 挺水叶、蜻蜓、水黾 | 莲蓬成熟，残叶低垂 | 枯梗留在水面，北方地点可结冰 |
| 潘塔纳尔 | 选定样点的涨水初期 | 洪水扩展 | 退水与植被边界 | 残留水湾、草地 |
| 东南亚红树林 | 新梢 | 湿润林冠 | 局部落叶或果实 | 阴天漫射光，仍保留绿叶 |
| 太平洋巨藻林 | 新叶状体 | 表层藻冠 | 叶片磨损、缺刻 | 风浪加剧，留稳固基部 |

**需要单独建模的地方**

- 巴罗科罗拉多岛研究站的记录把 1–4 月列为旱季，5–12 月为雨季。该时间表只适用于所选样地。[岛上气候记录](https://biogeodb.stri.si.edu/bioinformatics/bci_soil_map/climate.php)
- 索诺兰当地常用五季描述气候，尤其区分季风前的干热和季风期。界面可在“夏”内设置“干热 / 雨后”两个状态。巨柱仙人掌的花在晚春到初夏，盛夏可见成熟果实。[博物馆的五季说明](https://blog.desertmuseum.org/2020/01/30/can-you-sense-the-season/) · [巨柱花果](https://www.nps.gov/tont/learn/nature/saguaro.htm)
- 潘塔纳尔同一季节的洪峰因位置而异。红树林的涨落潮也不能用四季代替。纳米布起雾与否、巨藻林的流速均为独立变量。上表对应格为艺术选景，生产版若标注月份，应按具体样地复核。[水文周期研究](https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1116851/1/Vegetation-rainfall-and-pulsing-hydrology-2019.pdf#page=3) · [潮间带](https://www.nparks.gov.sg/publications-resources/articles/awake-to-sungei-buloh-wetland-reserve)

## 三、动作观察

以下左栏记录可追溯的生物学依据，右栏是可以用代码验证的假设。所有时间缩放、关节角度、材质参数都需要实测或标明为美术取值。

| 对象 | 可观察的特征 | 代码绘制与动作建议 |
|---|---|---|
| 叶片 | 不同物种的平行脉、羽状脉、掌状脉有明显区别。宽叶在强风中会变形。[叶脉类型](https://woodyplantstutorial.nres.illinois.edu/venation/) · [风中形变](https://academic.oup.com/jxb/article-abstract/40/8/941/605983?login=false) | 先生成主脉和分叉，再让叶缘在对应位置形成叶尖或裂片。叶柄是支点，点击的局部下陷，叶背随折角露出。固定文字与点击区域 |
| 蕨叶 | 典型幼叶呈卷曲状，从基部向顶端逐步解卷。[蕨类形态参考](https://www.apsu.edu/field-biology/files/TheFernsandFernAlliesofLBL.pdf#page=14) | 展开面板时，从基部释放中心线曲率，已展开部分长出羽片，顶端继续卷曲。收起时反向播放是交互比喻 |
| 松果 | 成熟球果的鳞片随湿度被动开合。干时更容易张开。[Nature 研究](https://www.nature.com/articles/37745) | 每片鳞片有自己的基部与厚度，转动后遮挡关系改变。展开是自然过程的时间压缩 |
| 卷须 | 黄瓜卷须内部的不对称收缩与盘绕有关。[卷须研究](https://pubmed.ncbi.nlm.nih.gov/22936777/) | 连线吸附时先固定端点，曲线中段收紧成螺旋，脱开时从末端解除约束 |
| 切叶蚁 | 蚁群衔叶返回巢穴。负重改变支撑足重叠时间，坡度影响头与叶片的姿态。[影像](https://www.si.edu/object/leaf-cutter-ants%3Ayt_zPyimcX70qk) · [负重稳定性](https://pmc.ncbi.nlm.nih.gov/articles/PMC3534694/) · [头部姿态](https://pubmed.ncbi.nlm.nih.gov/20473675/) | 前中后足从胸部附近分别发出。进入支撑期后脚尖留在枝面接触点。叶片基部锁在颚部，经过坡顶略滞后回正 |
| 尺蠖 | 尺蛾幼虫胸足与后段腹足间隔很大，爬行时后段移向前方，背部拱起。[加州大学](https://ipm.ucanr.edu/home-and-landscape/omnivorous-looper/) | 先固定前足、收后端，再固定后端、探前端。约束体节总长度，用拱高吸收两端距离的变化。用于分段进度 |
| 水黾 | 中足向后划水，水面张力承重，划水会产生水下涡。[Nature 研究](https://www.nature.com/articles/nature01793) | 两个中足接触处先压低水面，再各自产生一条消散尾迹。身体冲出后减速滑行。涟漪不应从腹部连续冒出 |
| 蜻蜓 | 前后两对翅膀存在可调的相位差。[悬停研究](https://pubmed.ncbi.nlm.nih.gov/17930724/) | 把四翅分开建模，悬停、转向、停栖用不同翼姿。只在焦点切换时短飞，不追赶指针 |
| 瓢虫 | 硬质鞘翅下有可折叠的膜质后翅。[东京大学](https://www.u-tokyo.ac.jp/focus/en/press/p_20170908.html) | 触发完成时鞘翅抬起，膜翅分折线展出，再短暂离开。斑点随鞘翅各自运动。日常勾选只保留触角与足部动作 |
| 萤火虫 | 泰国部分 *Pteroptyx* 属萤火虫会在树上同步闪光。不同种、地点与环境下不能共用一个固定闪频。[节律研究](https://pubmed.ncbi.nlm.nih.gov/5644256/) | 低亮度、缓变、局部发光，光源位于腹部。未读状态由常亮点和文字表达。不可用大面积明暗反差制造闪烁 |
| 迎雾甲虫 | 纳米布部分拟步甲依靠特定体姿集雾。[迎雾行为](https://pubmed.ncbi.nlm.nih.gov/20637085/) | 足固定在沙脊，身体俯下、腹部抬高。露珠积聚、合并、滚动。适合等待网络恢复 |
| 黄脊竹蝗 | 成虫后足有显著腿节结构，头胸背面有辨识性黄纹。[形态描述](https://lyj.hunan.gov.cn/tslm_71206/lykp/syjs/201512/t20151227_2618522.html) | 翻页落点离散，适合“屈腿蓄力、跃迁、屈腿落定”。大跨度跳页不应让蚂蚁急速跑完全程 |

## 四、昆虫进度条

### 优先研究负重切叶蚁

切叶蚁自带方向、负载与目的地。把一片叶子运回巢穴的过程，能够同时回答“向哪里走”“搬了什么”“到没到”。[交互步态图](./ant-study.html) 采用定点侧视，枝面向后运动以便观察足端是否滑步。它是观察模型，不代表某个真实任务的完成百分比。

**物种边界。** 巴拿马案例证实当地存在 *Atta colombica*。步态与坡度研究对象是另一种切草蚁 *Atta vollenweideri*。可借鉴负载平衡原理，不应把后者的试验数据标成前者的实测值。下面的六足示意用两组交替支撑为基础，加入触地重叠。论文还记录了长负载下后足前移时拖地的情形，简化模型没有复现所有步态。[巴拿马调查](https://repository.si.edu/server/api/core/bitstreams/6d8bb1d1-2a4c-4a87-baa9-540c744ca570/content#page=1) · [稳定性实验](https://pmc.ncbi.nlm.nih.gov/articles/PMC3534694/) · [负重与坡度实验](https://pubmed.ncbi.nlm.nih.gov/20473675/)

| 任务状态 | 数值与可访问性 | 视觉响应 |
|---|---|---|
| 确定进度 | 原生 progress 和可见数字读取同一数据源 | 枝条上精确标出完成位置，足部沿地面交替落下，叶尖可越过标线，不能用叶尖读数 |
| 数据暂时不变 | 保留最新真实值，明确显示等待状态 | 在最近一次落足后停稳，偶尔轻探触角。任务暂停时动作全部静止 |
| 数值大幅跳变 | 读数同步更新，允许用户立即中断 | 用一次极短的前景遮挡或直接切换姿态，避免六足高速空转。回退与重试不做倒放 |
| 未知总量 | 去掉 progress 的 value，提供“处理中”文本 | 改用局部搬运动作，场景没有百分比终点 |
| 出错 | 保留上次成功位置、原因和重试操作 | 停步，叶片轻落。错误符号和文字长期可见 |
| 完成 | 任务确认成功后才显示 100% | 蚁停在终点，放下叶片，留下确定的完成标记。减弱动效时直接显示结果 |

### 另外两种进度

1. **尺蠖与分段构建。** 每个里程碑对应一个枝节。前足先够到下一节，后足收拢代表该节已确认。用节点本身标出已完成数量，避免身体弯曲改变读数。
2. **莲塘与传输缓冲。** 水黾由中足完成一划，尾迹表示刚刚发生了传输。水面刻度显示真实缓冲范围，滑行距离不用于推算已传字节。

## 五、实现与验证

### 绘制顺序

1. 用可重复的随机种子生成枝条中心线、节距、宽度和叶序。沿曲线弧长布置足点与刻度。相邻帧复用同一份几何，避免噪点闪烁。
2. 将轮廓、二级结构和微细节分开。叶片有叶缘曲率、主脉、脉间薄面、分叉和表皮亮斑。甲虫有独立鞘翅、中缝与膜翅。小尺寸先去掉表皮纹理，保留外轮廓、关键关节和状态。
3. 让力从接触点传递。叶片受压后，主脉弯曲带动叶缘，附着露珠沿局部坡度滚落。支撑中的虫足以枝条上的位置为准，根据髋部与足端位置反求关节角。
4. 用真实经过的时间推进动作。步相随沿轨道走过的距离变化。速度为零时停止迈腿。静态界面不维持动画循环，后台恢复时不补播积压帧。
5. 控件语义、可聚焦元素、文字、业务事件独立于绘制层。视觉层完全移除后，键盘仍能调整滑块、切换复选框、访问进度。绘制层不拦截焦点或重复朗读。

### 生产前的验证清单

- [ ] 在单色剪影下能分辨栎叶、竹叶、荷叶、仙人掌扁茎。用三档尺寸检查文字区、边线与焦点环。
- [ ] 把动作放慢到四分之一速。足端接触期无滑动，抬足不穿透枝面，叶片与大颚相连，前后腿遮挡合理。
- [ ] 测试 0%、1%、50%、99%、100%、卡住、未知总量、取消和重试。每一帧读数与任务状态一致。[MDN 进度语义](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)
- [ ] 切换场景与季节不丢焦点、选项、输入值及滚动位置。季节、降水、风、潮与昼夜有独立测试。
- [ ] 支持系统减弱动效和页面开关，非必要的持续运动可暂停，萤光避免强闪。[W3C 交互动效](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [暂停、停止或隐藏](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [闪烁阈值](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- [ ] 以可注入时钟和固定种子做视觉回归。分别记录单控件和大量控件同屏的帧时间、长任务和内存。性能目标要在目标设备上验证。
- [ ] 发行前检查 SVG 外链、位图、Canvas 图像采样、内嵌图片数据与第三方素材依赖。资料只用作观察和引用。组件及网站的代码许可、依赖归属、发布方式和兼容性声明需要另行核定。

**建议首批验证顺序**　先检查切叶蚁行走、栎叶按压和水黾划行。它们分别暴露关节接地、柔性形变和流体反馈三类难题。通过之后再扩展到其他控件。本文和步态图属于开工前研究，未替换原网站、组件包或现有插图。
