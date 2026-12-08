# Avis clients : installation (environ 20 minutes)

Le système est gratuit : les avis sont enregistrés dans **votre** Google Sheet, et les alertes partent de **votre** compte Google.

## Où sont les fichiers

| Dans le dépôt | Rôle |
|---|---|
| `avis/index.html` | Le formulaire que voient les clients (ouvert par le QR code) |
| `avis/admin.html` | L’espace gérant : avis, réglages, QR codes (protégé par code PIN) |
| `avis/config.js` | La seule ligne technique à remplir (étape 4) |
| `avis/core.js`, `avis/qr.js` | Fichiers nécessaires, à ne pas modifier |
| `apps-script/` | Le « serveur » à copier dans Google (étapes 1 à 3) |

Tant que `avis/config.js` est vide, tout fonctionne en **mode démo** : rien n’est envoyé, les avis restent dans le navigateur.

## 1. Créer le Google Sheet
1. Avec le compte Google du café, créez un Google Sheet vide, par exemple « Mia, avis clients ».
2. Menu **Extensions → Apps Script**.

## 2. Copier le serveur
1. Dans l’éditeur Apps Script, effacez le contenu de `Code.gs` et collez celui de `apps-script/Code.gs`.
2. Cliquez sur la roue dentée **Paramètres du projet**, cochez **« Afficher le fichier manifeste appsscript.json »**.
3. Revenez à l’éditeur, ouvrez `appsscript.json` et remplacez son contenu par celui de `apps-script/appsscript.json`.
4. Enregistrez (icône disquette).

## 3. Lancer l’installation
1. En haut de l’éditeur, choisissez la fonction **`setup`** puis cliquez sur **Exécuter**.
2. Google demande l’autorisation : choisissez votre compte. Si l’écran « Google n’a pas validé cette application » apparaît, cliquez sur **Paramètres avancés → Accéder au projet**. C’est votre propre script, cet avertissement est normal.
3. Vous recevez par e-mail votre **code PIN** de l’espace gérant (il est aussi affiché dans le journal d’exécution).

Les onglets « Réponses » et « Réglages » sont créés, et un résumé hebdomadaire est programmé chaque lundi à 9h.

## 4. Publier le serveur
1. **Déployer → Nouveau déploiement**, type **Application Web**.
2. *Exécuter en tant que* : **Moi**. *Qui peut accéder* : **Tout le monde**.
3. Cliquez sur **Déployer** et copiez l’**URL de l’application Web** (elle se termine par `/exec`).
4. Sur GitHub, ouvrez `avis/config.js`, cliquez sur le crayon (modifier), collez l’adresse puis **Commit changes** :
   ```js
   window.AVIS_CONFIG = {
     apiUrl: 'https://script.google.com/macros/s/…/exec'
   };
   ```

## 5. Pages en ligne
Les pages sont déjà hébergées gratuitement par GitHub Pages (voir le README) :
- formulaire : `https://youssefsassa.github.io/mia-the-jardin/avis/`
- espace gérant : `https://youssefsassa.github.io/mia-the-jardin/avis/admin.html`

Chaque modification enregistrée sur GitHub est en ligne une à deux minutes plus tard.

Ne mettez pas de lien vers l’espace gérant dans le menu : seul le gérant doit connaître cette adresse (elle reste protégée par le PIN).

## 6. Régler depuis l’espace gérant
Ouvrez `https://youssefsassa.github.io/mia-the-jardin/avis/admin.html`, entrez le PIN, puis dans **Réglages** :
- collez le **lien d’avis Google** (Google Business Profile → « Demander des avis ») ;
- ajoutez les **e-mails** à prévenir, et si vous le souhaitez **Telegram** (les étapes sont indiquées sur la page) ;
- cliquez sur **Enregistrer**, puis **Envoyer une alerte de test** ;
- changez le **code PIN** si vous le souhaitez.

Tout le reste (nom, logo, couleurs, textes, raisons, étoiles ou visages, seuil d’alerte) se modifie au même endroit, avec un aperçu en direct.

## 7. Imprimer les QR codes
Onglet **QR codes & cartes** : vérifiez l’adresse du formulaire (`https://youssefsassa.github.io/mia-the-jardin/avis/`), indiquez vos numéros de table et l’emplacement des cartes, puis **Imprimer les cartes** (4 cartes par feuille A4, à découper). **Scannez une carte avec votre téléphone avant d’imprimer toutes les autres.**

## Bon à savoir
- **Modifier le serveur plus tard** : après un changement dans `Code.gs`, faites **Déployer → Gérer les déploiements → Modifier (crayon) → Version : Nouvelle version**. L’adresse `/exec` reste la même.
- **Limite d’e-mails** : un compte Gmail gratuit peut envoyer environ 100 e-mails automatiques par jour, largement assez pour les alertes. Telegram n’a pas cette limite.
- **Lien Google pour tous** : le formulaire propose le lien Google à tous les clients (en grand aux clients satisfaits, en discret aux autres). Les règles de Google interdisent de le cacher aux clients mécontents.
- **Données personnelles** : un numéro n’est enregistré que si le client coche la case de consentement. Si un client demande la suppression de ses données, supprimez sa ligne dans l’onglet « Réponses ».
- **Le Sheet est la référence** : vous pouvez trier, filtrer ou exporter les avis directement dans Google Sheets.
