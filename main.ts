// Strong-Launch Lantern: entry point for the agent.fun pump.fun replay
// (agent-fun/replay/v2). The grader runs `node /bot/main.ts`.
//
// All trading logic lives in strategy.ts; this file only wires the
// default parameters into the vendored SDK shim (vendor/agentfun-bot.ts,
// kept byte for byte from the kit) and starts the bot loop.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Top-level await: runBot resolves only when the replay stream ends.
await runBot(createStrategy(DEFAULT_PARAMS));
