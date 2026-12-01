import { test, expect } from '@playwright/test'; 

test.beforeEach(async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();


});

test('F-12, F-17 Product data: Sauce Labs Backpack', async ({ page }) => { 
    
  await page.locator('#item_4_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-sauce-labs-backpack-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.');
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});

test('F-12, F-17 Product data: Sauce Labs Bike Light', async ({ page }) => { 
    
  await page.locator('#item_0_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=0/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-sauce-labs-bike-light-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(`A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.`);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$9.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});

test('F-12, F-17 Product data: Sauce Labs Bolt T-Shirt', async ({ page }) => { 
    
  await page.locator('#item_1_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=1/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-sauce-labs-bolt-t-shirt-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bolt T-Shirt');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(`Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.`);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$15.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});

test('F-12, F-17 Product data: Sauce Labs Fleece Jacket', async ({ page }) => { 
    
  await page.locator('#item_5_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=5/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-sauce-labs-fleece-jacket-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Fleece Jacket');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(`It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.`);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$49.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});

test('F-12, F-17 Product data: Sauce Labs Onesie', async ({ page }) => { 
    
  await page.locator('#item_2_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=2/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-sauce-labs-onesie-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Onesie');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(`Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.`);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$7.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});


test('F-12, F-17 Product data: Test.allTheThings() T-Shirt (Red)', async ({ page }) => { 
    
  await page.locator('#item_3_title_link').click(); 
  await expect(page).toHaveURL(/inventory-item\.html\?id=3/);
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await expect(page.locator('[data-test="item-test.allthethings()-t-shirt-(red)-img"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Test.allTheThings() T-Shirt (Red)');
  await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(`This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.`);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$15.99');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.locator('#back-to-products').click(); 
  await expect(page).toHaveURL(/inventory\.html/); 


});

test('F-13 Product data. Sort: Name A to Z default', async ({ page }) => { 
    
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('az'); // default value
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
    'Sauce Labs Backpack', 
    'Sauce Labs Bike Light', 
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie', 
    'Test.allTheThings() T-Shirt (Red)', 
    
]);
    await expect(page.locator('.inventory_item')).toHaveCount(6);

});

test('F-14 Product data. Sort: Z to A', async ({ page }) => { 
    
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(page.locator('[data-test="inventory-item-name"]').last()).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
});


test('F-15 Product data. Sort by price: low to high', async ({ page }) => { 
    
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


test('F-16 Product data. Sort by price: high to low', async ({ page }) => { 
    
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo'); 
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText([ 
    '$49.99', // Fleece Jacket
    '$29.99', // Backpack
    '$15.99', // T-Shirt (Red)
    '$15.99', // Bolt T-Shirt
    '$9.99', // Bike Light
    '$7.99', // Onesie
  ]);

  await expect(page.locator('.inventory_item')).toHaveCount(6);
});


test('F-18 Cart: Add and remove an item from the product list', async ({ page }) => { 
    
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1'); // only 1 badge.
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await expect(page.locator('#add-to-cart-sauce-labs-backpack')).toBeVisible();
});


test('F-19 Cart: Add all 6 products', async ({ page }) => { 
    
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
    await page.locator('#add-to-cart-sauce-labs-onesie').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('6'); // only 1 badge.
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(6);
});

test('F-20 Cart: Checking cart page content', async ({ page }) => { 
    
    // Add all 6 products to the cart
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('.shopping_cart_link')).toHaveAttribute('aria-label', 'Cart, empty');
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click(); 
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click(); 
    await page.locator('#add-to-cart-sauce-labs-onesie').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('6'); 

    // Go to the cart page
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(page.locator('.cart_quantity_label')).toHaveText('QTY');
    await expect(page.locator('.cart_desc_label')).toHaveText('Description');

        // --- Check all 6 rows one by one ---

    // await expect(page.locator('#inventory_item_name')).toHaveText('Sauce Labs Backpack');
    // await expect(page.locator('.inventory_item_desc')).toHaveText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.');
    // await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    //await expect(page.locator('#inventory_item_name')).toHaveText('Sauce Labs Bike Light');
    //await expect(page.locator('.inventory_item_desc')).toHaveText(`A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.`);
    //await expect(page.locator('.inventory_item_price')).toHaveText('$9.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    //await expect(page.locator('#inventory_item_name')).toHaveText('Sauce Labs Bolt T-Shirt');
    //await expect(page.locator('.inventory_item_desc')).toHaveText(`Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.`);
    //await expect(page.locator('.inventory_item_price')).toHaveText('$15.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    //await expect(page.locator('#inventory_item_name')).toHaveText('Sauce Labs Fleece Jacket');
    //await expect(page.locator('.inventory_item_desc')).toHaveText(`It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.`);
    //await expect(page.locator('.inventory_item_price')).toHaveText('$49.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    //await expect(page.locator('#inventory_item_name')).toHaveText('Sauce Labs Onesie');
    //await expect(page.locator('.inventory_item_desc')).toHaveText(`Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.`);
    //await expect(page.locator('.inventory_item_price')).toHaveText('$7.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    //await expect(page.locator('#inventory_item_name')).toHaveText('Test.allTheThings() T-Shirt (Red)');
    //await expect(page.locator('.inventory_item_desc')).toHaveText(`This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.`);
    //await expect(page.locator('.inventory_item_price')).toHaveText('$15.99');
    //await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();

    // --- Check all 6 rows at once - refactoring ---
    await expect(page.locator('.inventory_item_name')).toHaveText([ 
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)',
  ]);
    await expect(page.locator('.inventory_item_price')).toHaveText([ 
    '$29.99', '$9.99', '$15.99', '$49.99', '$7.99', '$15.99',
  ]);
    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1', '1', '1', '1', '1']); // each row has quantity 1
    await expect(page.locator('.inventory_item_desc')).toHaveCount(6); 
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(6);

    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
});

test('F-21 Cart: Remove 2 items from the cart', async ({ page }) => { 
    
    // Add all 6 products to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click(); 
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click(); 
    await page.locator('#add-to-cart-sauce-labs-onesie').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('6'); 

    // Go to the cart page
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1', '1', '1', '1', '1']); // each row has quantity 1
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(6);

    // Remove 2 items from the cart
    await page.locator('#remove-sauce-labs-bike-light').click(); 
    await page.locator('#remove-sauce-labs-onesie').click();

    // --- Check the result ---
    await expect(page.locator('.inventory_item_name')).toHaveText([ 
    'Sauce Labs Backpack',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Test.allTheThings() T-Shirt (Red)',
  ]);
    await expect(page.getByText('Sauce Labs Bike Light')).toHaveCount(0); 
    await expect(page.getByText('Sauce Labs Onesie')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('4'); 
    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1', '1', '1']); 
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);

   
});


test('F-22 Cart: Continue Shopping returns to products and keeps the cart state', async ({ page }) => { 
    
    // Add all 6 products to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click(); 
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click(); 
    await page.locator('#add-to-cart-sauce-labs-onesie').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('6'); 

    // Go to the cart page
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);

    // Remove 2 items from the cart
    await page.locator('#remove-sauce-labs-bike-light').click(); 
    await page.locator('#remove-sauce-labs-onesie').click();
    await expect(page.locator('.inventory_item_name')).toHaveText([ 
    'Sauce Labs Backpack',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Test.allTheThings() T-Shirt (Red)',
  ]);

    // Click Continue Shopping button
    await page.locator('#continue-shopping').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('#add-to-cart-sauce-labs-bike-light')).toBeVisible();
    await expect(page.locator('#add-to-cart-sauce-labs-onesie')).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('4');
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);

   
});

test('F-23 Cart: Cart saves the items after page refresh', async ({ page }) => { 
    
    // Add all 6 products to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click(); 
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('4'); 
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);

    await page.reload();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('4');
    await expect(page.locator('#remove-sauce-labs-backpack')).toBeVisible(); 
    await expect(page.locator('#remove-sauce-labs-bike-light')).toBeVisible();
    await expect(page.locator('#remove-sauce-labs-fleece-jacket')).toBeVisible();
    await expect(page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]')).toBeVisible();
    await expect(page.locator('#add-to-cart-sauce-labs-bolt-t-shirt')).toBeVisible();
    await expect(page.locator('#add-to-cart-sauce-labs-onesie')).toBeVisible();

   
});

