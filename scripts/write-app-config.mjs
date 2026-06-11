import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const fallbackApiBaseUrl = 'http://127.0.0.1:8000/api';
const apiBaseUrl = (process.env.API_BASE_URL || fallbackApiBaseUrl).replace(/\/+$/, '');
const outputPath = resolve('public', 'app-config.js');

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(
  outputPath,
  `window.__APP_CONFIG__ = ${JSON.stringify({ API_BASE_URL: apiBaseUrl }, null, 2)};\n`,
);
