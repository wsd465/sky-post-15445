# 起始工程

在工程根目录运行 `python -m http.server 8173 --bind 127.0.0.1`，在 Chrome 访问 /starter/。用方向键在起点移动，空格起跳，R 重置。角色局限在起点，是供开发的最小场景。

- level.js 和 art.js 可编辑平台与图形。pen.js 封装 Cocos DrawNode 的向下坐标。
- game.js 提供场景、输入、状态栏、合成音效与 60 Hz 更新。rules.js 是要完善的玩法部分。
- courier() 返回 command(name)、tick(direction,jumpEdge)、view() 和 crosses(oldY,newY,top)。方向为 −1、0、1。jumpEdge 是本步是否有新的按下。命令为 lesson、calm、rush、restart、pause。view 返回独立快照，floor=-1 表示空中，best 是两条线的最佳帧数。预留的 crosses 用于单向判定。
- 把完成版放在同级 reference 目录，保留 project.json 到 ../engine 的相对路径。
