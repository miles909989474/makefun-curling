# Alpine Curling · 高山冰壶

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/miles909989474/makefun-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/miles909989474/makefun-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

双击 [game/index.html](game/index.html) 即可离线游玩。也可运行 `node serve.ts`，按终端显示的地址打开。游戏使用本地脚本和 Canvas 2D 绘制，浏览器按窗口等比缩放。

玩家执红，电脑执金。点击 **Play Match** 开始四局比赛。你可以让冰壶绕开挡路的石头，也可以加大力度，把对方的得分石撞出营垒。

## 操作

| 动作 | 鼠标 | 键盘 |
| --- | --- | --- |
| 瞄准 | 在冰面上移动，点击锁定，再点解锁 | ↑ ↓ 微调角度 |
| 调整力度 | 点击或拖动 Power 刻度条 | ← → 每次调整 1% |
| 选择旋转 | 点击 Curl 下方的逆时针或顺时针箭头 | Q 逆时针，E 顺时针 |
| 投出 | 点击 Deliver | Enter |
| 刷冰 | 滑行时按住冰面或右下按钮 | 按住空格，松开即停 |
| 开始、下一局、重开 | 点击 Play Match、Next End、Play Again | Enter |

虚线预览不刷冰时的线路，圆圈标记预计停点或首次接触位置。刷冰会延长滑行距离、减小弯曲，冰壶前方出现两把扫帚。瞄准时可先试 71% 左右的力度，再根据线路调整。右上角可开关碰撞音效。

## 计分与后手

- 每局每队 8 石，双方交替投掷。顶部圆点表示剩余石数，锤子标记后手队。首局红队后手。
- 冰壶必须整体越过红色 Hog Line。碰到冰道边界的石移除。蓝圈内或压线的石参与计分。
- 每局只有更接近圆心的一队得分。每颗比对方最近有效石更近的己方有效石得 1 分。对方没有有效石时，己方所有有效石计分。双方最近石等距或都无有效石时为 0 分。
- 得分队下局先投，空局保留后手。四局总分高者获胜，同分和局。结算画面圈出得分石。

## 本地回放与打包

[shots.json](shots.json) 记录封面、瞄准、刷冰和局末四个画面。给入口加 `?shot=aim`、`?shot=sweep` 或 `?shot=score` 可加载固定种子的实战回放。鼠标按下或键盘操作可继续游戏。正常入口从标题开始，AI 每场重新产生投掷误差。

```sh
mkdir -p /tmp/curling-out
MAKEFUN_OUTPUT_DIR=/tmp/curling-out node main.ts
```

打包入口将游戏与截图复制到指定目录，并生成 `dossier.json`。
