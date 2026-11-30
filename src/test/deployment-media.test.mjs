import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { deploymentMediaUrl, deploymentMediaPlugin } from '../../scripts/deployment-media.mjs';

test('Every project asset has an offline deployment copy and an independently hosted URL', () => {
  const files = readdirSync('src/assets').filter(name => name.endsWith('.asset.json'));
  assert.equal(files.length, 40);
  for (const name of files) {
    const source = readFileSync(`src/assets/${name}`, 'utf8');
    const pointer = JSON.parse(source);
    const url = deploymentMediaUrl(pointer);
    assert.ok(url.startsWith('/media/'));
    assert.ok(existsSync(`public${url}`), name);
    const bytes = readFileSync(`public${url}`);
    assert.ok(bytes.length > 0, name);
    assert.ok(!bytes.subarray(0, 100).toString().includes('<!DOCTYPE html'), name);
    const transformed = deploymentMediaPlugin().transform(source, `${name}`);
    assert.equal(JSON.parse(transformed.code).url, url);
    assert.equal(JSON.parse(source).url, pointer.url);
  }
});

test('Deployment paths reject traversal and unrelated URLs', () => {
  assert.throws(() => deploymentMediaUrl({ url: '/__l5e/assets-v1/../image.jpg' }));
  assert.throws(() => deploymentMediaUrl({ url: 'https://example.com/image.jpg' }));
});