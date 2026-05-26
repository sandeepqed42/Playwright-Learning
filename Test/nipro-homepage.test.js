const { test, expect } = require('@playwright/test');

test('Verify Nipro homepage loads successfully and title is visible', async ({ browser }) => {

  // Create browser context with HTTP Basic Authentication
  const context = await browser.newContext({
    httpCredentials: {
      username: 'nipro',
      password: 'nipro'
    }
  });

  const page = await context.newPage();

  // Open site
  await page.goto(
    'https://nginx.stage-build.nipro.us2.amazee.io/',
    { waitUntil: 'networkidle' }
  );

  // Verify page loaded
  await expect(page).toHaveURL(
    'https://nginx.stage-build.nipro.us2.amazee.io/'
  );

  // Capture page title
  const title = await page.title();

  console.log(`Page Title: ${title}`);

  // Validate title is not empty
  expect(title.length).toBeGreaterThan(0);

  await context.close();

});