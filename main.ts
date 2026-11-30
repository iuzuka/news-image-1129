// A working news-image-daily entry (Node 22, standard library only): copies composer.html to the output dir.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./composer.html', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'composer.html'));
