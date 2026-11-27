import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { BMW_VEHICLES } from '../src/data/vehiclesData.js';
import { FLAGSHIP_DEALERS } from '../src/data/dealersData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(path.join(dataDir, 'vehicles.json'), JSON.stringify(BMW_VEHICLES, null, 2));
fs.writeFileSync(path.join(dataDir, 'dealers.json'), JSON.stringify(FLAGSHIP_DEALERS, null, 2));

console.log('Successfully exported vehicles.json and dealers.json into server/data!');
