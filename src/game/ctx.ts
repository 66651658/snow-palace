import type { Scene } from 'three';
import type { Events } from '../core/events';
import type { Input } from '../core/input';
import type { Audio } from '../audio/audio';
import type { Flakes, Lamps, Puffs } from '../render/fx';
import type { Pipeline } from '../render/pipeline';
import type { World } from '../world/world';
import type { Palace } from '../build/palace';
import type { Ui } from '../ui/ui';
import type { Env } from './env';
import type { Player } from './player';
import type { Save } from './save';
import type { Journal } from './journal';
import type { Whistle } from './whistle';
import type { Realm } from './realm';
import type { Story } from './story';
import type { Forms } from './forms';
import type { Guide } from './guide';

/** Everything that a part of the game may need of the others. */
export interface Ctx {
  time: number;
  scene: Scene; over: Scene; pipe: Pipeline;
  world: World; events: Events; input: Input; env: Env; me: Player; lamps: Lamps; puffs: Puffs; flakes: Flakes; audio: Audio; ui: Ui; save: Save; journal: Journal; whistle: Whistle; realm: Realm; story: Story; forms: Forms; guide: Guide;
  up: Palace; down: Palace;
  /** The clock can be asked to run something later. */
  after(s: number, f: () => void): void;
}
