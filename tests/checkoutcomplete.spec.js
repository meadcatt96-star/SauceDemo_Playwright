import { test, expect } from '@playwright/test'; 


test('F-31 Complete checkout: Finishing the order', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.locator('.shopping_cart_link').click();

    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await expect(page.locator('#first-name')).toHaveValue('Dexter'); 
    await page.locator('#last-name').fill('Morgan');  
    await expect(page.locator('#last-name')).toHaveValue('Morgan'); 
    await page.locator('#postal-code').fill('66100');   
    await expect(page.locator('#postal-code')).toHaveValue('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('.inventory_item_name')).toHaveText([ 
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
  ]);
    await expect(page.locator('.inventory_item_price')).toHaveText([ 
    '$29.99', '$9.99',
  ]);

    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1']);
    await expect(page.locator('[data-test="payment-info-label"]')).toHaveText('Payment Information:');
    await expect(page.locator('[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');
    await expect(page.locator('[data-test="shipping-info-label"]')).toHaveText('Shipping Information:');
    await expect(page.locator('[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    await expect(page.locator('[data-test="total-info-label"]')).toHaveText('Price Total');
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $39.98');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $3.20');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $43.18');

    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.getByAltText('Pony Express')).toBeVisible();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
    await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
    await page.getByRole('button', { name: 'Back Home' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(6);

});