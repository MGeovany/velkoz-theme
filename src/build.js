const fs   = require('fs');
const path = require('path');

const buildUIColors    = require('./ui');
const buildTokenColors = require('./syntax');

const theme = {
  name:        'Velkoz',
  type:        'dark',
  colors:      buildUIColors(),
  tokenColors: buildTokenColors(),
};

const outPath = path.resolve(__dirname, '../velkoz/velkoz-color-theme.json');
fs.writeFileSync(outPath, JSON.stringify(theme, null, 2));
console.log('Theme built →', outPath);
