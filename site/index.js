import {
  tr,
  language,
  zh,
  installLanguage,
  staticLabels,
  localMarkup,
  translateDemo,
} from "./lang.js";
import { guide, phenology } from "./words.js";
import { installLandscape } from "./landscape.js";
(() => {
  const { icon, esc, burst, notify, motion, animate } = window.Senyu;
  const $ = (sel) => document.querySelector(sel);
  const all = (sel) => [...document.querySelectorAll(sel)];
  const root = document.documentElement;
  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem("senyu-" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  function save(key, val) {
    try {
      localStorage.setItem("senyu-" + key, JSON.stringify(val));
    } catch {
      /* Session state works without storage. */
    }
  }
  const { environments, seasons, setScene } = Senyu;
  const locationButton = $("#habitat"),
    places = $("#places");
  const updateLabels = staticLabels(document.body);
  installLanguage();
  updateLabels();
  const seasonKeys = ["春", "夏", "秋", "冬"];
  let seasonNames = seasonKeys.map(tr);
  const seasonImages = ["cherry", "sunflower", "maple", "flake"];
  const known = read("landscape", {});
  let scene = Object.hasOwn(environments, known.scene) ? known.scene : "forest";
  let season = seasons.includes(known.season) ? known.season : "spring";
  const bio = (key, h = Senyu.habitat()) =>
    '<span class="bio" aria-hidden="true">' +
    Senyu.svgArt(key, h, true) +
    "</span>";
  $(".emblem").innerHTML = bio("oak") + bio("acorn");
  $("#empty").insertAdjacentHTML("afterbegin", Senyu.art("seed"));
  const landscape = installLandscape($(".landscape"));
  const labelFor = (key) =>
    bio(environments[key].symbol, Senyu.habitat(key, "spring")) +
    tr(environments[key].title);
  function toggleMenu(show) {
    places.hidden = !show;
    locationButton.setAttribute("aria-expanded", show);
    if (show)
      animate(
        places,
        [
          { transform: "translateY(-4px)", opacity: 0 },
          { transform: "translateY(0)", opacity: 1 },
        ],
        { duration: 200 },
      );
  }
  for (const id of Object.keys(environments)) {
    const b = document.createElement("button");
    b.dataset.place = id;
    b.innerHTML = labelFor(id) + icon("check");
    b.onclick = () => {
      toggleMenu(false);
      locationButton.focus();
      chooseClimate(id, season);
    };
    places.append(b);
  }
  locationButton.onclick = () => toggleMenu(places.hidden);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".habitat")) toggleMenu(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest(".habitat")) toggleMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !places.hidden) {
      toggleMenu(false);
      locationButton.focus();
    }
    if (
      places.contains(e.target) &&
      [
        "ArrowDown",
        "ArrowUp",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
      ].includes(e.key)
    ) {
      e.preventDefault();
      const allPlaces = [...places.children];
      const columns =
        getComputedStyle(places).gridTemplateColumns.split(" ").length;
      const offset = {
        ArrowDown: columns,
        ArrowUp: -columns,
        ArrowLeft: -1,
        ArrowRight: 1,
      }[e.key];
      const index =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? allPlaces.length - 1
            : allPlaces.indexOf(e.target) + offset;
      allPlaces[(index + allPlaces.length) % allPlaces.length].focus();
    }
    if (e.key === "ArrowDown" && e.target === locationButton) {
      e.preventDefault();
      toggleMenu(true);
      places.querySelector("[aria-pressed=true]").focus();
    }
  });
  seasons.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.innerHTML =
      bio(seasonImages[i], Senyu.habitat("forest", s)) + seasonNames[i];
    btn.setAttribute("aria-label", seasonNames[i] + (zh() ? "季" : ""));
    btn.onclick = () => chooseClimate(scene, s);
    $("#seasons").append(btn);
  });
  function materialName(name, id) {
    if (!zh()) return guide(id, language()).split("~")[0];
    const h = Senyu.currentHabitat();
    if (id === "Button") return h.plant + "按钮";
    if (id === "Checkbox")
      return (
        (h.id === "sand"
          ? "砂岩"
          : h.id === "bamboo"
            ? "竹节"
            : h.snow
              ? "冰晶"
              : "年轮") + "复选框"
      );
    if (id === "Stepper" && scene === "forest") return name;
    if (id === "Rate" || id === "Stepper")
      return (
        ({
          acorn: "橡果",
          seedpod: "莲蓬",
          lotus: "荷花",
          cone: "松果",
          pear: "仙人掌果",
          berry: "浆果",
          pod: "种荚",
          bamboo: "竹叶",
          star: "海星",
          banksia: "佛塔花",
          orchid: "兰花",
          cotton: "棉草",
          campion: "蝇子草",
          monarch: "斑蝶",
          beetle: "甲虫",
          lily: "睡莲",
        }[h.fruit] || "果实") + (id === "Rate" ? "评分" : "计数器")
      );
    return name;
  }
  function atmosphere() {
    const climate = $(".weather");
    const rain = scene === "rain" && season === "summer";
    const snow = Senyu.currentHabitat().snow;
    const leaves =
      !["sand", "namib", "kelp"].includes(scene) &&
      (season === "autumn" || season === "spring");
    climate.className =
      "weather " +
      (rain ? "rain" : snow ? "snow" : leaves ? "leaves" : "sunlit");
    const count = rain ? 42 : snow ? 28 : leaves ? 9 : 0;
    climate.replaceChildren();
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("i");
      const size = rain ? 1 : snow ? 2 + (i % 4) : 6 + (i % 5);
      const seconds = rain ? 0.75 + (i % 5) / 10 : 6 + (i % 5);
      const x = (i % 2 ? 70 : 0) + ((i * 13.21) % 29);
      bit.style.cssText = `left:${x}%;width:${size}px;animation-delay:-${i * 1.24}s;animation-duration:${seconds}s`;
      climate.append(bit);
    }
  }
  let climateCaption = false;
  function observation() {
    const h = Senyu.currentHabitat();
    if (zh()) return [h.place, h.note];
    const [region, ...notes] = phenology(scene, language()).split("~");
    return [region, notes[seasons.indexOf(season)]];
  }
  function renderClimate(init) {
    const s = scene,
      index = seasons.indexOf(season);
    locationButton.innerHTML = labelFor(s) + icon("down");
    const h = Senyu.currentHabitat();
    const [region, note] = observation();
    locationButton.title = region + " · " + note;
    climateCaption = !init;
    if (climateCaption)
      $("#hero-caption").textContent =
        region + " · " + tr(h.title) + "   /   " + note;
    locationButton.setAttribute(
      "aria-label",
      tr("切换场景") + " · " + tr(environments[s].title),
    );
    all("#places button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.place === s),
    );
    all("#seasons button").forEach((b, i) =>
      b.setAttribute("aria-pressed", i === index),
    );
  }
  function chooseClimate(s, t, init = false) {
    if (!init && s === scene && t === season) return;

    scene = s;
    season = t;
    setScene(scene, season);
    save("landscape", { scene, season });
    landscape(Senyu.currentHabitat());
    atmosphere();
    renderClimate(init);
    if (init) return;
    cards.forEach((card) => {
      const [name, id] = cardData.get(card);
      card.querySelector("h2").firstChild.textContent = materialName(name, id);
    });
    syncSaved();
    filter();
    if (!$("#spec").hidden) renderDesign();
    if (!motion()) return;

    const visible = all(".card:not([hidden]) .demo").filter(
      (el) => el.getBoundingClientRect().top < innerHeight,
    );
    visible.forEach((demo, i) =>
      animate(
        demo,
        [
          { opacity: 0.4, transform: "translateY(5px) scale(.97)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 400, delay: i * 32, easing: "ease-out", fill: "backwards" },
      ),
    );
    all(".falling").forEach((el) => el.remove());
    for (let k = 0; k < 10; k++) {
      const petal = document.createElement("span");
      const x = (k % 2 ? 68 : 0) + Math.random() * 29;
      petal.className = "falling";
      petal.innerHTML = Senyu.svgArt(
        Senyu.currentHabitat().snow ? "flake" : Senyu.currentHabitat().symbol,
        Senyu.currentHabitat(),
        true,
      );
      petal.style.cssText = `width:${9 + Math.random() * 14}px;left:${x}%`;
      $(".motes").append(petal);
      const f = animate(
        petal,
        [
          { transform: "translateY(0)", opacity: 0 },
          { opacity: 0.94, offset: 0.25 },
          { transform: "translate(35px,140px) rotate(135deg)", offset: 0.55 },
          { transform: "translate(-8px,310px) rotate(300deg)", opacity: 0 },
        ],
        { duration: 1300 + Math.random() * 800, delay: k * 56, fill: "both" },
      );
      f.onfinish = f.oncancel = () => petal.remove();
    }
  }
  chooseClimate(scene, season, true);
  const stored = read("saved", []);
  const saved = new Set(Array.isArray(stored) ? stored : []);
  const groups = [
    ["全部组件", "grid"],
    ["基础操作", "tap"],
    ["表单输入", "form"],
    ["导航", "sign"],
    ["数据展示", "layers"],
    ["反馈", "bell"],
  ];
  // Title, public name, category, example markup, interaction notes, search synonyms.
  const entries = [
    [
      "叶片按钮",
      "Button",
      1,
      `<n-button>确认</n-button>
<n-button tone="gold">取消</n-button>`,
      "左侧为主操作，右侧为次操作。以叶柄为支点，按下时叶片微卷，松手时细叶散开。",
      "树叶 确定 取消",
    ],
    [
      "切叶蚁进度条",
      "Progress",
      4,
      '<n-progress value="60" step="10" controls></n-progress>',
      "点播放，切叶蚁背着叶片沿枝条行走。刻线始终显示实际进度。controls 开启演示操作，接入真实任务时可移除。",
      "进度 昆虫 蚂蚁",
    ],
    [
      "瓢虫开关",
      "Switch",
      1,
      `<n-switch checked label="晨光"></n-switch>
<n-switch label="晚风"></n-switch>`,
      "瓢虫沿着枝槽移动，经过的地方长出苔藓。checked 控制开关，on 和 off 可改写两种状态的文字。",
      "石头 toggle 切换",
    ],
    [
      "露珠滑块",
      "Slider",
      1,
      `<n-slider value="65" unit="%"></n-slider>`,
      "拨动露珠，细藤沿着枝条伸展。可用方向键微调，也可通过 min、max 和 step 设置范围与步长。",
      "滑动条 拖动 藤蔓 range",
    ],
    [
      "水黾滑块",
      "WaterSlider",
      1,
      '<n-slider water value="36" unit="%"></n-slider>',
      "拖动水黾，水面漾开两道波纹。方向键可逐格移动。",
      "昆虫 水面 拖动 range",
    ],
    [
      "尺蠖进度条",
      "LoopProgress",
      4,
      '<n-progress insect="worm" controls value="35" step="5"></n-progress>',
      "播放时，尺蠖先固定前足，再拱背收腹，最后向前探出头部。",
      "进度 昆虫 毛毛虫",
    ],
    [
      "叶脉输入框",
      "Input",
      2,
      `<n-input placeholder="为植物取个名字"></n-input>`,
      "叶脉沿着底纹展开，聚焦时露珠滑向叶尖。可设置 maxlength、required 和 name，用于原生表单。",
      "文本 textfield",
    ],
    [
      "果实选择器",
      "Select",
      2,
      `<n-select label="观测地点" options="山谷溪边,林间空地,湖心小岛" images="acorn,fern,lotus"></n-select>`,
      "触碰木纹铭牌，展开林间选单。方向键预览选项，回车选取，Escape 取消。",
      "下拉框 dropdown",
    ],
    [
      "花期日历",
      "DatePicker",
      2,
      `<n-date label="观察日期" value="2026-04-12"></n-date>`,
      "点击年月标题切换月份和年份。方向键移动一天或一周，PageUp 和 PageDown 翻月。可设置 min、max 限制可选日期。",
      "日期 时间",
    ],
    [
      "林间搜索框",
      "Search",
      2,
      `<n-search placeholder="搜索植物" options="银杏,银莲花,雪松,红枫,青苔" images="bud,daisy,cone,maple,fern"></n-search>`,
      "水波间敲入文字，按上下键预览建议，回车选中。也能输入列表以外的名称。",
      "查找 联想",
    ],
    [
      "叶笺文本域",
      "Textarea",
      2,
      `<n-textarea placeholder="记录此刻的风景…" maxlength="80"></n-textarea>`,
      "在叶笺上写一段观察笔记，右下方实时显示已用字数。",
      "多行 输入框",
    ],
    [
      "采集多选框",
      "MultiSelect",
      2,
      '<n-multi-select label="采集物" options="叶片,花瓣,果实,种子,苔藓" images="bud,cherry,berry,acorn,fern" value="叶片,果实"></n-multi-select>',
      "逐个勾选采集物，每次勾选都会更新值。完成收起菜单，清空移除全部选择。",
      "复选 下拉 多选",
    ],
    [
      "林径级联",
      "Cascader",
      2,
      '<n-cascader label="选择生境" options="山地/高山草甸,山地/针叶林,湿地/荷塘,湿地/红树林,海洋/巨藻森林"></n-cascader>',
      "斜线表示层级，逗号分隔不同路径。展开分支后点选末级，或用左方向键返回。",
      "联动 二级菜单 下拉 分类",
    ],
    [
      "物候日期范围",
      "DateRange",
      2,
      '<n-date-range label="观察周期" value="2026-04-12,2026-04-18"></n-date-range>',
      "先点开始日，再选结束日。可跨月或逆序选择，按 Escape 放弃尚未完成的范围。",
      "日历 时间段 区间",
    ],
    [
      "日晷时间选择",
      "TimePicker",
      2,
      '<n-time label="出发时间" value="08:30" step="5"></n-time>',
      "分列选择小时和分钟，点确定后提交。step 是分钟间隔，支持方向键。",
      "时分 时间选择器",
    ],
    [
      "花色选择器",
      "ColorPicker",
      2,
      '<n-color value="#315f46" label="标记色"></n-color>',
      "从叶片色样中选择一种颜色。可通过 options 指定一组逗号分隔的六位十六进制色值。",
      "颜色 调色板 色卡",
    ],
    [
      "松果密码框",
      "Password",
      2,
      '<n-password label="密码" placeholder="输入示例密码"></n-password>',
      "点击眼睛切换可见性。演示请使用虚构内容，页面不会保存输入。",
      "密码框 显示 隐藏",
    ],
    [
      "年轮验证码",
      "PinInput",
      2,
      '<n-pin length="6" label="六位验证码"></n-pin>',
      "在年轮上输入或粘贴数字，支持移动端自动填充。length 支持 3 到 8 位。",
      "OTP 数字 验证码",
    ],
    [
      "枝间穿梭框",
      "Transfer",
      2,
      '<n-transfer options="山茶,白桦,栎树,银杏" value="银杏"></n-transfer>',
      "在任意一栏勾选标本，点击中间的箭头移动。右侧代表选中的条目。",
      "穿梭 移动列表",
    ],
    [
      "标本文件选择",
      "FileUpload",
      2,
      '<n-upload label="选择观察记录" accept=".csv,.txt,.json"></n-upload>',
      "本地选择一个文件，可移除或更换。用 name 接入 FormData，传输由业务方自行处理。",
      "上传附件 文件",
    ],
    [
      "林间分段选择",
      "Segmented",
      2,
      '<n-segmented label="阶段" options="萌芽,开花,结果" value="开花"></n-segmented>',
      "点击或用方向键选择一个阶段。当前选择随表单提交。",
      "单选 分段切换",
    ],
    [
      "生长时间线",
      "Timeline",
      4,
      '<n-timeline options="三月,四月,九月" notes="幼芽破土|花序舒展|果实成熟"></n-timeline>',
      "沿主茎排列事件。options 用逗号分隔时间，notes 用竖线分隔说明。",
      "记录 时间轴",
    ],
    [
      "花信提醒",
      "Alert",
      5,
      '<n-alert message="花期将至，记得复访"></n-alert>',
      "在页面中持续显示一条提醒，关闭时发出 dismiss 事件。",
      "警告 提醒 横幅",
    ],
    [
      "年轮复选框",
      "Checkbox",
      2,
      `<n-checkbox checked>微风</n-checkbox>
<n-checkbox>细雨</n-checkbox>
<n-checkbox checked>暖阳</n-checkbox>`,
      "勾选时沿纹理刻下对号，木片边缘抽出一片嫩叶。每枚木片都能独立选择。",
      "勾选 树桩 多选",
    ],
    [
      "花朵单选框",
      "Radio",
      2,
      `<n-radio options="清晨,午后,黄昏" value="午后"></n-radio>`,
      "选中的花朵转动并舒展花瓣。options 中用英文逗号分隔选项，同一组只有一朵彩色的花。",
      "雏菊 选择",
    ],
    [
      "橡果评分",
      "Rate",
      2,
      `<n-rate value="4"></n-rate>`,
      "划过标本可以预览分数，点选后依次跃起。用 max 设置最高分，用 value 设置已选分数。",
      "rating 打分 星级",
    ],
    [
      "树枝滚动条",
      "ScrollView",
      1,
      `<n-scroll label="林间日记">
  <p>清晨，第一滴露水从叶尖滚落。沿着小径向前走，鸟鸣从树梢一声声传来。</p>
  <p>阳光穿过枝叶，在石阶上落下细碎的光斑。风掀开一片叶子，背面藏着一只瓢虫。</p>
  <p>傍晚的天空逐渐染成蜜色，远处传来流水的声音。合上今天的自然笔记，明天再来。</p>
</n-scroll>`,
      "滚动文字，或沿枝条拖动果实。阅读位置与果实高度同步，也能聚焦文字后用方向键翻阅。",
      "滚动视图 滚动容器 scrollbar",
    ],

    [
      "蘑菇计数器",
      "Stepper",
      1,
      `<n-number value="3" min="0" max="6"></n-number>`,
      "按一次加号就多出一个小伙伴，到达数量边界时对应按钮停止响应。",
      "增减 数字 inputnumber",
    ],
    [
      "浆果标签",
      "Tag",
      4,
      `<n-tags options="湿润,向阳,耐寒"></n-tags>`,
      "点击一颗浆果移除属性，点加号按原选项顺序补回。",
      "标签 chips",
    ],
    [
      "卵石分页",
      "Pagination",
      3,
      `<n-pages total="8" value="2"></n-pages>`,
      "深色卵石标记当前页。翻页时保留邻近页码，用方向按钮逐页前进或后退。",
      "页码 page",
    ],
    [
      "四季页签",
      "Tabs",
      3,
      `<n-tabs options="春,夏,秋,冬" notes="枝头的第一朵花|阳光穿过层层绿叶|果实压弯了树枝|霜花落在窗边"></n-tabs>`,
      "每个季节对应一页短笺。点击或按左右方向键切换，竖线分隔各页内容。",
      "标签 切换 分段 segmented",
    ],
    [
      "生长步骤条",
      "Steps",
      3,
      `<n-steps options="发芽,展叶,开花,结果" value="展叶"></n-steps>`,
      "沿生长轨迹点选步骤，已走过的阶段保持彩色，未到的阶段淡出。",
      "流程 步进",
    ],
    [
      "小径导航",
      "Breadcrumb",
      3,
      `<n-crumb options="图鉴,植物,叶片" value="叶片" notes="浏览全部自然记录|查看植物分类|查看叶片细节"></n-crumb>`,
      "点选路径中的一段，绿叶移动到当前层级。通过 change 事件接入页面路由。",
      "面包屑 路径",
    ],
    [
      "枝叶菜单",
      "Menu",
      3,
      `<n-menu label="选择小径" options="沿溪而行,穿过树林,登上山顶"></n-menu>`,
      "点击展开路径，选中一项更新按钮文字。按 Escape 或点空白处收起。",
      "下拉 菜单",
    ],
    [
      "蕨叶折叠面板",
      "Collapse",
      4,
      `<n-collapse label="蕨叶如何展开？">
  新生的蕨叶卷成小小的螺旋，随着生长逐渐舒展。
</n-collapse>`,
      "轻触标题，内容会像蕨叶一样向下舒展开。使用原生 details 保留键盘交互。",
      "展开 手风琴 accordion",
    ],
    [
      "蝶翼轮播",
      "Carousel",
      4,
      `<n-carousel options="蓝蝶,橙蝶,金龟子,蜜蜂,蜻蜓" images="blue,orange,beetle,bee,dragonfly"></n-carousel>`,
      "左右滑动标本或点击两侧箭头循环翻阅。images 中的绘制名称按顺序对应 options 中的文字。",
      "翻页 走马灯 swiper",
    ],
    [
      "红果徽标",
      "Badge",
      4,
      `<n-badge count="3"></n-badge>`,
      "用一枚红果提示未读数量，点击切换已读与未读状态。",
      "角标 消息",
    ],
    [
      "分枝树形控件",
      "Tree",
      4,
      `<n-tree label="自然笔记" options="花朵,叶片,果实"></n-tree>`,
      "展开主枝查看子项，选择其中一项切换记录类别。",
      "目录 列表 层级",
    ],
    [
      "萤火虫加载",
      "Loading",
      5,
      `<n-loading duration="3200" label="已点亮"></n-loading>`,
      "萤火虫交替发光表示等待，完成后长出新芽。duration 以毫秒计，省略时持续等待。",
      "等待 loading spinner",
    ],
    [
      "花信轻提示",
      "Toast",
      5,
      `<n-toast label="收集花粉" message="已收集一份花粉"></n-toast>`,
      "花粉散开的同时，在底部短暂显示操作结果。也可以直接调用 Senyu.notify 显示自定义消息。",
      "消息 提醒 提示",
    ],
    [
      "新芽对话框",
      "Dialog",
      5,
      `<n-dialog label="种下种子" confirm="播种">
  给种子留一寸松软的土壤，等待它长出第一片叶子。
</n-dialog>`,
      "打开时焦点移到对话框中，可按 Escape 退出。主按钮发出 confirm 事件。",
      "弹窗 模态框 modal",
    ],
    [
      "叶影抽屉",
      "Drawer",
      5,
      `<n-drawer label="观察手册" confirm="收起手册">
  清晨观察叶面上的露珠，午后记录花朵朝向，傍晚留意枝头的访客。
</n-drawer>`,
      "侧边抽屉承载补充内容，像翻开一本田野手册。关闭后焦点回到原来的按钮。",
      "侧边栏 面板",
    ],
    [
      "林间气泡",
      "Tooltip",
      5,
      `<n-tooltip label="观察标本">一枚来自山野的自然标本</n-tooltip>`,
      "悬停、点击或用键盘聚焦标本，查看简短注释。按 Escape 收起。",
      "文字提示 气泡 popover",
    ],
    [
      "晨雾骨架屏",
      "Skeleton",
      5,
      `<n-skeleton duration="3200" label="笔记已载入"></n-skeleton>`,
      "柔光扫过错落的占位行，减少内容加载前的布局跳动。可随时重播。",
      "占位 加载",
    ],
  ];
  const sprig = `<svg width="52" height="22" viewBox="0 0 52 22" fill="currentColor" aria-hidden="true"><path d="M1 5Q22 14 51 11" stroke="currentColor" fill="none"/><path d="M14 9C8 9 4 6 1 3Q10 3 14 9M24 10Q16 11 12 1Q22 4 24 10M34 11Q26 11 24 3Q32 5 34 11M42 11Q36 12 34 6Q40 7 42 11M20 10Q14 17 6 15Q10 10 20 10M31 11Q25 20 16 20Q22 12 31 11M41 11Q36 17 29 18Q34 12 41 11"/></svg>`;
  all(".spray").forEach((node) => (node.innerHTML = sprig));
  all("[data-icon]").forEach(
    (node) => (node.innerHTML = icon(node.dataset.icon)),
  );
  for (let i = 0; i < 17; i++) {
    const particle = document.createElement("i");
    particle.style.cssText = `left:${(i * 59) % 99}%;top:${((i * 23) % 85) + 12}%;animation-duration:${6 + (i % 5)}s;animation-delay:-${i * 1.8}s`;
    $(".motes").append(particle);
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function setMotion(on) {
    root.dataset.motion = on ? "on" : "off";
    $("#motion").setAttribute("aria-checked", on);
    if (!on) document.getAnimations().forEach((anim) => anim.cancel());
    $("#motion").disabled = reduced.matches;
    $("#motion").title = reduced.matches
      ? tr("已跟随系统减少动态效果")
      : tr("交互动效");
  }
  function setTheme(night) {
    root.dataset.theme = night ? "night" : "day";
    landscape(Senyu.currentHabitat());
    $("#theme").innerHTML = icon(night ? "sun" : "moon");
    $("#theme").title = night ? tr("切换日间模式") : tr("切换夜间模式");
    $("#theme").setAttribute("aria-label", $("#theme").title);
    $('meta[name="theme-color"]').content = night ? "#16251f" : "#faf8ef";
  }
  setMotion(!reduced.matches && read("motion", true));
  setTheme(read("night", false));
  reduced.onchange = () => setMotion(!reduced.matches && read("motion", true));
  $("#motion").onclick = () => {
    setMotion(root.dataset.motion === "off");
    save("motion", root.dataset.motion === "on");
  };
  $("#theme").onclick = () => {
    const night = root.dataset.theme !== "night";
    setTheme(night);
    save("night", night);
    if (page === "design") renderDesign();
  };
  let group = 0,
    page = "gallery";
  const finder = $(".finder input");
  const filterBar = $(".filters");
  const dialog = $("#details");
  const cardData = new Map();
  const cards = [];
  function syncSaved() {
    $("#saved-count").textContent = saved.size || "";
    cards.forEach((card) => {
      const [baseName, id] = cardData.get(card);
      const name = materialName(baseName, id);
      card
        .querySelector(".inspect")
        .setAttribute("aria-label", name + " · " + tr("预览与用法"));
      card.querySelector(".inspect").title = tr("预览与用法");
      const btn = card.querySelector(".favorite");
      btn.setAttribute("aria-pressed", saved.has(id));
      btn.title = (saved.has(id) ? tr("取消收藏") : tr("收藏")) + " " + name;
      btn.setAttribute("aria-label", btn.title);
    });
  }
  entries.forEach((entry) => {
    const [baseName, id, , example] = entry;
    const name = materialName(baseName, id);
    const card = document.createElement("article");
    card.className = "card";
    cardData.set(card, entry);
    cards.push(card);
    card.innerHTML = `<header><h2>${name}<small>${id}</small></h2>
      <button class="favorite">${icon("heart")}</button>
      <button class="inspect">${icon("expand")}</button>
    </header><div class="demo" data-kind="${id}">${localMarkup(example)}</div>`;
    card.querySelector(".favorite").onclick = (e) => {
      if (saved.has(id)) saved.delete(id);
      else {
        saved.add(id);
        burst(e.currentTarget, "maple", 3);
      }
      save("saved", [...saved]);
      syncSaved();
      if (page === "favorites") filter();
    };
    card.querySelector(".inspect").onclick = () => inspect(entry);
    $(".cards").append(card);
  });
  syncSaved();
  groups.forEach(([name, symbol], i) => {
    const btn = document.createElement("button");
    btn.innerHTML = icon(symbol) + tr(name);
    btn.onclick = () => {
      group = i;
      if (page === "gallery")
        history.replaceState(null, "", i === 2 ? "#forms" : "#gallery");
      filter(true);
      if (filterBar.scrollWidth > filterBar.clientWidth)
        filterBar.scrollTo({
          left: btn.offsetLeft - 22,
          behavior: motion() ? "smooth" : "instant",
        });
    };
    filterBar.append(btn);
  });
  function filter(enter = false) {
    const text = finder.value.toLowerCase().trim();
    $(".clear").hidden = !finder.value;
    $(".finder kbd").hidden = !!finder.value;
    all(".filters button").forEach((btn, i) =>
      btn.setAttribute("aria-pressed", i === group),
    );
    let count = 0;
    cards.forEach((card) => {
      const [title, id, category, , , keywords] = cardData.get(card);
      card.hidden = !!(
        (page === "favorites" && !saved.has(id)) ||
        (group && group !== category) ||
        !(title + materialName(title, id) + id + keywords)
          .toLowerCase()
          .includes(text)
      );
      if (!card.hidden) {
        if (enter && count < 9)
          animate(
            card,
            [
              { opacity: 0.2, transform: "translateY(8px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 285,
              delay: 25 * count,
              fill: "backwards",
              easing: "ease-out",
            },
          );
        count++;
      }
    });
    $("#search-status").textContent = zh()
      ? `共 ${count} 个组件`
      : tr("组件图鉴") + " · " + count;
    $("#empty").hidden = !!count;
    const none = page === "favorites" && !saved.size;
    $("#empty h2").textContent = none
      ? tr("还没有收藏")
      : tr("没有找到相关组件");
    $("#empty p").textContent = none
      ? tr("点击组件右上角的爱心，就能在这里找到它。")
      : tr("试试其他关键词，或切换组件分类。");
    $("#empty button").textContent = none ? tr("浏览图鉴") : tr("清除筛选");
    $("#empty button").onclick = () => {
      if (none) location.hash = "gallery";
      else {
        finder.value = "";
        group = 0;
        filter(true);
      }
    };
  }
  finder.oninput = () => filter();
  $(".clear").onclick = () => {
    finder.value = "";
    filter();
    finder.focus();
  };
  document.addEventListener("keydown", (e) => {
    if (
      $("dialog[open]") ||
      $("input:focus, textarea:focus, select:focus") ||
      page === "design"
    )
      return;
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      finder.focus();
    }
  });
  function inspect([name, id, , example, concept]) {
    example = localMarkup(example);
    if (!zh()) concept = guide(id, language()).split("~")[1];
    $("#detail-title").innerHTML =
      materialName(name, id) + "<small>" + id + "</small>";
    const demo = $("#details .demo");
    demo.dataset.kind = id;
    demo.innerHTML = example;
    $(".concept").textContent = concept;
    const states = $("#progress-states");
    const progress = demo.querySelector("n-progress");
    states.hidden = !progress;
    if (progress) {
      const select = states.querySelector("select");
      select.value = "active";
      select.onchange = () => {
        progress.setAttribute("status", select.value);
        const sample = document.createElement("div");
        sample.setAttribute("value", Math.round(+progress.value));
        if (progress.hasAttribute("insect"))
          sample.setAttribute("insect", "worm");
        sample.setAttribute("status", select.value);
        $("#details pre code").textContent =
          "<n-progress " +
          [...sample.attributes]
            .map((a) => a.name + '="' + a.value + '"')
            .join(" ") +
          "></n-progress>";
        $("#copy").innerHTML = icon("copy") + tr("复制代码");
      };
    }
    $("#details pre code").textContent = example;
    $("#copy").innerHTML = icon("copy") + tr("复制代码");
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  $(".close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    if (!dialog.open) {
      $("#details .demo").replaceChildren();
      for (const sel of [
        "#detail-title",
        ".concept",
        "#details pre code",
        "#copy",
      ])
        $(sel).replaceChildren();
      $("#progress-states select").onchange = null;
    }
  };
  $("#copy").onclick = async () => {
    const selection = window.getSelection(),
      range = document.createRange();
    try {
      await navigator.clipboard.writeText($("#details pre code").textContent);
    } catch {
      range.selectNodeContents($("#details pre code"));
      selection.removeAllRanges();
      selection.addRange(range);
      if (!document.execCommand("copy")) {
        notify(tr("代码已选中，请按复制快捷键"));
        return;
      }
      selection.removeAllRanges();
    }
    $("#copy").innerHTML = icon("check") + tr("已复制");
  };
  const snippet = () => `<link rel="stylesheet" href="./nature.css">
<script src="./nature.js" defer></script>

<n-button>${tr("确认")}</n-button>
<n-switch checked name="light"></n-switch>
<n-slider value="65" unit="%"></n-slider>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    Senyu.setLocale('${language()}');
    Senyu.setScene('${scene}', '${season}');
  });
</script>`;
  function renderDesign() {
    const colors = {
      ink: "正文",
      fern: "强调",
      moss: "点缀",
      paper: "纸色",
      surface: "卡片",
      edge: "边线",
    };
    const styles = getComputedStyle(root);
    const colorChips = Object.entries(colors)
      .map(([key, name]) => {
        const color = styles
          .getPropertyValue("--" + key)
          .trim()
          .toUpperCase();
        return `<button class="chip" data-color="${color}" title="${tr("复制色值")} ${color}"><i style="background:var(--${key})"></i>${tr(name)}<small>${color}</small></button>`;
      })
      .join("");
    $("#spec").innerHTML = `
      <article class="intro">
        <h2>${tr("森语 UI")} <small>Nature UI Kit</small></h2>
        <p>${zh() ? `森语把常见的网页控件做成可以触碰的自然物。叶片按下会回弹，露珠沿着藤蔓滚动，花朵在选中时绽开。共 42 个自定义元素、${entries.length} 个演示，提供 16 种场景和四个季节。` : tr("简介")}</p>
        <div class="intro-links"><a href="./docs/research/index.html">${tr("生态调研")}</a><a class="primary" href="./senyu-ui.zip" download>${icon("down")}${tr("下载组件库")}</a><a href="#gallery">${tr("体验全部组件")} ${icon("right")}</a></div>
      </article>
      <article class="palette"><h2>${tr(environments[scene].title)} · ${seasonNames[seasons.indexOf(season)]}<small>${tr("主题配色")}</small></h2>
        <p>${locationButton.title} · ${tr("点击色块复制色值。")}</p><div class="samples">${colorChips}</div>
      </article>
      <article class="guide-motion"><h2>${tr("交互节奏")} <small>Motion</small></h2>
        <p>${zh() ? `动作从触点开始。短按让叶片下沉，切换让瓢虫移动，选中让花瓣展开。关闭顶部动效后，所有状态会直接切换。` : tr("动效说明")}</p>
        <div class="guide-examples"><div><n-button>${tr("轻触")}</n-button><small>${tr("回弹")} · 470 ms</small></div><div><n-switch checked on="" off=""></n-switch><small>${tr("展翅")} · 530 ms</small></div><div><n-radio options=" "></n-radio><small>${tr("舒展")} · 480 ms</small></div></div>
      </article>
      <article class="start"><h2>${tr("快速接入")} <small>Web Components</small></h2>
        <p>${zh() ? `下载并解压后，将 nature.css 和 nature.js 放在网页同级目录。使用自定义元素插入控件。下方代码会跟随当前场景与季节更新。` : tr("接入说明")}</p>
        <pre tabindex="0"><code>${esc(snippet())}</code></pre>
        <p>${zh() ? `用 <code>value</code> 读取当前值，用 <code>checked</code> 读取开关和复选框状态。监听 <code>input</code> 可跟踪拖动，监听 <code>change</code> 可获取最终选择。` : tr("事件说明")}</p>
      </article>`;
    all(".chip").forEach(
      (b) =>
        (b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(b.dataset.color);
            notify(tr("已复制色值") + " " + b.dataset.color);
          } catch {
            const range = document.createRange();
            range.selectNodeContents(b.querySelector("small"));
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            notify(tr("已选中色值") + " " + b.dataset.color);
          }
        }),
    );
  }
  const views = {
    gallery: [
      "自然控件图鉴",
      "Nature UI Kit",
      "一套随地域与四季变化的自然交互组件库",
    ],
    design: [
      "设计规范",
      "Design Language",
      "从林间取色，以草木的生长节奏回应触碰",
    ],
    favorites: [
      "我的收藏",
      "My Collection",
      "把喜欢的自然控件，收进自己的图鉴",
    ],
  };
  function renderTitle() {
    const [title, en, caption] = views[page];
    $("h1").textContent = tr(title);
    $("#subtitle").textContent = language() === "en" ? "Senyu UI" : en;
    if (!climateCaption) $("#hero-caption").textContent = tr(caption);
    document.title = tr(title) + " · " + tr("森语 UI");
  }
  function route() {
    const hash = location.hash.slice(1);
    page = Object.hasOwn(views, hash) ? hash : "gallery";
    climateCaption = false;
    renderTitle();
    $("#library").hidden = page === "design";
    $("#spec").hidden = page !== "design";
    if (page === "design") renderDesign();
    all("nav a").forEach((x) =>
      x.setAttribute("aria-current", x.hash === "#" + page ? "page" : "false"),
    );
    group = hash === "forms" ? 2 : 0;
    finder.value = "";
    filterBar.scrollLeft = 0;
    filter();
    window.scrollTo(0, 0);
  }
  document.addEventListener("senyu:localizing", () => {
    for (const card of cards)
      translateDemo(card.querySelector(".demo"), cardData.get(card)[3]);
  });
  document.addEventListener("localechange", () => {
    updateLabels();
    seasonNames = seasonKeys.map(tr);
    all("#places button").forEach(
      (b) => (b.innerHTML = labelFor(b.dataset.place) + icon("check")),
    );
    all("#seasons button").forEach((b, i) => {
      b.lastChild.textContent = seasonNames[i];
      b.setAttribute("aria-label", seasonNames[i] + (zh() ? "季" : ""));
    });
    renderClimate(!climateCaption);
    for (const card of cards) {
      const [name, id] = cardData.get(card);
      card.querySelector("h2").firstChild.textContent = materialName(name, id);
    }
    all(".filters button").forEach(
      (b, i) => (b.innerHTML = icon(groups[i][1]) + tr(groups[i][0])),
    );
    setMotion(root.dataset.motion === "on");
    setTheme(root.dataset.theme === "night");
    renderTitle();
    syncSaved();
    filter();
    if (page === "design") renderDesign();
  });
  window.onhashchange = route;
  route();
  $("#up").onclick = () =>
    window.scrollTo({ top: 0, behavior: motion() ? "smooth" : "instant" });
  window.addEventListener(
    "scroll",
    () => ($("#up").hidden = window.scrollY < 560),
    { passive: true },
  );
})();
