# Mia Thé & Jardin : menu numérique et avis clients

Site statique hébergé gratuitement par GitHub Pages.

| Page | Adresse |
|---|---|
| Menu (QR des tables) | https://youssefsassa.github.io/mia-the-jardin/ |
| Formulaire d’avis | https://youssefsassa.github.io/mia-the-jardin/avis/ |
| Espace gérant (PIN) | https://youssefsassa.github.io/mia-the-jardin/avis/admin.html |

## Mettre le site en ligne (une seule fois)
1. **Settings → General → Danger Zone → Change visibility → Public.** GitHub Pages gratuit ne fonctionne qu’avec un dépôt public. Le code devient visible, mais pas les avis ni les numéros des clients : ils restent dans le Google Sheet privé du café.
2. **Settings → Pages** : *Source* « Deploy from a branch », branche **main**, dossier **/ (root)**, puis **Save**.
3. Après une à deux minutes, les adresses ci-dessus fonctionnent.

## Modifier le menu
Les plats et les prix sont dans `outils/menu/menu_data.py`. Après modification :
```bash
python3 outils/menu/build.py
```
Cela régénère `index.html` (le menu). Ne modifiez pas `index.html` à la main.

QR code du menu, une fois le site en ligne :
```bash
python3 outils/menu/make_qr.py https://youssefsassa.github.io/mia-the-jardin/
```
(nécessite `pip install segno`)

## Avis clients
Tout se règle depuis l’espace gérant (textes, couleurs, logo, lien Google, alertes, QR codes par table). Pour brancher le Google Sheet qui enregistre les avis et envoie les alertes, suivez [INSTALLATION.md](INSTALLATION.md). Tant que ce n’est pas fait, le formulaire fonctionne en **mode démo** (PIN `1234`, rien n’est envoyé).

## Organisation
```
index.html          le menu (généré)
avis/               formulaire client, espace gérant
apps-script/        serveur Google Apps Script (à copier dans Google)
outils/menu/        contenu du menu et générateur
```
