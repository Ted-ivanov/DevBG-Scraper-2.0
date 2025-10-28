/**
 * Web Scraper for books
 */

const puppeteer = require("puppeteer")
const { url } = require("./config.js")
;(async () => {
    // Open Browser
    const browser = await puppeteer.launch({
        headless: false
    })
    const page = await browserPage.newPage
    await page.goto(url, { waitUntil: "networkidle2" });
    //Close Browser
    // (await browser).close()
})().catch(error => {
    console.log(error)
    process.exit(1)
})