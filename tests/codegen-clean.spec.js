import { test, expect } from '@playwright/test';

test('CG-01 (F-32) Cancel on step 1 keeps the cart (cleaned codegen recording)', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user'); 
  await page.locator('#password').fill('secret_sauce'); 
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
  
  await page.locator('[data-test="cancel"]').click();

  await expect(page).toHaveURL(/cart\.html/); 
  await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart'); 
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([ 
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
  ]);

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  
});