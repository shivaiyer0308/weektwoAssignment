import { chromium,firefox,test } from "@playwright/test";

    
    test("Launch Redbus in the Firefox Browser",async()=>
    {
    const browser = await firefox.launch({headless:false});
    const context= await browser.newContext();
    const page = await context.newPage();
   await page.goto("https://www.redbus.in/")
    const siteName = await page.title();
  
    const siteURL = await page.url();

    console.log(`The site is launched in Firefox and the Site url is ${siteURL} with title ${siteName}`);
    
    }
    )

    test("Launch Flipkart in the Firefox Browser",async()=>
    {
    const browser = await chromium.launch({channel :'msedge' , headless:false});
    const context= await browser.newContext();
    const page = await context.newPage();
   await page.goto("http://www.flipkart.com/")
    const title = await page.title();
    
    const URL = await page.url();

    console.log(`The site is launched in Edge  and the Site url is ${URL} with title ${title}`);
    
    }
    )