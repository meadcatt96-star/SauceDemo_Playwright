import { test, expect } from '@playwright/test'; 

test.beforeEach(async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();


});

test('F-24 Checkout step 1 page details', async ({ page }) => { 
    
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
    await expect(page.locator('#first-name')).toBeEmpty(); 
    await expect(page.locator('#first-name')).toHaveAttribute('aria-label', 'First Name'); 
    await expect(page.locator('#last-name')).toBeEmpty(); 
    await expect(page.locator('#last-name')).toHaveAttribute('aria-label', 'Last Name');
    await expect(page.locator('#postal-code')).toBeEmpty(); 
    await expect(page.locator('#postal-code')).toHaveAttribute('aria-label', 'Zip/Postal Code');

    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();


});

test('F-25 Checkout: Missing First Name', async ({ page }) => { 
    
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('#first-name')).toBeEmpty(); 
    await expect(page.locator('#first-name')).toHaveAttribute('aria-label', 'First Name');
    await page.locator('#last-name').fill('Morgan'); 
    await page.locator('#postal-code').fill('66100'); 
    await expect(page.locator('#last-name')).toHaveValue('Morgan'); 
    await expect(page.locator('#postal-code')).toHaveValue('66100');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
    

});

test('F-26 Checkout: Missing Last Name', async ({ page }) => { 
    
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await expect(page.locator('#first-name')).toHaveValue('Dexter'); 

    await expect(page.locator('#last-name')).toBeEmpty(); 
    await expect(page.locator('#last-name')).toHaveAttribute('aria-label', 'Last Name');

    await page.locator('#postal-code').fill('66100'); 
    await expect(page.locator('#postal-code')).toHaveValue('66100');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
    

});


test('F-27 Checkout: Missing Zip/Postal Code', async ({ page }) => { 
    
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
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

    await expect(page.locator('#postal-code')).toBeEmpty(); 
    await expect(page.locator('#postal-code')).toHaveAttribute('aria-label', 'Zip/Postal Code');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
    

});

test('F-28 Checkout: First name with only spaces is not allowed (bug SAUCE -01)', async ({ page }) => {
    test.fail(); 
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('   '); // Fill with spaces
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66100'); 

    await page.getByRole('button', { name: 'Continue' }).click();

    // Expected correct behavior

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    

});

test('F-29 Checkout: Postal Code input with letters is not allowed (bug SAUCE - 02)', async ({ page }) => {
    test.fail(); 
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66fdr!!'); // Fill with letters and special characters

    await page.getByRole('button', { name: 'Continue' }).click();

    // Expected correct behavior

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    

});

test('F-30 Checkout Overview page details', async ({ page }) => { 
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.locator('.cart_quantity_label')).toHaveText('QTY');
    await expect(page.locator('.cart_desc_label')).toHaveText('Description');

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

    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();

    

});

test('F-32 Cancel on step 1 keeps the cart', async ({ page }) => { 
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await expect(page.locator('.cart_item')).toHaveCount(2);

    

});

test('F-33 Canceling on step 2 Checkout: Overview keeps the cart', async ({ page }) => { 
    
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(2);

});

test('F-34 Checkout with empty card is not allowed (bug SAUCE-03)', async ({ page }) => {
    test.fail();
    
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Your cart is empty');

});

test('F-35 Checkout: Item total is rounded to 2 decimals (bug SAUCE-4)', async ({ page }) => {
    test.fail();
    
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click(); 
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click(); 
    await expect(page.locator('.shopping_cart_badge')).toHaveText('5');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.locator('#first-name').fill('Dexter');
    await page.locator('#last-name').fill('Morgan');  
    await page.locator('#postal-code').fill('66100'); 
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $9.76'); // tax is rounded correctly
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $131.71'); // total is rounded correctly

    // Correct behavior: item total should be rounded to 2 decimals
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $121.95');

});

