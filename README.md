# TP - Selenium (SauceDemo)

Un script unique en **Node.js + Selenium WebDriver** pour automatiser un parcours d'achat complet sur [https://www.saucedemo.com](https://www.saucedemo.com).  
Il regroupe 3 scénarios : **login**, **checkout** et **sort**.

## Pré-requis
- **Node.js** 18+ recommandé  
- **Google Chrome** installé sur la machine  
- Accès internet vers saucedemo.com  

> Depuis Selenium 4.6+, **Selenium Manager** s’occupe automatiquement de la gestion du ChromeDriver.  
> Aucun besoin de l’installer séparément si Chrome est présent.

## Installation
```bash
cd tp-selenium-saucedemo
npm install
```

*(Optionnel)* Pour lancer en **headless** (sans ouvrir la fenêtre du navigateur) :  
```bash
HEADLESS=1 node tp_saucedemo.js <scenario>
```

## Identifiants de test
- Username : `standard_user`  
- Password : `secret_sauce`

---

## Scénarios disponibles

### 1) login
- Connexion au site et affichage des **6 noms de produits** dans le terminal.

**Commande :**
```bash
node tp_saucedemo.js login
```

### 2) checkout
- Connexion au site  
- Ajout de **2 produits** au panier  
- Checkout avec :  
  - First Name : `Test`  
  - Last Name : `User`  
  - Postal Code : `75001`  
- Validation de la commande avec vérification du message `THANK YOU FOR YOUR ORDER`.

**Commande :**
```bash
node tp_saucedemo.js checkout
```

### 3) sort
- Application du tri **Price (low to high)**  
- Affichage des **3 produits les moins chers** (nom + prix).

**Commande :**
```bash
node tp_saucedemo.js sort
```

---

## Paramètres & astuces
- **HEADLESS=1** : exécution sans interface graphique  
- Le script repose sur des **attentes explicites** (`until`) pour fiabiliser la synchro.  
- Les sélecteurs `.inventory_item_name`, `.inventory_item_price` sont choisis pour leur stabilité.

## Points difficiles rencontrés
- **Gestion des drivers** : dépend de la version de Chrome installée.  
- **Stabilité réseau** : peut nécessiter d’augmenter `DEFAULT_TIMEOUT_MS`.  
- **Évolution du site** : en cas de changement du DOM, adapter les sélecteurs.

---

## Dépannage
- **Erreur** « Unable to obtain driver for chrome » : vérifier que Chrome est installé.  
- **CI/CD headless** : toujours exporter `HEADLESS=1`.  

---

© 2025 – TP Selenium SauceDemo
