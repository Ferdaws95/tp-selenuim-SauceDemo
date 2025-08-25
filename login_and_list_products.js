import { By } from 'selenium-webdriver';
import { buildDriver, login, DEFAULT_TIMEOUT_MS } from './utils.js';

const USER_DATA = { username: 'standard_user', password: 'secret_sauce' };

(async function main() {
  const driver = await buildDriver();
  try {
    console.log('🔑 Connexion en cours...');
    await login(driver, USER_DATA);

    console.log('📦 Récupération de la liste des articles...');
    const elements = await driver.findElements(By.css('.inventory_item_name'));
    let items = [];
    for (let el of elements) {
      let label = (await el.getText()).trim();
      items.push(label);
    }

    console.log(`➡️ ${items.length} produit(s) trouvé(s) :`);
    items.map((item, idx) => console.log(`   #${idx + 1} ${item}`));

    if (items.length !== 6) {
      console.warn(`⚠️ Nombre inattendu : ${items.length} (attendu: 6)`);
      console.debug('Contenu ->', JSON.stringify(items, null, 2));
    }
  } catch (err) {
    console.error('❌ Une erreur est survenue:', err);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
