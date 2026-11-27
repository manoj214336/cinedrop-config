#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert');

const CONFIG_DIR = path.resolve(__dirname, '../config');
const profiles = ['default.json', 'advanced.json', 'lite.json'];

console.log('🔍 Validating CineDrop Remote Configuration Profiles...');

let passed = 0;
for (const profile of profiles) {
  const filePath = path.join(CONFIG_DIR, profile);
  assert(fs.existsSync(filePath), `Config file missing: ${profile}`);
  
  const content = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(content);

  assert.strictEqual(typeof parsed.version, 'number', `${profile}: version must be a number`);
  assert(parsed.version > 0, `${profile}: version must be positive`);
  assert(parsed.app_min_version, `${profile}: app_min_version is required`);
  assert(parsed.plugin_repo.startsWith('https://'), `${profile}: plugin_repo must be HTTPS`);
  assert(parsed.workers && parsed.workers.stream_resolver, `${profile}: workers.stream_resolver required`);
  assert(parsed.workers && parsed.workers.health_check, `${profile}: workers.health_check required`);
  assert(Array.isArray(parsed.curated_plugins), `${profile}: curated_plugins must be array`);
  assert(parsed.curated_plugins.length > 0, `${profile}: curated_plugins must not be empty`);

  for (const plugin of parsed.curated_plugins) {
    assert(plugin.id, `${profile}: plugin missing id`);
    assert(plugin.source_url.startsWith('https://'), `${profile}: ${plugin.id} source_url must be HTTPS`);
    assert(plugin.sha256.startsWith('sha256-'), `${profile}: ${plugin.id} sha256 must start with sha256-`);
    assert.strictEqual(plugin.sha256.length, 71, `${profile}: ${plugin.id} sha256 hash must be 64 hex chars prefixed with sha256-`);
  }

  console.log(`  ✅ ${profile}: Validated successfully (${parsed.curated_plugins.length} whitelisted plugins)`);
  passed++;
}

console.log(`🎉 All ${passed}/${profiles.length} configuration profiles are 100% valid!`);
process.exit(0);
