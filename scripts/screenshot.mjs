import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
// Wait for ECharts + mock data to fully render
await page.waitForTimeout(5000);
// Check if KPI cards are rendered
const kpiCount = await page.locator('.kpi-card').count();
console.log(`KPI cards found: ${kpiCount}`);
// Check if charts are rendered
const chartCount = await page.locator('.chart-panel').count();
console.log(`Chart panels found: ${chartCount}`);
await page.screenshot({ path: 'public/screenshot.png', fullPage: false });
console.log('Screenshot saved to public/screenshot.png');
await browser.close();
