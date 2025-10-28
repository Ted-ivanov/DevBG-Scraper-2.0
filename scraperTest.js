import puppeteer from 'puppeteer';
// Or import puppeteer from 'puppeteer-core';

// Launch the browser and open a new blank page.
const browser = await puppeteer.launch({
    headless: false
});
const page = await browser.newPage();

// Navigate the page to a URL.
await page.goto('https://dev.bg/');

// Set screen size.
await page.setViewport({width: 1080, height: 1024});

// // Open the search menu using the keyboard.
// await page.keyboard.press('/');

// // Type into search box using accessible input name.
// await page.locator('::-p-aria(Search)').fill('automate beyond recorder');

// // Wait and click on first result.
// await page.locator('.devsite-result-item-link').click();

// // Locate the full title with a unique string.
// const textSelector = await page
//   .locator('::-p-text(Customize and automate)')
//   .waitHandle();
// const fullTitle = await textSelector?.evaluate(el => el.textContent);

// // Print the full title.
// console.log('The title of this blog post is "%s".', fullTitle);

// const enabled = await page
//   .locator('.color-erp-crm-development')
// //   .filter(button => button.innerText === 'My button')
//   .wait();
// console.log(enabled);


// click on the cookie button
await page
  .locator('.cky-btn-accept')
  .filter(button => button.innerText === 'Приемам')
  .click();

// click on the salesforce link
const saleSalesforceLink = page.locator('a[href*="https://dev.bg/company/jobs/salesforce/"]');
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle0' }),
  saleSalesforceLink.click(),
]);



// await browser.close();