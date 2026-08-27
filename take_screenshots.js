import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.resolve('./screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log('🚀 Launching Chrome for High-Res Pitch-Deck Screenshot Export...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    defaultViewport: {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2 // 2x Retina Quality (2880 x 1800)
    },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await sleep(1000);

  // Helper to click sidebar nav items
  async function navigateTo(tabLabel) {
    const buttons = await page.$$('aside button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes(tabLabel)) {
        await btn.click();
        await sleep(600);
        return;
      }
    }
  }

  console.log('📸 1. Capturing Dashboard...');
  await navigateTo('Dashboard');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_dashboard.png'), fullPage: false });

  console.log('📸 2. Capturing Smart Crash Carts (5 Fleet Units)...');
  await navigateTo('Smart Crash Carts');
  await sleep(400);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_smart_crash_carts_fleet.png'), fullPage: false });

  console.log('📸 3. Capturing Live Tracking (Closed Chassis)...');
  await navigateTo('Live Tracking');
  await sleep(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_digital_twin_cart02_overview.png'), fullPage: false });

  console.log('📸 4. Capturing Digital Twin (Drawer 4 Opened & Inspected)...');
  // Click Drawer 4 to open
  const drawerBtns = await page.$$('button');
  for (const btn of drawerBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Drawer 4') && text.includes('Medications')) {
      await btn.click();
      await sleep(600);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_digital_twin_drawer_opened.png'), fullPage: false });

  console.log('📸 5. Capturing Item Verification (Verified Scan)...');
  await navigateTo('Inventory & Verify');
  // Switch to Verify sub-tab
  const subTabBtns = await page.$$('button');
  for (const btn of subTabBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Verify Item') || text.includes('RFID')) {
      await btn.click();
      await sleep(500);
      break;
    }
  }
  // Click Scan Epinephrine
  const verifyBtns = await page.$$('button');
  for (const btn of verifyBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Scan Epinephrine') || text.includes('Correct Placement')) {
      await btn.click();
      await sleep(800);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_rfid_item_verification_verified.png'), fullPage: false });

  console.log('📸 6. Capturing Item Verification (Misplaced Error Alert)...');
  const misplaceBtns = await page.$$('button');
  for (const btn of misplaceBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Misplaced') || text.includes('Incorrect Location')) {
      await btn.click();
      await sleep(800);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_rfid_misplaced_item_error.png'), fullPage: false });

  console.log('📸 7. Capturing Formulary Inventory Database...');
  // Switch back to Formulary Inventory
  const formBtns = await page.$$('button');
  for (const btn of formBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Formulary Inventory') || text.includes('All Medications')) {
      await btn.click();
      await sleep(500);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_formulary_inventory.png'), fullPage: false });

  console.log('📸 8. Capturing Expiration Monitoring...');
  const expBtns = await page.$$('button');
  for (const btn of expBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Expiration')) {
      await btn.click();
      await sleep(500);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08_expiration_monitoring.png'), fullPage: false });

  console.log('📸 9. Capturing Alerts Center...');
  await navigateTo('Alerts');
  await sleep(500);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09_critical_alerts_center.png'), fullPage: false });

  console.log('📸 10. Capturing Code Blue (Active Resuscitation & Live Timer)...');
  await navigateTo('Code Blue');
  // Click Start / Trigger Code Blue if available
  const cbBtns = await page.$$('button');
  for (const btn of cbBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Start Code Blue') || text.includes('Simulate Removal') || text.includes('Open Drawer 4')) {
      await btn.click();
      await sleep(600);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10_active_code_blue_resuscitation.png'), fullPage: false });

  console.log('📸 11. Capturing Code Blue Records (Post-Event Audit)...');
  await navigateTo('Code Blue Records');
  await sleep(500);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11_code_blue_audit_records.png'), fullPage: false });

  console.log('📸 12. Capturing Restocking Hub (Automated Replenishment)...');
  await navigateTo('Restocking');
  await sleep(500);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '12_automated_restocking_hub.png'), fullPage: false });

  console.log('📸 13. Capturing Guided Demo Walkthrough Modal...');
  // Click Start Guided Demo
  const demoBtns = await page.$$('button');
  for (const btn of demoBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Start Guided Demo') || text.includes('START DEMO')) {
      await btn.click();
      await sleep(600);
      break;
    }
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '13_guided_demo_story_modal.png'), fullPage: false });

  console.log('📸 14. Capturing Settings (Hardware IoT Telemetry)...');
  // Close demo modal
  const closeBtns = await page.$$('button');
  for (const btn of closeBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Close') || text.includes('Exit')) {
      await btn.click();
      await sleep(400);
      break;
    }
  }
  await navigateTo('Settings');
  await sleep(500);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '14_hardware_iot_settings.png'), fullPage: false });

  await browser.close();
  console.log('✅ All 14 high-resolution screenshots saved successfully in ./screenshots !');
}

run().catch(err => {
  console.error('Screenshot error:', err);
  process.exit(1);
});
