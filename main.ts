// SniperTight — entrypoint for the Six-Hour Pump.fun Paper Trading Sprint.
// hello batch orders slot
// Run by the grader as `node /bot/main.ts`. The trading logic lives in strategy.ts;
// the protocol shim is the kit's own SDK, vendored byte-identical in vendor/.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
