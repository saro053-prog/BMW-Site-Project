import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import http from 'node:http'
import { spawn } from 'node:child_process'

function autoBackendPlugin() {
  let backendProc = null;
  return {
    name: 'bmw-auto-backend',
    configureServer(server) {
      const checkReq = http.get('http://127.0.0.1:3001/api/health', (res) => {
        if (res.statusCode === 200) {
          console.log('[BMW AUTO-BACKEND] Backend server is already running on port 3001.');
        }
      });
      checkReq.on('error', () => {
        console.log('[BMW AUTO-BACKEND] Port 3001 offline. Auto-starting BMW Backend API Server with Python FastAPI (server/main.py)...');
        try {
          backendProc = spawn('python', ['server/main.py'], {
            stdio: 'inherit',
            shell: true,
          });
        } catch {
          backendProc = spawn('node', ['server/server.js'], {
            stdio: 'inherit',
            shell: true,
          });
        }
      });

      server.httpServer?.on('close', () => {
        if (backendProc) {
          try { backendProc.kill(); } catch {}
        }
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const frontendPort = Number(env.VITE_PORT || 5173);
  const backendTarget = env.VITE_API_URL || 'http://127.0.0.1:3001';

  return {
    plugins: [
      react(),
      tailwindcss(),
      autoBackendPlugin(),
    ],
    server: {
      port: frontendPort,
      watch: {
        ignored: [
          '**/server/**',
          '**/*.sqlite',
          '**/*.sqlite-wal',
          '**/*.sqlite-shm',
          '**/.git/**',
          '**/node_modules/**',
        ],
      },
      proxy: {
        '/api': {
          target: backendTarget,
          changeOrigin: true,
        },
      },
    },
  };
});

