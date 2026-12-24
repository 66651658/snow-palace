// Works out the sounds away from the picture, so that nothing stutters
import { SOUNDS } from './synth';
self.onmessage = (e: MessageEvent<string[]>) => { for (const n of e.data) { const d = SOUNDS[n]().d; (self as unknown as Worker).postMessage({ n, d }, [d.buffer]); } };
