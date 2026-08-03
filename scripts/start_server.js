import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

const child = spawn('npx', ['next', 'start', '-p', '3000'], {
  cwd: projectRoot,
  detached: true,
  shell: true,
  stdio: 'ignore'
});

child.unref();
console.log('🚀 Afrin Organic Oils Local Server running on PID:', child.pid);
