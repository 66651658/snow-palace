import type { Vector3 } from 'three';
import { ARMY, CHAINS, CROWN, FIRE, GATEHALL, GLACIER, GOLD, HEART, MOUTH, PALACE, STARS, WOOD } from '../world/plan';

/** Everything that can be found out in the mountain: a name and one line on the map, a point of light there and on the gate of bronze. Nothing needs anything else. */
export interface Find { id: string; at: number; icon: string; name: string; note: string }
const f = (id: string, at: number, icon: string, name: string, note: string): Find => ({ id, at, icon, name, note });
export const FINDS: Find[] = [
  f('worm1', STARS, 'worm', '星光虫', '湖心的光碰一下，整片湖就浮了起来。'),
  f('worm2', STARS, 'worm', '虫子的月亮', '灯挂在哪里，它们就绕着哪里转。'),
  f('worm3', CROWN, 'worm', '捞星星的手', '虫群飘过时，猴子会站起来伸手去够。'),
  f('monkey1', CROWN, 'mask', '面具猴', '每一只都戴着青铜面具，谁给它们戴上的？'),
  f('monkey2', CROWN, 'mask', '偷灯的贼', '挂起来的灯，它们一定会来拿。'),
  f('monkey3', CROWN, 'mask', '面具底下', '抓住面具一扯，它会捂着脸逃走。'),
  f('bat1', WOOD, 'bat', '铃蝠', '有些铃铛是活的，灯一近就散开。'),
  f('bat2', WOOD, 'bat', '满林的铃', '叫一声，它们全都飞起来。'),
  f('bat3', WOOD, 'bat', '蝠群里的猎手', '人面鸟会冲进飞起的蝠群。'),
  f('face1', PALACE, 'face', '人面鸟', '檐上的石像，一只接一只转过头来。'),
  f('face2', PALACE, 'face', '嘴里的手', '对着它叫一声，张开的嘴里伸出一只手。'),
  f('face3', PALACE, 'face', '脚上的绳', '抓住绳子，它会带你走它自己的路。'),
  f('snake1', HEART, 'snake', '独眼蛇', '树壁上的刻痕亮了，一只眼睛睁开。'),
  f('snake2', HEART, 'snake', '骑蛇上树', '抓住它的角，从树根一直到树冠。'),
  f('snake3', HEART, 'snake', '鳞片上的客人', '别的活物也肯落在它背上。'),
  f('mouth1', MOUTH, 'sun', '天光', '山里唯一看得见天的地方。'),
  f('mouth2', MOUTH, 'wind', '倒灌的冷风', '雪口的风往下吹，能把鸟直接送到树冠。'),
  f('mouth3', MOUTH, 'lamp', '崖下的一排灯', '有人在这里等过下山的人。'),
  f('ice1', GLACIER, 'ice', '冰里的人', '冰层下面站着一个人，手还举着。'),
  f('ice2', GLACIER, 'ice', '会响的冰帘', '翅膀扫过去，每一根都是不同的音。'),
  f('ice3', GLACIER, 'ice', '灯能化冰', '灯挂在冰墙上，墙后面还有地方。'),
  f('wood1', WOOD, 'bell', '树会应声', '叫一声，整片铃林慢慢答回来。'),
  f('wood2', WOOD, 'bell', '最老的铃树', '抓住铃绳往下拉，山里到处都听得见。'),
  f('crown1', CROWN, 'sun', '树上的太阳', '铜笼里的火碰一下就醒。'),
  f('crown2', CROWN, 'sun', '九日同辉', '九个太阳都亮了，树冠像白天。'),
  f('crown3', CROWN, 'tree', '最高的枝梢', '再往上，就是雪口的光。'),
  f('palace1', PALACE, 'figure', '护城河里的人', '他们站在水里，全都面朝宫殿。'),
  f('palace2', PALACE, 'gate', '天门', '门后面没有路，只有整座宫殿。'),
  f('palace3', PALACE, 'water', '水幕后面', '瀑布背后藏着一盏长明灯。'),
  f('star1', STARS, 'water', '贴着湖面飞', '翼尖划开水，星星跟着碎。'),
  f('star2', STARS, 'star', '洞顶的星图', '在湖上叫一声，二十八宿就连成了线。'),
  f('tree1', HEART, 'wind', '热气井', '树是空的，热气从根一直升到冠。'),
  f('tree2', HEART, 'loot', '猴子的仓库', '它们偷来的东西，全堆在这里。'),
  f('tree3', HEART, 'coffin', '吊棺', '树心里挂着一串棺材，碰一下会转。'),
  f('tree4', HEART, 'snake', '蛇窝', '树底那圈墙壁，摸上去是鳞片。'),
  f('tree5', HEART, 'bell', '整棵树在响', '在树里叫，越高的地方声音越高。'),
  f('tree6', HEART, 'tree', '树冠口', '从树里钻出来，正好在树冠中央。'),
  f('gold1', GOLD, 'loot', '金沙', '贴着飞过去，金子像水一样溅起来。'),
  f('gold2', GOLD, 'loot', '搬不走的东西', '最重的那只鼎，火还没有灭。'),
  f('army1', ARMY, 'figure', '万俑', '它们的头，跟着灯转。'),
  f('chain1', CHAINS, 'chain', '锁着树的链', '有人不想让这棵树再长。'),
  f('fire1', FIRE, 'fire', '熔岩湖', '热气托着翅膀，不扇也能浮着。'),
  f('gate1', GATEHALL, 'gate', '青铜门', '门上有八十个孔，每找到一样东西就亮一个。'),
];
/** How many there will be when the mountain is finished. */
export const ALL_FINDS = 80;
export class Finds {
  /** What has been found, and where that was. */
  got = new Map<string, [number, number, number]>(); /** Heard from afar, not yet found: from where, and which way. */ heard = new Map<string, { from: [number, number, number]; to: [number, number, number]; what: string }>(); onFind: (f: Find, p: Vector3) => void = () => {}; private by = new Map(FINDS.map((q) => [q.id, q]));
  has(id: string) { return this.got.has(id); }
  find(id: string, p: Vector3) { if (this.got.has(id)) return false; const q = this.by.get(id); if (!q) return false; this.got.set(id, [Math.round(p.x), Math.round(p.y), Math.round(p.z)]); this.heard.delete(id); this.onFind(q, p); return true; }
  hear(id: string, from: Vector3, to: Vector3, what: string) { if (this.got.has(id) || this.heard.has(id)) return; this.heard.set(id, { from: [from.x, from.y, from.z], to: [to.x, to.y, to.z], what }); }
  get n() { return this.got.size; }
}
