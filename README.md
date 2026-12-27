# 南站 · 浮台邮差

平台跳跃开发题 #06433。快递员要穿越山谷和移动浮台，把信送到邮局。普通线只需取信投递，快线还要收集两枚高台邮戳。

[原始需求](brief/README.md) · [起始工程](starter/) · [可玩成品](reference/) · [测试页](tests/) · [试玩步骤](agent/play.md) · [评分表](rubric.csv) · [正式通关录像](evidence/run.mp4) · [设计调整与复验](evidence/notes.md) · [来源授权](SOURCES.md)

![实机画面](evidence/intro.png)

## 从干净目录启动

完整解压，在包含 engine、starter、reference 的目录打开终端。仅需 Python 3 与桌面 Chrome。原版 Cocos2d-JS 3.12 运行模块在本地，无需编译、账号、网络或安装 Creator。

```sh
python -m http.server 8173 --bind 127.0.0.1
```

- 浏览器打开 `http://127.0.0.1:8173/reference/`。用方向键移动，空格起跳。先练习或选择普通线和邮戳快线。移动后开始计时，P 暂停，R 重开。默认关闭音效，可点击“声音”开启。旗点保留已取物品，三颗心用尽本局结束。
- `/starter/` 是可运行起始场景。题目分发给开发者时，只给 brief、starter、engine、licenses 及来源授权，保留相对目录。reference、tests、agent、rubric.csv 和 evidence 留给评测方。
- `/tests/` 选 reference，点“运行全部”，可导出 JSON。负控只故意改错 向下穿过平台的落地目标。选择 starter 可检查缺失机制是否被判分器检出。每次重跑重新加载同源场景。
- 建议 1280 × 860，DPR 1，缩放 100%。双击网页可能无法加载 project.json，请用上述服务。如果端口被占用，手动试玩可以调整端口。命令行复验前按 Ctrl+C 停止服务并释放 8173。

## 工程与判分依据

cc.Scene 管理运行周期，cc.DrawNode 作为场景节点绘制画面。使用 60 Hz 固定逻辑步，横向输入和起跳边沿进入同一更新入口。以旧脚底、新脚底和移动平台当前范围判定着陆。两条路线独立保存本页最短帧数。

检查页在活动场景的测试模式下使用受控时间和预设输入。测试专用样例和判定逻辑在 tests/cases.js，使用正常游戏的状态机。正常入口不暴露受控步进接口。完整实测见 [逐项结果](evidence/reference.json)、[负控](evidence/negative.json)、[起始版](evidence/starter.json)、[组合边界](evidence/boundary.json) 及 [常速实机轨迹](evidence/live.json)。正式录像由浏览器自动键盘事件驱动，非人工玩家调查。

## 自动复跑与原始记录

浏览器试玩和检查页不依赖 Node。下列命令需要 Python 3、桌面 Chrome、Node.js 和 Playwright。缺少测试模块时，可事先执行 `npm install --no-save --no-package-lock playwright@1.62.1`。在干净副本的仓库根目录运行。脚本自行启动服务，拦截外部页面请求，在常速页面复核真实按键，临时证据默认写入系统临时目录，可用环境变量 PROOF_DIR 指定另一个空目录。录像和首版截图是开发记录，不随复跑覆盖。

```sh
node tests/verify.cjs
```

```text
win32 10.0.19045 x64 | Node v24.24.0 | Playwright 1.62.1 | Chrome 159.0.8154.113 | Python 3.12.16
reference 25 checks | failed 0 | first none
negative 25 checks | failed 1 | first R2.down
starter 25 checks | failed 18 | first R4.first
Cocos2d-JS v3.12
Live keyboard: jump, collect, pause, resume | mail 1
External requests 0 | browser errors 0 | PASS
```

reference 为参考成品。negative 与 starter 是判分器自检，分别应检出指定错误和未实现项。参考版全部通过、对照组按要求失败、常速按键检查通过且无页面错误，脚本才报告 PASS。试玩另按 10 行评分，每行全满足记 1 分，全部满足才合格。
