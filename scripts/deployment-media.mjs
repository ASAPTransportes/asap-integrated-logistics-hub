import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const prefix = '/__l5e/assets-v1/';

export function deploymentMediaUrl(pointer) {
  if (!pointer.url?.startsWith(prefix)) throw new Error('Unsupported asset pointer URL.');
  const suffix = pointer.url.slice(prefix.length);
  if (!/^[\w-]+\/[^/]+$/.test(suffix) || suffix.includes('..')) throw new Error('Invalid asset path.');
  return `/media/${suffix}`;
}

export function deploymentMediaPlugin() {
  return {
    name: 'deployment-media',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.asset.json')) return null;
      const pointer = JSON.parse(source);
      const url = deploymentMediaUrl(pointer);
      const file = resolve('public', url.slice(1));
      if (!existsSync(file)) throw new Error(`Missing deployment media: ${url}`);
      const bytes = readFileSync(file);
      if (!bytes.length || bytes.subarray(0, 100).toString().includes('<!DOCTYPE html')) {
        throw new Error(`Invalid deployment media: ${url}`);
      }
      return { code: JSON.stringify({ ...pointer, url }), map: null };
    },
  };
}