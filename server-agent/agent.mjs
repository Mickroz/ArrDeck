// Couplarr agent: reports this server's CPU, memory, network and disks to the app.
// One file, no dependencies. Read-only: there is nothing to control.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';

const PROC = process.env.HOST_PROC || '/proc';
const SYS = process.env.HOST_SYS || '/sys';
const EVERY = 4000;
const KEEP = 60; // 4 minutes of history

const read = (p) => fs.readFile(p, 'utf8').catch(() => '');
let prev = null;
let now = { cpu: null, down: null, up: null };
const history = [];

async function sample() {
  const stat = await read(`${PROC}/stat`);
  const cpu = (stat.match(/^cpu\s+(.+)$/m)?.[1] || '').split(/\s+/).map(Number);
  const total = cpu.slice(0, 8).reduce((a, b) => a + b, 0);
  const idle = (cpu[3] || 0) + (cpu[4] || 0);

  // The host's network is listed under process 1; inside the container you only see its own interface.
  const net = (await read(`${PROC}/1/net/dev`)) || (await read(`${PROC}/net/dev`));
  let rx = 0; let tx = 0;
  for (const line of net.split('\n')) {
    const m = line.match(/^\s*((?:en|eth|wl)[^:]*):\s*(.+)$/);
    if (!m) continue;
    const v = m[2].trim().split(/\s+/).map(Number);
    rx += v[0]; tx += v[8];
  }
  const t = Date.now();
  if (prev && total > prev.total) {
    const s = (t - prev.t) / 1000;
    now = {
      cpu: Math.max(0, Math.min(100, 100 * (1 - (idle - prev.idle) / (total - prev.total)))),
      down: Math.max(0, (rx - prev.rx) / s),
      up: Math.max(0, (tx - prev.tx) / s),
    };
    history.push(Math.round(now.cpu));
    if (history.length > KEEP) history.shift();
  }
  prev = { total, idle, rx, tx, t };
}
sample();
setInterval(sample, EVERY).unref();

async function temperature() {
  const zones = await fs.readdir(`${SYS}/class/thermal`).catch(() => []);
  let best = null;
  for (const z of zones.filter((x) => x.startsWith('thermal_zone'))) {
    const type = (await read(`${SYS}/class/thermal/${z}/type`)).trim();
    const temp = Number(await read(`${SYS}/class/thermal/${z}/temp`)) / 1000;
    if (/x86_pkg|cpu|soc|k10/i.test(type) && temp > 0) best = Math.max(best ?? 0, temp);
  }
  if (best !== null) return best;
  for (const h of await fs.readdir(`${SYS}/class/hwmon`).catch(() => [])) {
    if (/coretemp|k10temp|zenpower/.test(await read(`${SYS}/class/hwmon/${h}/name`))) {
      const temp = Number(await read(`${SYS}/class/hwmon/${h}/temp1_input`)) / 1000;
      if (temp > 0) return temp;
    }
  }
  return null;
}

// DISKS="System:/disks/system,Media:/disks/media"
const disks = (process.env.DISKS || '').split(',').map((x) => x.trim()).filter(Boolean).map((x) => {
  const i = x.indexOf(':');
  return i > 0 ? { name: x.slice(0, i), path: x.slice(i + 1) } : { name: x, path: x };
});

async function serverStats() {
  const mem = await read(`${PROC}/meminfo`);
  const kb = (k) => Number(mem.match(new RegExp(`^${k}:\\s+(\\d+)`, 'm'))?.[1] || 0) * 1024;
  const stat = await read(`${PROC}/stat`);
  const load = (await read(`${PROC}/loadavg`)).split(' ').slice(0, 3).map(Number);
  return {
    name: os.hostname(),
    ...now,
    history: [...history],
    cores: (stat.match(/^cpu\d+/gm) || []).length,
    memTotal: kb('MemTotal'),
    memUsed: kb('MemTotal') - kb('MemAvailable'),
    load,
    uptime: Number((await read(`${PROC}/uptime`)).split(' ')[0]) || 0,
    temp: await temperature(),
    disks: (await Promise.all(disks.map(async (d) => {
      try {
        const s = await fs.statfs(d.path);
        return { name: d.name, total: s.blocks * s.bsize, free: s.bavail * s.bsize };
      } catch { return { name: d.name, error: true }; }
    }))),
  };
}

const TOKEN = process.env.TOKEN || '';
if (TOKEN.length < 16) {
  console.error('Set a TOKEN of at least 16 characters (for example from: openssl rand -hex 16).');
  process.exit(1);
}
const hash = (x) => crypto.createHash('sha256').update(String(x || '')).digest();

http.createServer(async (req, res) => {
  const send = (status, body) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  if (req.method !== 'GET' || req.url !== '/stats') return send(404, { error: 'Not found' });
  if (!crypto.timingSafeEqual(hash(req.headers['x-token']), hash(TOKEN))) return send(401, { error: 'Wrong token' });
  try { send(200, await serverStats()); } catch (e) { send(500, { error: e.message }); }
}).listen(Number(process.env.PORT) || 3190, () => console.log('Couplarr agent is listening'));
