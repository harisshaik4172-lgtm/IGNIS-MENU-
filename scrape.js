import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
  console.log("Starting browser...");
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set up response interception to catch the API call if it exists
  let apiData = null;
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('api') && url.includes('menu')) {
      try {
        const text = await response.text();
        console.log("Intercepted API response URL:", url);
        // Sometimes it's json
        try {
          const json = JSON.parse(text);
          apiData = json;
          fs.writeFileSync('raw_api_data.json', JSON.stringify(json, null, 2));
          console.log("Saved raw_api_data.json");
        } catch(e) { }
      } catch(e) { }
    }
  });

  console.log("Navigating to page...");
  await page.goto('https://rms-diner.digitory.com/?store=551&table=2&digital_menu=1#/home', { waitUntil: 'networkidle2' });
  
  console.log("Waiting for menu to load...");
  await page.waitForSelector('.category-item, .menu-item', { timeout: 10000 }).catch(() => console.log("Timeout waiting for generic items"));

  // If we got the API data, great. If not, we might need to scrape the DOM, but let's check local storage or window first.
  const windowData = await page.evaluate(() => {
    return {
      localStorage: { ...localStorage },
      sessionStorage: { ...sessionStorage }
    };
  });
  
  fs.writeFileSync('window_data.json', JSON.stringify(windowData, null, 2));
  console.log("Saved window_data.json");
  
  await browser.close();
  console.log("Done.");
})();
