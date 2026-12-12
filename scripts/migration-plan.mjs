/** @param {string} name */
export function isMigrationFile(name) {
  return /^\d{4}_[\w-]+\.sql$/.test(name);
}

/** @param {string} name */
export function migrationOrderKey(name) {
  const m = name.match(/^(\d{4})_/);
  return m ? Number(m[1]) : Number.MAX_SAFE_INTEGER;
}
