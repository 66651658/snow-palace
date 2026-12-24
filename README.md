<img src="public/icon.svg" width="64" height="64" alt="">

# 云顶天宫

![云顶天宫](public/a/title.jpg)

山腹里有一座没有人的宫殿。一只脚上系着灯的海东青醒在它的屋角上，有什么极大的东西正从头顶过去。浏览器里的三维游戏，除了标题，没有一个字。

**[点这里直接玩](https://66651658.github.io/snow-palace/)**，不用安装，戴耳机。需要支持 WebGL2 的新版 Chrome、Edge、Firefox 或 Safari；第一次打开要下载约 17 MB，玩的时候再在后台下载约 7 MB。

宫殿四周的山里有十一处地方，用十九条路连成几个大圈，进去以后总有另一条路出来，不必回头。每一处都有一盏大灯，点亮它，那里就会发生点什么。灯点得够多，最深处的门会开。一局十来分钟起，进度自动保存。

不知道往哪里去的时候，跟着那只光做的鸟飞，或者按 M 看地图。

| | |
| --- | --- |
| 鼠标 | 看向哪里，就飞向哪里 |
| W A S D | 前后左右 |
| 空格 / C | 上升 / 下降 |
| Shift | 冲 |
| E | 叫一声：声音扫过的地方会亮起来 |
| M | 地图：拖动旋转，滚轮远近 |
| N | 声音开关 |
| Esc | 暂停 |
| 触屏 | 左手拖动是飞，右手拖动是看，右下角的圈是叫一声，右上角有地图 |

也支持手柄。画质会按机器快慢自动调整。

## 在自己电脑上跑

```bash
npm install
npm run dev        # http://localhost:5188
npm run build      # 类型检查，输出到 dist/
```

开发时网址后面加 `?dev`，会在 `window.G` 露出调试入口，画面由 `G.run(秒)` 一段一段推进。

## 代码

| 目录 | 内容 |
| --- | --- |
| `src/game` | 地下与山外两段的流程、飞行、镜头、声音 |
| `src/world` | 山腹里的一切：洞穴、宫殿、十二处地方里的东西、水与熔岩、灯、寻路、碰撞、巨虫与鸟群 |
| `src/gfx` | 雪山与云海、冰、海东青、天上的宫殿、后期 |
| `src/audio` | 全部声音与音乐都由代码合成 |
| `src/ui` | 标题、图标提示、地图 |
| `art` | 预先做好素材的工具：山腹的平面图（`plan.mjs`）、洞穴与雪山（C）、宫殿、巨虫、器物与海东青（Blender 5.3）、贴图打包 |
| `public/a` | 做好的素材 |

`art/` 里的工具只有在重做素材时才用得到；做完以后跑一次 `node art/sizes.mjs`。巨虫爬行的路线（`track.bin`）是在 `?dev` 里用 `G.tracks()` 算好存下来的，洞穴或宫殿改了形状就要重算。

## 素材来源

- 雪、岩石、木、砖、铁、灰泥的扫描材质与天空：[Poly Haven](https://polyhaven.com) 与 [ambientCG](https://ambientcg.com)，CC0。
- 铜器、造像与石刻的扫描模型：史密森尼学会国立亚洲艺术博物馆，[Smithsonian Open Access](https://www.si.edu/openaccess)，CC0（经由 [hugging-3d 整理的数据集](https://huggingface.co/datasets/hugging-3d/smithsonian-open-access-3d)取得）：带翼跪兽、Cosmic Buddha、响堂山的两块佛会浮雕、博山炉、方彝、觥、觚与壶。用在这里的都减过面、重新上过材质。
- 山的底子取自梅里雪山一带的公开高程数据：[Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Mapzen / AWS），其中的 SRTM 数据由美国地质调查局提供。在它上面又重新雕过。
- 标题的四个字出自[马善政毛笔楷书](https://github.com/googlefonts/mashanzheng)，SIL OFL 1.1，许可证见 [`art/OFL-mashan.txt`](art/OFL-mashan.txt)。

灵感来自南派三叔《盗墓笔记》里的雪山与天宫。这是一个非商业的同人练习，与原作者及版权方无关。

---

Created in [T3 Code](https://t3.codes).
