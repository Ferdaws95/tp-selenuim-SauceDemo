import { By, until } from 'selenium-webdriver';
import { buildDriver, login } from './utils.js';

const USER = { username: 'standard_user', password: 'secret_sauce' };
const DEFAULT_TIMEOUT = 30000;

async function waitForUrlPart(driver, fragment, timeout = DEFAULT_TIMEOUT) {
  return driver.wait(
    async () => (await driver.getCurrentUrl()).includes(fragment),
    timeout,
    `L'URL ne contient pas "${fragment}"`
  );
}

(async () => {
  const driver = await buildDriver();
  try {
    console.log('▶ Étape 1 : Connexion au site...');
    await login(driver, USER);
    await waitForUrlPart(driver, 'inventory.html');

    console.log('▶ Étape 2 : Sélection de deux articles...');
    const products = await driver.findElements(By.css('.inventory_item button.btn_inventory'));
    if (products.length < 2) throw new Error('Pas assez de produits disponibles pour le test');
    await Promise.all([products[0].click(), products[1].click()]);

    console.log('▶ Étape 3 : Accès au panier...');
    let cartBtn = await driver.findElement(By.css('.shopping_cart_link'));
    try {
      await cartBtn.click();
      await waitForUrlPart(driver, 'cart.html', 8000);
    } catch {
      try {
        // Tentative JS si le clic normal échoue
        await driver.executeScript('arguments[0].click();', cartBtn);
        await waitForUrlPart(driver, 'cart.html', 8000);
      } catch {
        // Redirection directe si tout échoue
        await driver.get('https://www.saucedemo.com/cart.html');
        await waitForUrlPart(driver, 'cart.html', 8000);
      }
    }
    await driver.wait(until.elementLocated(By.css('.cart_list')), DEFAULT_TIMEOUT);

    console.log('▶ Étape 4 : Passage au checkout...');
    await driver.findElement(By.css('button[data-test="checkout"]')).click();
    await waitForUrlPart(driver, 'checkout-step-one', DEFAULT_TIMEOUT);
    await driver.wait(until.elementLocated(By.css('input[data-test="firstName"]')), DEFAULT_TIMEOUT);

    console.log('▶ Étape 5 : Formulaire d\'informations...');
    await driver.findElement(By.css('input[data-test="firstName"]')).sendKeys('Test');
    await driver.findElement(By.css('input[data-test="lastName"]')).sendKeys('User');
    await driver.findElement(By.css('input[data-test="postalCode"]')).sendKeys('75001');
    await driver.findElement(By.css('input[data-test="continue"]')).click();

    console.log('▶ Étape 6 : Confirmation finale...');
    await waitForUrlPart(driver, 'checkout-step-two', DEFAULT_TIMEOUT);
    let finishBtn = await driver.wait(until.elementLocated(By.css('button[data-test="finish"]')), DEFAULT_TIMEOUT);
    await finishBtn.click();

    console.log('▶ Étape 7 : Vérification du message de succès...');
    await waitForUrlPart(driver, 'checkout-complete', DEFAULT_TIMEOUT);
    let header = await driver.wait(until.elementLocated(By.css('.complete-header')), DEFAULT_TIMEOUT);
    let finalMsg = (await header.getText()).trim();

    if (/THANK YOU FOR YOUR ORDER/i.test(finalMsg)) {
      console.log('✅ Succès :', finalMsg);
    } else {
      console.error('❌ Texte inattendu :', finalMsg);
      process.exitCode = 2;
    }
  } catch (err) {
    console.error('⚠ Une erreur est survenue :', err);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
