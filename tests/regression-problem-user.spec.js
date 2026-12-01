import { test, expect } from '@playwright/test'; 

test.describe('Regression Build-3 (problem-user)', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('problem_user'); 
        await page.locator('#password').fill('secret_sauce'); 
        await page.getByRole('button', { name: 'Login' }).click();
    });

     const products = [
    { name: 'Sauce Labs Backpack', id: 4, img: 'sauce-backpack', desc: `carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.` },
    { name: 'Sauce Labs Bike Light', id: 0, img: 'bike-light', desc: `A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.` },
    { name: 'Sauce Labs Bolt T-Shirt', id: 1, img: 'bolt-shirt', desc: `Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.` },
    { name: 'Sauce Labs Fleece Jacket', id: 5, img: 'sauce-pullover', desc: `It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.` },
    { name: 'Sauce Labs Onesie', id: 2, img: 'red-onesie', desc: `Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.` },
    { name: 'Test.allTheThings() T-Shirt (Red)', id: 3, img: 'red-tatt', desc: `This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.` },
  ];

  for (const product of products) { // create one test per product
    test(`F-12 Product card: ${product.name} (bugs SAUCE-6, SAUCE-7)`, { tag: '@regression' }, async ({ page }) => { 
      test.fail();

      const card = page.locator('.inventory_item').filter({ has: page.locator(`[data-test="item-${product.id}-title-link"]`) }); // this product's card
      await expect(card.locator('.inventory_item_name')).toHaveText(product.name); // name on the card
      await expect(card.locator('img')).toHaveAttribute('src', new RegExp(product.img)); // image file name contains the right picture
      await expect(card.locator('.inventory_item_desc')).toHaveText(product.desc); // description on the card
    });
  }

  test('F-15 Sort: Price (low to high) bug SAUCE-8)', { tag: '@regression' }, async ({ page }) => {
    test.fail();
      await page.locator('[data-test="product-sort-container"]').selectOption('lohi'); 
      await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText([ 
        '$7.99', // Onesie
        '$9.99', // Bike Light
        '$15.99', // Bolt T-Shirt
        '$15.99', // T-Shirt (Red)
        '$29.99', // Backpack
        '$49.99', // Fleece Jacket
  ]);

     await expect(page.locator('.inventory_item')).toHaveCount(6);

});

  test('F-19 Cart: Add all 6 products (bug SAUCE-11)', { tag: '@regression' }, async ({ page }) => {
    test.fail();
      
      await page.locator('#add-to-cart-sauce-labs-backpack').click();
      await page.locator('#add-to-cart-sauce-labs-bike-light').click();
      await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
      await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
      await page.locator('#add-to-cart-sauce-labs-onesie').click();
      await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
      await expect(page.locator('.shopping_cart_badge')).toHaveText('6'); // only 1 badge.
      await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(6);
});

  test('F-25 Checkout: Missing first name (blocker SAUCE-12)', { tag: '@regression' }, async ({ page }) => {
    test.fail(); // Last Name field does not accept input (SAUCE-12)
      
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#last-name').fill('Morgan'); 
    await expect(page.locator('#last-name')).toHaveValue('Morgan'); 
    await page.locator('#postal-code').fill('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click(); 
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
});

  test('F-30 Overview: Price and Total check (blocked by SAUCE-12)', { tag: '@regression' }, async () => { // can't reach the Overview page
    test.skip(true, 'Blocked by SAUCE-12: Last Name field does not accept input, checkout cannot continue'); // shown as skipped, with this reason
  });

  test('F-33 Checkout: Cancel on the overview (blocked by SAUCE-12)', { tag: '@regression' }, async () => { // can't reach the Overview page
    test.skip(true, 'Blocked by SAUCE-12: Last Name field does not accept input, checkout cannot continue'); // shown as skipped, with this reason
  });

});


