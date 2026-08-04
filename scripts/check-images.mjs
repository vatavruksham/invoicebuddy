/**
 * InvoiceBuddy — Image Inventory Check
 * Run: node scripts/check-images.mjs
 */
import { existsSync } from 'fs';
import { join } from 'path';

const PUBLIC_DIR = join(process.cwd(), 'public');
const required = [
  'images/hero/ai-invoice-studio.jpg',
  'images/features/ai-line-items.jpg',
  'images/features/invoice-templates.jpg',
  'images/features/tax-calculation.jpg',
  'images/features/pdf-export.jpg',
  'images/features/client-save.jpg',
  'images/features/payment-notes.jpg',
];

console.log('Checking InvoiceBuddy local images...');
let missing = 0;
for (const rel of required) {
  const filepath = join(PUBLIC_DIR, rel);
  if (existsSync(filepath)) console.log(`  ✓ ${rel}`);
  else {
    console.error(`  ✗ missing: ${rel}`);
    missing += 1;
  }
}
if (missing) {
  console.error(`\n${missing} image(s) missing. See IMAGE-GUIDE.md.`);
  process.exit(1);
}
console.log('\nAll local images present.');
