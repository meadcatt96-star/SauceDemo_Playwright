// css - input#user-name
// xpath - /html//input[@id='user-name']

// await page.locator('#user-name').fill('standard_user');                       CSS by id
// await page.locator('[data-test="username"]').fill('standard_user');           CSS by data-test attribute
// await page.locator("//input[@id='user-name']").fill('standard_user');         XPath
// await page.getByPlaceholder('Username').fill('standard_user');                Playwright: by placeholder text
// await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');  Playwright: by role and accessible name


// I automated my manual test cases from the Google sheet. I created a new test file called login.spec.js and added the first test case for valid login. I also updated the baseURL in playwright.config.js to point to the SauceDemo website.
import { test, expect } from '@playwright/test'; 

test('F-01 Valid login', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/); 
    await expect(page.locator('.inventory_item')).toHaveCount(6);


});

test('F-02 Empty Username', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

    
});


test('F-03 Empty Password', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('standard_user'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required');

    
});

test('F-04 Username and Password are empty', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

    
});


test('F-05 Wrong Password', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('wrongpassword'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

    
});

test('F-06 Username in capital letters', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('STANDARD_USER'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

    
});

test('F-07 Space before username', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill(' standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

   
});

test('F-08 Locked out user', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('locked_out_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');

    
});

test('F-09 Closing error message', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
    await expect(page.locator('#user-name + svg')).toBeVisible();
    await expect(page.locator('#password + svg')).toBeVisible();
    await page.locator('.error-button').click();
    await expect(page.locator('[data-test="error"]')).not.toBeVisible();
    await expect(page.locator('#user-name + svg')).not.toBeVisible();
    await expect(page.locator('#password + svg')).not.toBeVisible();

    
});

test('F-10 Login with Enter key', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await page.locator('#user-name').fill('standard_user'); 
    await page.locator('#password').fill('secret_sauce'); 
    await page.locator('#password').press('Enter');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    
});

test('F-11 Opening the shop without logging in', async ({ page }) => { 
    
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
    await expect(page.locator('.error_icon')).toHaveCount(2);

    
});

