import assert from 'node:assert';import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=fs.readFileSync(new URL('../reviewfix-late.css',import.meta.url),'utf8');
assert.match(html,/quorum is 4/);assert.match(html,/APY sample/);assert.match(html,/local decision fingerprint, not an on chain transaction hash/);
assert.match(html,/Live prices/);assert.match(css,/safe-area-inset-bottom/);console.log('quorumvault reviewfix2 ok');
