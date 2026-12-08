# Contenu de la carte Mia Thé & Jardin.
# Source : PDF de la carte Heyzine (17f1e3909e), version du 2 juin 2026.
# Transcrit tel quel. Seules les majuscules ont été remises en casse normale
# (l'affichage les remet en capitales). Un retour à la ligne entre deux
# ingrédients est rendu par « · ».

CUISINE = [
    {"id": "petit-dejeuner", "nav": "Petit déjeuner", "title": "Petit déjeuner",
     "note": "De 7h à 11h en semaine / de 7h à 12h le week-end",
     "items": [
        ("Marocain", 45, "Thé marocain · jus d’orange frais · meloui · harcha · beghrir · miel · confiture et beurre"),
        ("Continental", 55, "Boisson chaude · jus d’orange frais · assortiment de viennoiseries et pain · miel · confiture et beurre"),
        ("Le Jardin", 85, "Jus détox · toast à l’avocat sur pain au levain avec œufs durs · parfait de yaourt aux fruits et granola"),
        ("Brunch à la Mia", 95, "Boisson chaude · jus d’orange frais · œufs brouillés à la crème · salade verte du jardin · pommes de terre rôties · crêpe au Nutella · salade de fruits · panier de pain · miel · beurre et confiture"),
     ]},
    {"id": "salades", "nav": "Salades", "title": "Les salades", "items": [
        ("La Parisienne", 65, "Mesclun · fromage bleu émietté · tranches de pomme · tomates cerises · rubans de concombre · graines torréfiées · vinaigrette miel-moutarde"),
        ("La Quinoa", 85, "Crevettes aux agrumes · avocat · vinaigrette au citron confit · amandes grillées · menthe fraîche"),
        ("La Burratina", 95, "Tomates cerises gorgées de soleil · roquette sauvage · pesto de basilic · huile d’olive sicilienne · fleur de sel"),
    ]},
    {"id": "sandwichs", "nav": "Sandwichs", "title": "Les sandwichs", "items": [
        ("La Bruschetta", 55, "Ricotta · tomates cerises rôties · réduction balsamique · pignons de pin · salade de roquette"),
        ("Le Mazagan", 65, "Mousse de thon · avocat · tomate · servi avec salade verte et frites"),
        ("Le Safran", 75, "Poulet grillé · aïoli au safran · gouda · avocat · laitue · servi avec frites"),
        ("Le Médina", 85, "Kefta de bœuf épicée · crème de harissa à la rose · oignons caramélisés · tomate · servi avec frites"),
    ]},
    {"id": "crepes", "nav": "Crêpes", "title": "Crêpes", "items": [
        ("Crêpe gourmande", 45, "Crêpe au Nutella · banane · noisettes concassées · coulis mangue & fruits rouges · fruits des bois"),
        ("Crêpe Lotus Bliss", 55, "Pâte à tartiner Lotus Biscoff · crème pâtissière · crumble · filet de caramel"),
        ("Crêpe forestière", 85, "Poulet sauté · sauce crémeuse aux champignons · thym frais · fromage fondant"),
    ]},
    {"id": "douceurs", "nav": "Douceurs", "title": "Douceurs de Mia", "items": [
        ("Pastilla à la crème", 55, "Feuilles croustillantes · crème à la fleur d’oranger · pommes caramélisées"),
        ("Cheesecake mangue", 75, "Fromage à la crème onctueux, confit de mangue Alphonso, base biscuitée"),
        ("Caramalia", 85, "Caramel salé, mousse au chocolat au lait onctueuse, praliné noisette"),
        ("Création du jour", 95, "Inspiration saisonnière entre pâtisserie marocaine et française"),
     ],
     "sub": {"title": "Glaces maison", "items": [
        ("Vanille bourbon · Chocolat noir · Fraise des bois", 20, "1 boule"),
        ("Pistache sicilienne", 30, "1 boule"),
     ]},
     "footnote": ["Les créations quotidiennes de notre chef pâtissier vous attendent", "merci de visiter notre vitrine sucrée"]},
]

BOISSONS = [
    {"id": "espresso-bar", "nav": "Espresso bar", "title": "Espresso bar", "items": [
        ("Espresso", 22, ""), ("Cappuccino", 27, ""), ("Cortado", 27, ""),
        ("Latte", 27, ""), ("Mochaccino", 29, ""),
    ]},
    {"id": "boissons-chaudes", "nav": "Boissons chaudes", "title": "Boissons chaudes signature", "items": [
        ("Matcha latte", 35, ""), ("Latte rose", 35, ""),
        ("Chocolat chaud traditionnel", 35, ""), ("Latte espagnol", 39, ""),
        ("Latte avoine/amande/coco", 40, ""),
        ("Affogato", 45, "(espresso · glace vanille · brownie)"),
    ]},
    {"id": "thes", "nav": "Thés & infusions", "title": "Thés & infusions", "items": [
        ("Thés & infusions", 29, ""),
        ("Infusions", 35, "(veuillez demander notre sélection)"),
    ]},
    {"id": "glaces", "nav": "Thés & cafés glacés", "title": "Thés glacés & cafés glacés", "items": [
        ("Thé glacé hibiscus & perles de mangue", 35, ""),
        ("Thé glacé fruits rouges", 35, ""), ("Matcha glacé", 39, ""),
        ("Latte espagnol glacé", 39, ""),
    ]},
    {"id": "cocktails", "nav": "Cocktails", "title": "Cocktails signature", "items": [
        ("Citrus Fizz", 35, "Sirop de sureau · jus de citron vert · fruits frais"),
        ("Red Wave", 35, "Thé hibiscus · mûre · jus de citron · vanille · eau pétillante"),
        ("Detox", 40, "Pomme verte · concombre · céleri · gingembre · citron"),
        ("Boost Immunity", 45, "Carotte · betterave · ananas · gingembre · cannelle"),
        ("Summer Refresh", 45, "Fruit de la passion · citron · vanille · soda"),
    ]},
    {"id": "mia-blends", "nav": "Mia blends", "title": "Mia blends", "items": [
        ("Milkshake vanille coco", 35, ""), ("Milkshake fraise basilic", 40, ""),
        ("Smoothie avocat noir", 45, ""), ("Smoothie chocolat mangue", 45, ""),
    ]},
    {"id": "eaux-sodas", "nav": "Eaux & sodas", "title": "Eaux & sodas", "items": [
        ("Sidi Ali 50cl", 15, ""), ("Oulmes 50cl", 19, ""), ("Coca Cola", 29, ""),
        ("Coca Cola Zero", 29, ""), ("Sprite", 29, ""), ("Ginger Ale", 29, ""),
        ("Red Bull", 45, ""),
    ]},
]

INFO = {
    "name": "Mia Thé & Jardin",
    "tagline": "La Carte du Jardin",
    "phones": ["06 62 271 889", "05 23 390 397"],
    "address": "Place Nour El Kamar, Route De Casablanca, El Jadida 24000 - Maroc",
    "social": "Mia Thé & Jardin",
}
