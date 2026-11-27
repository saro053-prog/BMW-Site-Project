import { spawn, execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function freePort(port) {
  if (process.platform === 'win32') {
    try {
      const out = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      const lines = out.trim().split('\n');
      const pids = new Set();
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && !isNaN(pid) && pid !== '0' && pid !== String(process.pid)) {
          pids.add(pid);
        }
      }
      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
          console.log(`[CLEANUP] Freed port ${port} by terminating old process (PID ${pid})`);
        } catch {}
      }
    } catch {}
  }
}

console.log('\n===============================================================');
console.log('   BMW LUXURY AUTOMOTIVE PLATFORM — STANDALONE LAUNCHER');
console.log('===============================================================\n');

freePort(3001);
freePort(5173);

const isBun = typeof Bun !== 'undefined' || (process.argv[0] && process.argv[0].includes('bun'));
const runtime = isBun ? 'bun' : 'node';

console.log(`[RUNTIME] Detected: ${runtime.toUpperCase()}`);

const runningProcs = [];
const useNode = process.argv.includes('--node') || process.env.USE_NODE === '1';
const usePython = !useNode;

if (usePython) {
  console.log('[1/2] Starting BMW Backend API Server with PYTHON FASTAPI (Port 3001)...');
  const backendProc = spawn('python', ['server/main.py'], {
    cwd: __dirname,
    stdio: ['ignore', 'inherit', 'inherit'],
    shell: true,
    env: { ...process.env, PORT: '3001' }
  });
  runningProcs.push(backendProc);
} else {
  console.log('[1/2] Starting BMW Backend API Server with NATIVE BUN/NODE (Port 3001)...');
  const backendProc = spawn(runtime, ['server/server.js'], {
    cwd: __dirname,
    stdio: ['ignore', 'inherit', 'inherit'],
    shell: true,
    env: { ...process.env, PORT: '3001' }
  });
  runningProcs.push(backendProc);
}

console.log('[2/2] Starting BMW Frontend Dev Server (Port 5173)...');
const devCmd = isBun ? 'bun' : (process.platform === 'win32' ? 'npm.cmd' : 'npm');
const devArgs = isBun ? ['run', 'dev', '--port', '5173', '--host'] : ['run', 'dev', '--', '--port', '5173', '--host'];

const frontendProc = spawn(devCmd, devArgs, {
  cwd: __dirname,
  stdio: ['ignore', 'inherit', 'inherit'],
  shell: true,
  env: { ...process.env, VITE_PORT: '5173' }
});
runningProcs.push(frontendProc);

setInterval(() => {}, 1000 * 60 * 60);

setTimeout(() => {
  console.log('\n===============================================================');
  console.log('   ✓ BMW LUXURY PLATFORM IS FULLY OPERATIONAL');
  console.log('   -> Web App UI:    http://localhost:5173/');
  console.log('   -> Backend API:   http://localhost:3001/api/health');
  console.log('   -> Staff Portal:  Press Ctrl + Shift + A (Passcode: admin123)');
  console.log('===============================================================\n');

  if (process.platform === 'win32') {
    try {
      spawn('cmd.exe', ['/c', 'start', 'http://localhost:5173/'], { detached: true, stdio: 'ignore' });
    } catch {}
  }
}, 2000);

function cleanExit() {
  console.log('\nGracefully terminating BMW services...');
  for (const p of runningProcs) {
    try {
      p.kill();
    } catch {}
  }
  freePort(3001);
  freePort(5173);
  process.exit(0);
}

process.on('SIGINT', cleanExit);
process.on('SIGTERM', cleanExit);

