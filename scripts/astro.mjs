process.env.ASTRO_TELEMETRY_DISABLED = '1';

const command = process.argv[2] ?? 'dev';
const args = process.argv.slice(3);

process.argv = [process.argv[0], process.argv[1], command, ...args];
await import('../node_modules/astro/bin/astro.mjs');
