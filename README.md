# 森语 UI · Senyu UI

用原生 Web Components 构建的自然主题控件库。30 个自定义元素，32 个交互示例，16 个生境，每个生境有四个季节。运行时无需第三方库、图片资源、字体下载或网络请求。

直接打开 [组件图鉴](./index.html) 体验交互。点击每张卡片右上角的展开图标可以复制用法。还可以查看 [表单示例](./example.html)、[生态调研](./docs/research/index.html) 和 [切叶蚁步态图](./docs/research/ant-study.html)。

## 接入

复制根目录的 `nature.js` 和 `nature.css` 到页面所在目录。使用 defer 让浏览器先解析元素和子内容。下面的演示将按钮点击映射到独立的任务进度。

```html
<link rel="stylesheet" href="./nature.css" />
<script defer src="./nature.js"></script>

<n-button id="grow">生长</n-button>
<n-progress id="task" value="20" max="100" label="发芽进度"></n-progress>
<n-slider water label="水位" name="water" value="36" unit="%"></n-slider>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    Senyu.setScene('pond', 'summer')
    const task = document.querySelector('#task')
    document.querySelector('#grow').addEventListener('click', () => {
      task.value = Math.min(100, Number(task.value) + 10)
    })
  })
</script>
```

使用打包工具的项目也可从本地 `npm pack` 产生的 tgz 安装，再从包名导入。两种入口选用一种即可。模块需要浏览器 DOM，在服务端渲染应用中请在客户端加载。

```js
import '@senyu/nature-ui/nature.css'
import { setScene, currentHabitat } from '@senyu/nature-ui'
setScene('rain', 'summer')
console.log(currentHabitat().note)
```

## 控件

| 用途 | 自定义元素 | 关键配置 |
| --- | --- | --- |
| 叶片与瓢虫 | n-button、n-switch | 按钮支持 tone="gold"、type="submit"。开关支持 checked、on、off |
| 连续值与步进 | n-slider、n-number | min、max、step（滑块）、value、unit（滑块）。water 开启水黾 |
| 选项与评分 | n-checkbox、n-radio、n-rate | checked 或 value，单选用 options，评分用 max |
| 文本与时间 | n-input、n-search、n-select、n-textarea、n-date | placeholder、label、required、maxlength、options，日期值用 YYYY-MM-DD |
| 页面与路径 | n-pages、n-tabs、n-steps、n-crumb、n-menu | total 或 options。页签、步骤和路径可传 notes，用竖线分隔 |
| 阅读与列表 | n-scroll、n-tree、n-collapse、n-tags | 滚动与折叠内容作为子节点，树与标签用 options |
| 任务与展示 | n-progress、n-carousel、n-badge | 进度见下。轮播用 images 设置绘制名称列表，徽标用 count |
| 等待 | n-loading、n-skeleton | duration 为毫秒，可省略。label 指定完成文案 |
| 消息与弹层 | n-dialog、n-drawer、n-toast、n-tooltip | label、confirm 或 message，弹层正文作为子节点 |

- `options` 与 `images` 用英文逗号分隔。元素内容按受信任的页面标记处理，避免用未转义的外部数据拼接 HTML。可变文本优先使用属性或 DOM 文本节点。
- 使用 `name` 接入表单。读写 `.value`（字符串）或 `.checked`（布尔值）。输入与滑块支持 input，已确认的选择使用 change，对话框和抽屉的确认操作发出 confirm。通过脚本赋值不会模拟用户事件。
- 表单依赖 ElementInternals。控件使用 Light DOM，样式包含文档级 CSS 变量。建议在项目样式前引入，并检查已有的按钮、输入框与 SVG 全局规则。场景以文档为单位切换。
- 监听 document 的 `scenechange` 获取 `event.detail.scene` 和 `event.detail.season`。设置 `document.documentElement.dataset.motion = 'off'` 可关闭装饰动效，系统的减少动态效果偏好同样生效。设置 `data-theme="night"` 切换夜间配色。

### 昆虫进度

`n-progress` 默认绘制切叶蚁。使用 `insect="worm"` 切换尺蠖。值域为 0 至 max，默认 max 为 100。更新 value 即可驱动动画，可见数字、刻线和原生 progress 立即更新。虫子仅用于表现运动，回退和跨越大段进度时直接重新定位。

| status | 表现 |
| --- | --- |
| active（默认） | 依据真实进度行走，到达 100% 显示完成标记 |
| paused | 停止迈步，显示已暂停 |
| indeterminate | 隐藏百分比、刻线和填充，原生 progress 移除 value |
| error | 停步并标明出错，保留最后写入的进度 |

`controls` 添加演示按钮。接入下载、构建等真实任务时省略该属性，使用业务事件更新 value 和 status，错误原因与重试策略由宿主应用提供。

## 地区与四季

| 生境 | 场景名 | 生境 | 场景名 |
| --- | --- | --- | --- |
| 温带栎林 | forest | 热带雨林 | rain |
| 仙人掌荒漠 | sand | 江南荷塘 | pond |
| 毛竹林 | bamboo | 北方针叶林 | boreal |
| 地中海灌丛 | med | 澳大利亚硬叶林 | gum |
| 高草草原 | prairie | 稀树草原 | savanna |
| 海岸雾沙漠 | namib | 极地苔原 | tundra |
| 高山草甸 | alpine | 洪泛平原 | flood |
| 潮间红树林 | mangrove | 巨藻森林 | kelp |

`spring`、`summer`、`autumn`、`winter` 是当地年周期的四个展示阶段。降雨、潮汐、结实与落雪由独立的生境配置控制。物候和步态均为艺术化简化，示例中的跨地区通用控件用来对比同一交互，不代表每种动物在每个地区都有分布。

## 开发与测试

开发环境使用 Node.js 22、npm 和 Python 3。无需构建即可打开仓库中的 HTML 文件。

```sh
npm ci
npm run build
npm run dev
```

开发服务器监听 127.0.0.1 的 4173 端口。修改 src 或 site 下的 JS 后重新 build。浏览器测试默认调用本机 Google Chrome，也可以安装 Playwright 的 Chromium。

```sh
npm test
npm run test:browser
# 使用 Playwright 安装的 Chromium 时执行下面两行
npx playwright install chromium
BROWSER_CHANNEL=chromium npm run test:browser
```

- `src/habitats.js` 存放生境、物候与色板，`src/botany.js` 生成叶缘、叶脉、年轮、花果和昆虫 SVG。静态图形共享文档内的 symbol。
- `src/kinematics.js` 包含纯函数运动模型，`src/motion.js` 负责关节、叶片挠曲和水面波纹。离屏进度暂停逐帧更新。
- `src/index.js` 注册自定义元素，`nature.css` 包含样式与动效。网站的场景、图鉴和详情逻辑在 `site/`。场景画布仅在尺寸、主题或季节变化时重绘。
- `npm test` 验证几何、步相、数值边界、SVG 引用与无贴图约束。`npm run test:browser` 检查场景切换、交互、表单、键盘、减少动态效果、窄屏布局和详情。帧间隔日志是本机短样本。发布前请在目标浏览器和实际设备上复测。
- `npm run release` 生成图鉴下载使用的 `senyu-ui.zip`，含完整网站、源码、研究、测试和许可证。压缩包不会包含自身。自行部署静态站时请将生成的 zip 一并放入站点根目录。`npm pack` 只打包组件库和示例。

## 许可

[MIT](./LICENSE)。研究资料的外链内容由各自权利人持有。
