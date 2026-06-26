import fs from 'fs';
import path from 'path';
import { UPLOADS_DIR, CONVERTED_DIR } from '../config/directories';

// Delete files older than 1 hour
const MAX_AGE_MS = 60 * 60 * 1000;

export function cleanupTempFiles() {
  try {
    const now = Date.now();
    const dirs = [UPLOADS_DIR, CONVERTED_DIR];

    for (const dir of dirs) {
      if (!fs.existsSync(dir)) continue;

      const files = fs.readdirSync(dir);
      for (const file of files) {
        const filePath = path.join(dir, file);
        const stats = fs.statSync(filePath);

        if (now - stats.mtimeMs > MAX_AGE_MS) {
          fs.unlinkSync(filePath);
          console.log(`[Cleanup] Deleted old file: ${filePath}`);
        }
      }
    }
  } catch (error) {
    console.error('[Cleanup Error]', error);
  }
}

// Run cleanup every 15 minutes
export function startCleanupJob() {
  setInterval(cleanupTempFiles, 15 * 60 * 1000);
}
