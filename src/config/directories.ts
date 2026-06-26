import fs from 'fs';
import path from 'path';

export const TEMP_DIR = path.join(process.cwd(), 'temp');
export const UPLOADS_DIR = path.join(TEMP_DIR, 'uploads');
export const CONVERTED_DIR = path.join(TEMP_DIR, 'converted');

export function initDirectories() {
  const dirs = [TEMP_DIR, UPLOADS_DIR, CONVERTED_DIR];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
}
