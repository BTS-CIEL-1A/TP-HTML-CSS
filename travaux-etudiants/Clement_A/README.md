# BrickRadar — comparateur de prix LEGO® Star Wars

Site 100 % statique (HTML/CSS/JS), aucune dépendance à installer.

## Lancer
Ouvre `index.html` dans ton navigateur, ou héberge le dossier tel quel (GitHub Pages, Netlify, OVH…).

## Pages
- `index.html` : accueil, recherche, meilleures remises
- `comparateur.html` : catalogue filtrable + détail des offres par boutique
- `boutiques.html` : enseignes comparées, comparateurs et occasion
- `conseils.html` : calculateur prix/pièce, bons réflexes, bonnes périodes

## Modifier les données
Tout est dans `data.js` :
- `SETS` : ajoute un set (id, nom, gamme (UCS, Vaisseaux, Droïdes, Casques, Scènes), pièces, prix public `rrp`, prix par boutique `p`, `null` si indisponible)
- `SHOPS` : ajoute une boutique (nom, type, note, fonction d'URL de recherche) puis ajoute sa clé dans les `p` des sets
- `DATA_INFO` : passe `demo` à `false` quand tes prix sont réels (retire le bandeau jaune) et mets à jour la date

⚠ Les prix fournis sont des **exemples fictifs**. Un site statique ne peut pas lire les prix en direct :
pour des prix automatiques, il faut un script (ou une API) qui met à jour `data.js` régulièrement,
en respectant les conditions d'utilisation de chaque site.
