const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const section = process.argv[2] || 'engineering';
const screenshotsDir = path.resolve(__dirname, 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}
const outputFile = process.argv[3] || path.join(screenshotsDir, `bmw_${section}.png`);

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless',
  '--remote-debugging-port=9222',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--use-gl=angle',
  '--window-size=1440,900',
  'http://localhost:5173/'
]);

setTimeout(async () => {
  try {
    const res = await fetch('http://localhost:9222/json');
    const tabs = await res.json();
    const target = tabs.find(t => t.url.includes('5173')) || tabs[0];
    if (target && target.webSocketDebuggerUrl) {
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      ws.onopen = () => {
        ws.send(JSON.stringify({ id: 1, method: 'Page.enable' }));
        ws.send(JSON.stringify({ id: 2, method: 'Runtime.enable' }));

        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 3,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                if (window.__lenis) {
                  window.__lenis.scrollTo('#${section}', { immediate: true });
                } else {
                  const el = document.getElementById("${section}");
                  if (el) window.scrollTo({ top: el.offsetTop, behavior: 'instant' });
                }
              `
            }
          }));

          setTimeout(() => {
            ws.send(JSON.stringify({ id: 4, method: 'Page.captureScreenshot', params: { format: 'png' } }));
          }, 3000);
        }, 1500);
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id === 3) {
          console.log('Evaluate result:', JSON.stringify(msg.result));
        }
        if (msg.id === 4 && msg.result?.data) {
          const buffer = Buffer.from(msg.result.data, 'base64');
          fs.writeFileSync(outputFile, buffer);
          console.log(`Saved screenshot for ${section}: ${buffer.length} bytes`);
          chrome.kill();
          process.exit(0);
        }
      };
    }
  } catch (err) {
    console.error('Error:', err);
    chrome.kill();
    process.exit(1);
  }
}, 2000);
