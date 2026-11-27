const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const htmlFile = path.resolve(__dirname, 'BMW_Project_Master_Submission_Guide.html');
const pdfFile = path.resolve(__dirname, 'BMW_Project_Master_Submission_Guide.pdf');

console.log('HTML File:', htmlFile);
console.log('Target PDF File:', pdfFile);

const fileUrl = 'file:///' + htmlFile.replace(/\\/g, '/');

const args = [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${pdfFile}`,
  fileUrl
];

console.log('Running Chrome with args:', args);

function findChromeExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return 'chrome';
}

const chromeExe = findChromeExecutable();
console.log('Using browser executable for PDF rendering:', chromeExe);

const chrome = spawn(chromeExe, args);

chrome.stdout.on('data', (d) => console.log('stdout:', d.toString()));
chrome.stderr.on('data', (d) => console.log('stderr:', d.toString()));

chrome.on('close', (code) => {
  console.log('Chrome exited with code:', code);
  if (fs.existsSync(pdfFile)) {
    const stats = fs.statSync(pdfFile);
    console.log(`SUCCESS! PDF Generated: ${pdfFile} (${stats.size} bytes)`);
  } else {
    console.error('ERROR: PDF file was not created.');
  }
});
