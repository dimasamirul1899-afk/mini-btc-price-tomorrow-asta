import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'BTC/USD $41,720 at the Binance BTC/USDT close, 00:00 UTC 7 Dec 2026: quantum-security fears keep sellers in control after the weekly collapse, driving another test of nearby support.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
