import { test, expect } from '@playwright/test'; 

test.beforeEach(async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();


});

const products = [ // test data: one row per product
   { name: 'Sauce Labs Backpack', id: 4, price: '$29.99' },
   { name: 'Sauce Labs Bike Light', id: 0, price: '$9.99' },
   { name: 'Sauce Labs Bolt T-Shirt', id: 1, price: '$15.99' },
   { name: 'Sauce Labs Fleece Jacket', id: 5, price: '$49.99' },
   { name: 'Sauce Labs Onesie', id: 2, price: '$7.99' },
   { name: 'Test.allTheThings() T-Shirt (Red)', id: 3, price: '$15.99' },
];

for (const product of products) { // repeat for every product in the list
  test(`F-17 Product detail page: ${product.name}`, async ({ page }) => { // one test per product
    
    await page.locator(`[data-test="item-${product.id}-title-link"]`).click(); // open this product by its id
    await expect(page).toHaveURL(new RegExp(`id=${product.id}`)); // URL has this product's id
    await expect(page.locator('.inventory_details_name')).toHaveText(product.name); // detail page: name
    await expect(page.locator('.inventory_details_price')).toHaveText(product.price); // detail page: price
  });
}
