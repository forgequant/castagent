export async function jget(path) {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${path}`);
  const data = await res.json();
  if (data.schema_version && data.schema_version !== '1.0') {
    console.warn(`Schema version mismatch: expected 1.0, got ${data.schema_version}`);
  }
  return data;
}

export async function loadTokenomics() {
  return jget('/data/tokenomics.json');
}

export async function loadReportsIndex() {
  return jget('/data/reports/index.json');
}

export async function loadReport(id) {
  return jget(`/data/reports/${id}.json`);
}

export async function loadCurrentMerkle() {
  return jget('/data/merkle/current.json');
}

export async function loadMerkleClaims(weekId) {
  return jget(`/data/merkle/${weekId}/claims.json`);
}

export async function loadMerkleWinners(weekId) {
  return jget(`/data/merkle/${weekId}/winners.json`);
}

export async function loadI18n(lang) {
  return jget(`/i18n/${lang}.json`);
}
