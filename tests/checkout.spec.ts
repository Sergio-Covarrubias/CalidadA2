import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';
import * as dotenv from 'dotenv';

dotenv.config();

const qaseTestCaseId = parseInt(process.env.TEST_CASE_ID?.replace(/[^0-9]/g, '') || '1', 10);

test('Realizar una compra a través del carrito con datos de envío', async ({ page }) => {
  qase.id(qaseTestCaseId);
  // 1. Iniciar sesión
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // 2. Añadir producto al carrito
  // Verificar si la página de inventario se ha cargado
  await expect(page.locator('.title')).toHaveText('Products');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // 3. Ir a la caja (checkout)
  await page.click('.shopping_cart_link');
  await expect(page.locator('.title')).toHaveText('Your Cart');
  await page.click('[data-test="checkout"]');

  // 4. Ingresar información de envío
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
  await page.fill('[data-test="firstName"]', 'John');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '12345');
  await page.click('[data-test="continue"]');

  // 5. Confirmar pedido
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');
  await page.click('[data-test="finish"]');

  // 6. Finalizar
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
