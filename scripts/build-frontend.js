const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const frontendDir = path.join(rootDir, 'frontend');
const frontendDist = path.join(frontendDir, 'dist');
const rootDist = path.join(rootDir, 'dist');
const viteBin = path.join(frontendDir, 'node_modules', '.bin', 'vite');

if (!fs.existsSync(viteBin)) {
  execSync('npm install --include=dev', { cwd: frontendDir, stdio: 'inherit' });
}

execSync('npm run build', { cwd: frontendDir, stdio: 'inherit' });

fs.rmSync(rootDist, { recursive: true, force: true });
fs.cpSync(frontendDist, rootDist, { recursive: true });
