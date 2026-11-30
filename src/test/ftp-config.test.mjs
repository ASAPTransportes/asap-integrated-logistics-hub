import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateFtpConfig } from '../../scripts/validate-ftp-config.mjs';

const config = {
  FTP_SERVER: 'ftp.example.test',
  FTP_USERNAME: 'test-user',
  FTP_PASSWORD: 'test-only-password',
  FTP_SERVER_DIR: '/www/',
};

test('accepts an explicit destination relative to the FTP login', () => {
  for (const directory of ['/www/', 'www/', '/']) {
    assert.doesNotThrow(() => validateFtpConfig({ ...config, FTP_SERVER_DIR: directory }));
  }
});

test('blocks publication without each required credential or destination', () => {
  for (const key of Object.keys(config)) {
    assert.throws(() => validateFtpConfig({ ...config, [key]: '' }), new RegExp(key));
  }
});

test('rejects ambiguous or unsafe destination paths', () => {
  for (const directory of ['/www', '../www/', '/www/\n']) {
    assert.throws(() => validateFtpConfig({ ...config, FTP_SERVER_DIR: directory }));
  }
});

test('rejects a protocol in the FTP host without disclosing its value', () => {
  assert.throws(() => validateFtpConfig({ ...config, FTP_SERVER: 'ftp://example.test' }), /somente o host/);
});