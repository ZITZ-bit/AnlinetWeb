import { config } from 'dotenv';
import { join } from 'path';

const envPaths = [
  join(__dirname, '..', '.env'),
  join(__dirname, '..', '..', '.env'),
];

for (const envPath of envPaths) {
  const result = config({ path: envPath });
  if (result.parsed) {
    break;
  }
}
