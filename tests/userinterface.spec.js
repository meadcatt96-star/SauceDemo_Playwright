import { test, expect } from '@playwright/test'; 

test.beforeEach(async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();


});

test('F-36 Menu and session: Checking menu icons', async ({ page }) => { 
    
    await expect(page.locator('[data-test="open-menu"]')).toBeVisible();
    await page.getByRole('button', { name: 'Open Menu' }).click();

    await expect(page.locator('.menu-item')).toHaveText([
      'All Items',
      'Dynamic Catalog',
      'About',
      'Logout',
      'Reset App State',

]);

    await page.locator('#dynamic_catalog_sidebar_link').click(); 
    await expect(page.locator('.submenu-item')).toHaveText([
      'Lazy Load',
      'Spinner',
      'Slider',

]);
    await page.getByRole('button', { name: 'Close Menu' }).click();

});

test('F-37 Reset App State should reset the application state (bug SAUCE-05)', async ({ page }) => {
  test.fail(); 
    
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);

    await expect(page.locator('[data-test="open-menu"]')).toBeVisible();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('button', { name: 'Reset App State' })).toBeVisible();
    await page.getByRole('button', { name: 'Reset App State' }).click();
    await page.getByRole('button', { name: 'Close Menu' }).click();

    // Correct behavior: The cart should be empty after resetting the app state.
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await expect(page.locator('#add-to-cart-sauce-labs-fleece-jacket')).toBeVisible();

});

test('F-38 Checking Logout and Back buttons)', async ({ page }) => {

    
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    await page.goBack();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");

});

test('F-39 Checking footer links: Twitter and Facebook', async ({ page }) => {
   

    const twitterLink = page.locator('[data-test="social-x"]'); // footer Twitter (X) icon
    const facebookLink = page.locator('[data-test="social-facebook"]'); // footer Facebook icon
    
    // href - link points to Sauce Labs on Twitter or X and Facebook respectively
    await expect(twitterLink).toHaveAttribute('href', /(twitter|x)\.com\/saucelabs/); // link points to Sauce Labs on Twitter or X
    await expect(facebookLink).toHaveAttribute('href', /facebook\.com\/saucelabs/); // link points to Sauce Labs on Facebook
    

    await expect(twitterLink).toHaveAttribute('target', '_blank'); // Twitter opens in a new tab
    await expect(facebookLink).toHaveAttribute('target', '_blank'); // Facebook opens in a new tab
    
}); 

