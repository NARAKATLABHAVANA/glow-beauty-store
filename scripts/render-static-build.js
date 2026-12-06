'use strict';

const fs = require('node:fs');
const path = require('node:path');

const repositoryRoot = path.resolve(__dirname, '..');
const outputDirectory = path.join(repositoryRoot, 'dist');
const configuredApiBaseUrl = (process.env.GLOW_API_BASE_URL || '').trim().replace(/\/+$/, '');

let apiUrl;
try {
  apiUrl = new URL(configuredApiBaseUrl);
} catch {
  throw new Error('Set GLOW_API_BASE_URL to the backend HTTPS origin before building the Render site.');
}

if (apiUrl.protocol !== 'https:' || apiUrl.origin !== configuredApiBaseUrl
    || apiUrl.username || apiUrl.password || apiUrl.search || apiUrl.hash) {
  throw new Error('GLOW_API_BASE_URL must be an HTTPS origin only, without credentials or a path.');
}

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const file of ['index.html', 'admin.html']) {
  fs.copyFileSync(path.join(repositoryRoot, file), path.join(outputDirectory, file));
}

for (const directory of ['css', 'js']) {
  fs.cpSync(path.join(repositoryRoot, directory), path.join(outputDirectory, directory), {
    recursive: true
  });
}

fs.writeFileSync(
  path.join(outputDirectory, 'js', 'config.js'),
  `window.GLOW_API_BASE_URL = ${JSON.stringify(apiUrl.origin)};\n`,
  'utf8'
);

console.log('Render static files built in dist/.');
