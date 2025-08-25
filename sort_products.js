import { By, until, Key } from 'selenium-webdriver';
import { buildDriver, login, DEFAULT_TIMEOUT_MS } from './utils.js';

const creds = { username: 'standard_user', password: 'secret_sauce' };

(async () => {
  const driver = await buildDriver();

  try {
    // Connexion au site
    await login(driver, creds);

    // Sélecteur pour trier les produits par "Price (low to high)"
    const sortSelect = await driver.findElement(By.css('select.product_sort_container'));
    await sortSelect.click();
    await sortSelect.findElement(By.css('option[value="lohi"]')).click();

    // Petite pause pour que l'ordre se mette à jour
    await driver.sleep(500);

    // Récupérer tous les produits et sélectionner les 3 moins chers
    const items = await driver.findElements(By.css('.inventory_list .inventory_item'));
    const top3 = items.slice(0, 3);

    console.log('3 produits les moins chers (après tri Price low to high):');
    for (const item of top3) {
      const name = await item.findElement(By.css('.inventory_item_name')).getText();
      const price = await item.findElement(By.css('.inventory_item_price')).getText();
      console.log(`- ${name} — ${price}`);
    }

  } catch (err) {
    console.error('Erreur lors de la récupération des produits :', err);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
