import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
// Wait for charts to render
await page.waitForTimeout(3000);
await page.screenshot({ path: 'public/screenshot.png', fullPage: false });
console.log('Screenshot saved to public/screenshot.png');
await browser.close();
