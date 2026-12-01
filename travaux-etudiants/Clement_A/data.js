/* ==========================================================
   BRICKRADAR — données
   ⚠ Les prix ci-dessous sont des PRIX D'EXEMPLE (démo).
   Pour les mettre à jour : modifie les nombres dans SETS,
   puis change DATA_INFO.updated. null = indisponible.
   ========================================================== */

const DATA_INFO = {
  demo: true,
  updated: "28/11/2026"
};

/* Boutiques comparées dans le tableau de prix (neuf) */
const SHOPS = {
  lego:      { name: "LEGO.com",       kind: "Officiel",     note: "Points VIP, cadeaux à l'achat, nouveautés en exclusivité.",
               url: q => `https://www.lego.com/fr-fr/search?q=${q}` },
  amazon:    { name: "Amazon.fr",      kind: "Marketplace",  note: "Prix très dynamiques, livraison rapide avec Prime. Vérifie que le vendeur est Amazon.",
               url: q => `https://www.amazon.fr/s?k=LEGO+${q}` },
  fnac:      { name: "Fnac",           kind: "Enseigne",     note: "Souvent des remises pour les adhérents, retrait en magasin.",
               url: q => `https://www.fnac.com/SearchResult/ResultList.aspx?Search=lego+${q}` },
  cdiscount: { name: "Cdiscount",      kind: "Marketplace",  note: "Mélange de vendeur direct et de partenaires : compare les vendeurs.",
               url: q => `https://www.cdiscount.com/search/10/lego+${q}.html` },
  leclerc:   { name: "E.Leclerc",      kind: "Grande distrib.", note: "Prix et stocks variables selon le magasin, drive possible.",
               url: q => `https://www.e.leclerc/recherche?q=lego%20${q}` },
  carrefour: { name: "Carrefour",      kind: "Grande distrib.", note: "Cagnottage fidélité et grosses opérations ponctuelles sur le jouet.",
               url: q => `https://www.carrefour.fr/s?q=lego+${q}` },
  auchan:    { name: "Auchan",         kind: "Grande distrib.", note: "Offres régulières en catalogue, retrait drive.",
               url: q => `https://www.auchan.fr/recherche?text=lego+${q}` },
  smyths:    { name: "Smyths Toys",    kind: "Spécialiste",  note: "Gros rayon LEGO, click & collect en magasin.",
               url: q => `https://www.smythstoys.com/fr/fr-fr/search/?text=lego+${q}` },
  joueclub:  { name: "JouéClub",       kind: "Spécialiste",  note: "Réseau de magasins : les prix peuvent différer en boutique.",
               url: q => `https://www.joueclub.fr/catalogsearch/result/?q=lego+${q}` }
};

/* Autres endroits utiles (affichés sur la page Boutiques) */
const EXTRA_LINKS = [
  { name: "Idealo",     kind: "Comparateur", note: "Comparateur de prix généraliste avec historique.",   url: q => `https://www.idealo.fr/prechcat.html?q=lego+${q}` },
  { name: "Dealabs",    kind: "Bons plans",  note: "Communauté qui remonte les promos LEGO en temps réel.", url: q => `https://www.dealabs.com/search?q=lego+${q}` },
  { name: "BrickLink",  kind: "Occasion / pièces", note: "Référence mondiale pour sets d'occasion et pièces détachées.", url: q => `https://www.bricklink.com/v2/search.page?q=${q}` },
  { name: "eBay",       kind: "Occasion",    note: "Sets neufs scellés et d'occasion, enchères.",           url: q => `https://www.ebay.fr/sch/i.html?_nkw=lego+${q}` },
  { name: "Vinted",     kind: "Occasion",    note: "Sets d'occasion entre particuliers.",                    url: q => `https://www.vinted.fr/catalog?search_text=lego%20${q}` },
  { name: "Leboncoin",  kind: "Occasion",    note: "Petites annonces, remise en main propre.",               url: q => `https://www.leboncoin.fr/recherche?text=lego%20${q}` },
  { name: "Rakuten",    kind: "Marketplace", note: "Neuf et occasion, cashback possible.",                   url: q => `https://fr.shopping.rakuten.com/search/lego+${q}` }
];

/* Sources d'images (essayées dans l'ordre ; si aucune ne charge,
   la carte affiche un motif de briques à la place).
   Pour héberger tes propres images : ajoute un champ img:"images/75192.jpg" à un set. */
const IMG_SOURCES = [
  id => `https://cdn.rebrickable.com/media/sets/${id}-1.jpg`,
  id => `https://images.brickset.com/sets/images/${id}-1.jpg`
];

/* Couleur d'ambiance par gamme */
const THEMES = {
  "UCS":         "#ffd500",
  "Vaisseaux":   "#0055bf",
  "Droïdes":     "#d01012",
  "Casques":     "#237841",
  "Scènes":      "#ff7a00"
};

/* Catalogue LEGO® Star Wars — prix public indicatif (rrp) en €, pièces, prix d'EXEMPLE par boutique.
   "theme" = gamme (UCS, Vaisseaux, Droïdes, Casques, Scènes). */
const SETS = [
  { id:"75192", name:"Faucon Millenium (UCS)",               theme:"UCS",       pieces:7541, rrp:849.99,
    p:{ lego:849.99, amazon:699.00, fnac:799.99, cdiscount:729.90, leclerc:679.99, carrefour:null,   auchan:759.00, smyths:799.99, joueclub:749.99 } },
  { id:"75313", name:"AT-AT (UCS)",                          theme:"UCS",       pieces:6785, rrp:849.99,
    p:{ lego:849.99, amazon:689.00, fnac:779.99, cdiscount:719.90, leclerc:669.99, carrefour:null,   auchan:749.00, smyths:779.99, joueclub:739.99 } },
  { id:"75252", name:"Destroyer Impérial (UCS)",             theme:"UCS",       pieces:4784, rrp:699.99,
    p:{ lego:699.99, amazon:579.00, fnac:639.99, cdiscount:599.90, leclerc:559.99, carrefour:619.99, auchan:null,   smyths:649.99, joueclub:629.99 } },
  { id:"75367", name:"Croiseur d'attaque Venator (UCS)",     theme:"UCS",       pieces:5374, rrp:649.99,
    p:{ lego:649.99, amazon:539.00, fnac:589.99, cdiscount:559.90, leclerc:null,   carrefour:569.99, auchan:579.00, smyths:599.99, joueclub:574.99 } },
  { id:"75331", name:"The Razor Crest (UCS)",                theme:"UCS",       pieces:6187, rrp:599.99,
    p:{ lego:599.99, amazon:489.00, fnac:539.99, cdiscount:509.90, leclerc:474.99, carrefour:499.99, auchan:519.00, smyths:null,   joueclub:529.99 } },
  { id:"75309", name:"Canonnière de la République (UCS)",    theme:"UCS",       pieces:3292, rrp:349.99,
    p:{ lego:349.99, amazon:289.90, fnac:309.99, cdiscount:299.00, leclerc:279.99, carrefour:299.99, auchan:304.99, smyths:null,   joueclub:314.99 } },
  { id:"75355", name:"Chasseur X-wing (UCS)",                theme:"UCS",       pieces:1949, rrp:239.99,
    p:{ lego:239.99, amazon:199.90, fnac:214.99, cdiscount:204.90, leclerc:189.99, carrefour:199.99, auchan:null,   smyths:219.99, joueclub:209.99 } },
  { id:"75341", name:"Landspeeder de Luke Skywalker (UCS)",  theme:"UCS",       pieces:1890, rrp:199.99,
    p:{ lego:199.99, amazon:164.90, fnac:179.99, cdiscount:169.00, leclerc:159.99, carrefour:null,   auchan:172.99, smyths:179.99, joueclub:174.99 } },
  { id:"75375", name:"Faucon Millenium",                     theme:"Vaisseaux", pieces:921,  rrp:169.99,
    p:{ lego:169.99, amazon:139.90, fnac:149.99, cdiscount:144.50, leclerc:134.99, carrefour:139.99, auchan:null,   smyths:149.99, joueclub:152.99 } },
  { id:"75382", name:"TIE Interceptor",                      theme:"Vaisseaux", pieces:1931, rrp:249.99,
    p:{ lego:249.99, amazon:204.90, fnac:224.99, cdiscount:214.00, leclerc:199.99, carrefour:209.99, auchan:219.99, smyths:null,   joueclub:224.00 } },
  { id:"75308", name:"R2-D2 (grand modèle)",                 theme:"Droïdes",   pieces:2314, rrp:199.99,
    p:{ lego:199.99, amazon:159.99, fnac:179.99, cdiscount:169.90, leclerc:154.99, carrefour:164.99, auchan:169.99, smyths:null,   joueclub:174.99 } },
  { id:"75379", name:"R2-D2",                                theme:"Droïdes",   pieces:1050, rrp:99.99,
    p:{ lego:99.99,  amazon:79.90,  fnac:89.99,  cdiscount:84.50,  leclerc:77.99,  carrefour:82.99,  auchan:null,   smyths:89.99,  joueclub:87.99 } },
  { id:"75349", name:"Casque du Capitaine Rex",              theme:"Casques",   pieces:854,  rrp:69.99,
    p:{ lego:69.99,  amazon:54.90,  fnac:62.99,  cdiscount:57.90,  leclerc:52.99,  carrefour:56.99,  auchan:59.99,  smyths:62.99,  joueclub:null } },
  { id:"75328", name:"Casque du Mandalorien",                theme:"Casques",   pieces:584,  rrp:69.99,
    p:{ lego:69.99,  amazon:55.99,  fnac:63.99,  cdiscount:58.50,  leclerc:null,   carrefour:57.99,  auchan:59.99,  smyths:62.99,  joueclub:61.99 } },
  { id:"75327", name:"Casque de Luke Skywalker (Red Five)",  theme:"Casques",   pieces:675,  rrp:69.99,
    p:{ lego:69.99,  amazon:56.90,  fnac:62.99,  cdiscount:58.90,  leclerc:53.99,  carrefour:57.99,  auchan:null,   smyths:62.99,  joueclub:60.99 } },
  { id:"75290", name:"Cantina de Mos Eisley",                theme:"Scènes",    pieces:3187, rrp:349.99,
    p:{ lego:349.99, amazon:289.00, fnac:314.99, cdiscount:299.90, leclerc:279.99, carrefour:null,   auchan:304.99, smyths:319.99, joueclub:309.99 } }
];
