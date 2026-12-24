<img src="public/icon.svg" width="64" height="64" alt="">

# 云顶天宫

一只海东青，脚上系着一盏灯，在最后一点天光里飞向雪山。浏览器里的三维游戏，没有一句文案。

**[点这里直接玩](https://66651658.github.io/snow-palace/)**，不用安装，戴耳机。需要支持 WebGL2 的新版 Chrome、Edge、Firefox 或 Safari；第一次打开要下载约 20 MB。

现在能玩的是开场两幕，约一分半钟：日落与雪崩、冰里的巨婴。后面的几幕会一幕一幕加上。

| | |
| --- | --- |
| 鼠标，或 W A S D / 方向键 | 飞向哪里 |
| 空格，或按住鼠标 | 振翅 |
| 触屏 | 按住拖动；另一根手指点一下振翅 |
| Esc | 暂停、声音、全屏 |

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
| `src/game` | 两幕的流程、飞行、镜头、声音 |
| `src/gfx` | 地形、云海与雪崩、冰、海东青、蜃楼、后期 |
| `src/audio` | 全部声音与音乐都由代码合成 |
| `src/ui` | 标题与图标提示 |
| `art` | 预先做好素材的工具：山（C）、海东青与宫殿（Blender 5.3）、贴图打包 |
| `public/a` | 做好的素材 |

`art/` 里的工具只有在重做素材时才用得到；做完以后跑一次 `node art/sizes.mjs`。

## 素材来源

- 雪、岩石、冰面的扫描材质，三块扫描岩石，天空：[Poly Haven](https://polyhaven.com) 与 [ambientCG](https://ambientcg.com)，CC0。
- 山的底子取自梅里雪山一带的公开高程数据：[Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Mapzen / AWS），其中的 SRTM 数据由美国地质调查局提供。在它上面又重新雕过。
- 标题的四个字出自[马善政毛笔楷书](https://github.com/googlefonts/mashanzheng)，SIL OFL 1.1，许可证见 [`art/OFL-mashan.txt`](art/OFL-mashan.txt)。

灵感来自南派三叔《盗墓笔记》里的雪山与天宫。这是一个非商业的同人练习，与原作者及版权方无关。

---

Created in [T3 Code](https://t3.codes).
