const TYPES = {
    Plante: { symbole: "🌿", couleur: "#4ade80" },
    Feu: { symbole: "🔥", couleur: "#fb923c" },
    Eau: { symbole: "💧", couleur: "#38bdf8" },
    Insecte: { symbole: "🍃", couleur: "#a3e635" },
    "Fée": { symbole: "✦", couleur: "#f9a8d4" },
    Normal: { symbole: "●", couleur: "#e2e8f0" },
    Spectre: { symbole: "◌", couleur: "#c4b5fd" },
    Poison: { symbole: "☣", couleur: "#bef264" },
    Sol: { symbole: "▣", couleur: "#d97706" },
    Combat: { symbole: "✦", couleur: "#f87171" },
    "Électrik": { symbole: "⚡", couleur: "#facc15" },
    Roche: { symbole: "◆", couleur: "#a8a29e" },
    Dragon: { symbole: "✧", couleur: "#818cf8" },
    "Ténèbres": { symbole: "☾", couleur: "#94a3b8" },
    Psy: { symbole: "◎", couleur: "#e879f9" },
    Vol: { symbole: "➤", couleur: "#93c5fd" },
    Glace: { symbole: "❄", couleur: "#67e8f9" },
    Acier: { symbole: "⚙", couleur: "#cbd5e1" }
};

const RARETES = {
    commune: { label: "Commune", couleur: "#94a3b8", prixVente: 6 },
    "peu-commune": { label: "Peu commune", couleur: "#4ade80", prixVente: 15 },
    rare: { label: "Rare", couleur: "#38bdf8", prixVente: 36 },
    epique: { label: "Épique", couleur: "#c084fc", prixVente: 84 },
    legendaire: { label: "Légendaire", couleur: "#f5c16c", prixVente: 180 }
};

const ORDRE_RARETES = ["commune", "peu-commune", "rare", "epique", "legendaire"];
const OUVERTURES_PAR_MISSION = 3;
const RECOMPENSES_BOOSTERS_PAR_JOUR = 2;
const PARTIES_JEU_PAR_JOUR = 5;
const PAIRES_MEMOIRE = 8;
const DUREE_PARTIE_MEMOIRE = 60;
const RECOMPENSE_MAX_PAR_PAIRE = 50;
const ECHANGES_PAR_RARETE_PAR_JOUR = 5;
const ENERGIE_MAX_AVENTURE = 100;
const ENERGIE_REGEN_AVENTURE = 10;
const DUREE_REGEN_AVENTURE = 30 * 60 * 1000;
const ZONES_INITIAL_AVENTURE = [
    { id: "sentier", nom: "Sentier herbu", carteId: "chenipan", cout: 10, force: 2, pieces: 35, energie: 3, symbole: "🌿" },
    { id: "rivage", nom: "Rivage calme", carteId: "magicarpe", cout: 12, force: 3, pieces: 55, energie: 4, symbole: "🌊" },
    { id: "grotte", nom: "Grotte des ombres", carteId: "fantominus", cout: 15, force: 4, pieces: 80, energie: 5, symbole: "◌" },
    { id: "cratere", nom: "Cratère ardent", carteId: "reptincel", cout: 18, force: 5, pieces: 110, energie: 6, symbole: "🔥" },
    { id: "pic", nom: "Pic électrique", carteId: "pikachu", cout: 22, force: 7, pieces: 150, energie: 8, symbole: "⚡" },
    { id: "temple", nom: "Temple antique", carteId: "gardevoir", cout: 25, force: 8, pieces: 190, energie: 10, symbole: "✦" },
    { id: "sommet", nom: "Sommet des dragons", carteId: "dracaufeu", cout: 30, force: 10, pieces: 260, energie: 12, symbole: "🐉" },
    { id: "couronne", nom: "Couronne légendaire", carteId: "mewtwo", cout: 35, force: 12, pieces: 350, energie: 15, symbole: "★" }
];
const DUREE_REVELATION_RARETE = {
    commune: 520,
    "peu-commune": 680,
    rare: 820,
    epique: 1020,
    legendaire: 1260
};
const CONFETTIS_PAR_RARETE = {
    commune: 10,
    "peu-commune": 16,
    rare: 24,
    epique: 36,
    legendaire: 52
};
const RECOMPENSES_POKEDEX = {
    commune: 100,
    "peu-commune": 200,
    rare: 400,
    epique: 700,
    legendaire: 1000
};
const XP_NIVEAU_INITIAL = 100;
const XP_AUGMENTATION_PAR_NIVEAU = 25;
const NIVEAU_MAX = 50;
const XP_MAX = (NIVEAU_MAX - 1) * XP_NIVEAU_INITIAL
    + XP_AUGMENTATION_PAR_NIVEAU * (NIVEAU_MAX - 1) * (NIVEAU_MAX - 2) / 2;
const PIECES_PAR_NIVEAU = 25;
const NIVEAUX_AMELIORATION_MAX = 4;
const COUTS_STATS = [5, 10, 18, 30];
const BONUS_STATS = [0, 2, 4, 6, 8];
const COUTS_ESSENCES_ATTAQUES = [
    { max: 40, couts: [5, 10] },
    { max: 70, couts: [8, 16] },
    { max: 100, couts: [12, 24] },
    { max: 150, couts: [18, 36] },
    { max: Infinity, couts: [25, 50] }
];
const ATTAQUES_PAR_TYPE = {
    Plante: [
        { id: "fouet-lianes", nom: "Fouet Lianes", puissance: 45, categorie: "physique", effet: "Frappe avec des lianes souples." },
        { id: "tranch-herbe", nom: "Tranch’Herbe", puissance: 55, categorie: "physique", effet: "Lance des feuilles tranchantes." },
        { id: "eco-sphere", nom: "Éco-Sphère", puissance: 90, categorie: "speciale", effet: "Projette une sphère d’énergie végétale." }
    ],
    Feu: [
        { id: "flammeche", nom: "Flammèche", puissance: 40, categorie: "speciale", effet: "Envoie de petites flammes." },
        { id: "roue-de-feu", nom: "Roue de Feu", puissance: 60, categorie: "physique", effet: "S’entoure de flammes et percute la cible." },
        { id: "lance-flammes", nom: "Lance-Flammes", puissance: 90, categorie: "speciale", effet: "Déchaîne un puissant jet de flammes." }
    ],
    Eau: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "vibraqua", nom: "Vibraqua", puissance: 60, categorie: "speciale", effet: "Envoie une vague d’eau vibrante." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    Insecte: [
        { id: "piqûre", nom: "Piqûre", puissance: 60, categorie: "physique", effet: "Pique rapidement la cible." },
        { id: "bourdon", nom: "Bourdon", puissance: 90, categorie: "speciale", effet: "Produit une onde sonore insectoïde." },
        { id: "plaie-croix", nom: "Plaie-Croix", puissance: 80, categorie: "physique", effet: "Entaille la cible en formant une croix." }
    ],
    "Fée": [
        { id: "voix-enjoleuse", nom: "Voix Enjôleuse", puissance: 40, categorie: "speciale", effet: "Une voix magique inflige des dégâts." },
        { id: "eclat-magique", nom: "Éclat Magique", puissance: 80, categorie: "speciale", effet: "Libère une énergie féerique." },
        { id: "pouvoir-lunaire", nom: "Pouvoir Lunaire", puissance: 95, categorie: "speciale", effet: "Concentre la puissance de la lune." }
    ],
    Normal: [
        { id: "charge", nom: "Charge", puissance: 40, categorie: "physique", effet: "Percute la cible." },
        { id: "vive-attaque", nom: "Vive-Attaque", puissance: 40, categorie: "physique", effet: "Frappe rapidement." },
        { id: "ultralaser", nom: "Ultralaser", puissance: 150, categorie: "speciale", effet: "Déchaîne un rayon d’énergie massif." }
    ],
    Spectre: [
        { id: "ombre-portee", nom: "Ombre Portée", puissance: 40, categorie: "physique", effet: "Attaque depuis l’ombre." },
        { id: "ball-ombre", nom: "Ball’Ombre", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie spectrale." },
        { id: "revenant", nom: "Revenant", puissance: 120, categorie: "physique", effet: "Disparaît puis frappe depuis l’ombre." }
    ],
    Poison: [
        { id: "dard-venin", nom: "Dard-Venin", puissance: 15, categorie: "physique", effet: "Pique avec un dard empoisonné." },
        { id: "direct-toxik", nom: "Direct Toxik", puissance: 80, categorie: "physique", effet: "Frappe avec un membre chargé de poison." },
        { id: "bomb-beurk", nom: "Bomb-Beurk", puissance: 90, categorie: "speciale", effet: "Lance une matière toxique." }
    ],
    Sol: [
        { id: "tir-de-boue", nom: "Tir de Boue", puissance: 55, categorie: "speciale", effet: "Projette de la boue sur la cible." },
        { id: "tomberoche", nom: "Tomberoche", puissance: 60, categorie: "physique", effet: "Fait s’écrouler des rochers." },
        { id: "seisme", nom: "Séisme", puissance: 100, categorie: "physique", effet: "Fait trembler le terrain." }
    ],
    Combat: [
        { id: "poing-karate", nom: "Poing-Karaté", puissance: 50, categorie: "physique", effet: "Un coup de poing précis." },
        { id: "double-pied", nom: "Double Pied", puissance: 30, categorie: "physique", effet: "Frappe deux fois." },
        { id: "close-combat", nom: "Close Combat", puissance: 120, categorie: "physique", effet: "Enchaîne des coups rapprochés." }
    ],
    "Électrik": [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "poing-eclair", nom: "Poing-Éclair", puissance: 75, categorie: "physique", effet: "Frappe avec un poing électrique." },
        { id: "tonnerre", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." }
    ],
    Roche: [
        { id: "jet-pierres", nom: "Jet-Pierres", puissance: 50, categorie: "physique", effet: "Lance des pierres sur la cible." },
        { id: "eboulement", nom: "Éboulement", puissance: 75, categorie: "physique", effet: "Fait tomber des rochers." },
        { id: "lame-de-roc", nom: "Lame de Roc", puissance: 100, categorie: "physique", effet: "Fait surgir des lames rocheuses." }
    ],
    Dragon: [
        { id: "draco-souffle", nom: "Draco-Souffle", puissance: 60, categorie: "speciale", effet: "Souffle une énergie draconique." },
        { id: "draco-griffe", nom: "Draco-Griffe", puissance: 80, categorie: "physique", effet: "Entaille avec des griffes draconiques." },
        { id: "draco-meteor", nom: "Draco-Météore", puissance: 130, categorie: "speciale", effet: "Fait pleuvoir des météores draconiques." }
    ],
    "Ténèbres": [
        { id: "morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord avec une énergie sombre." },
        { id: "tricherie", nom: "Tricherie", puissance: 95, categorie: "physique", effet: "Retourne la force adverse contre elle." },
        { id: "vibrobscur", nom: "Vibrobscur", puissance: 80, categorie: "speciale", effet: "Envoie une onde ténébreuse." }
    ],
    Psy: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." },
        { id: "prescience", nom: "Prescience", puissance: 120, categorie: "speciale", effet: "Déclenche une attaque psychique différée." }
    ],
    Vol: [
        { id: "picpic", nom: "Picpic", puissance: 35, categorie: "physique", effet: "Pique avec le bec." },
        { id: "tranchair", nom: "Tranch’Air", puissance: 60, categorie: "speciale", effet: "Envoie des lames d’air." },
        { id: "rapace", nom: "Rapace", puissance: 120, categorie: "physique", effet: "Plonge sur la cible à grande vitesse." }
    ],
    Glace: [
        { id: "poudreuse", nom: "Poudreuse", puissance: 40, categorie: "speciale", effet: "Envoie une rafale de neige." },
        { id: "laser-glace", nom: "Laser Glace", puissance: 90, categorie: "speciale", effet: "Projette un rayon glacé." },
        { id: "blizzard", nom: "Blizzard", puissance: 110, categorie: "speciale", effet: "Déchaîne une violente tempête de neige." }
    ],
    Acier: [
        { id: "griffe-acier", nom: "Griffe Acier", puissance: 50, categorie: "physique", effet: "Frappe avec des griffes métalliques." },
        { id: "tete-de-fer", nom: "Tête de Fer", puissance: 80, categorie: "physique", effet: "Percute avec une tête renforcée." },
        { id: "luminocanon", nom: "Luminocanon", puissance: 80, categorie: "speciale", effet: "Projette un rayon métallique." }
    ]
};


// Banque hors ligne de capacités officielles, organisée par type.
// Les Pokémon déjà présents dans ATTAQUES_PAR_ESPECE gardent leur sélection dédiée.
// Pour les autres, trois capacités adaptées au type sont choisies de façon stable
// à partir de l'identifiant de l'espèce (les doublons gardent donc la même progression).
const BANQUE_ATTAQUES_PAR_TYPE = {
    Plante: [
        { id: "fouet-lianes", nom: "Fouet Lianes", puissance: 45, categorie: "physique", effet: "Frappe avec des lianes souples." },
        { id: "tranch-herbe", nom: "Tranch’Herbe", puissance: 55, categorie: "physique", effet: "Lance des feuilles tranchantes." },
        { id: "megassangsue", nom: "Méga-Sangsue", puissance: 40, categorie: "speciale", effet: "Absorbe une partie de l’énergie de la cible." },
        { id: "balle-graine", nom: "Balle Graine", puissance: 25, categorie: "physique", effet: "Bombarde la cible de graines." },
        { id: "lame-feuille", nom: "Lame-Feuille", puissance: 90, categorie: "physique", effet: "Frappe avec une lame végétale affûtée." },
        { id: "energie-ball", nom: "Énergie Ball", puissance: 90, categorie: "speciale", effet: "Projette une sphère d’énergie végétale." },
        { id: "eco-sphere", nom: "Éco-Sphère", puissance: 90, categorie: "speciale", effet: "Libère une puissante énergie végétale." },
        { id: "lance-soleil", nom: "Lance-Soleil", puissance: 120, categorie: "speciale", effet: "Concentre l’énergie solaire en un rayon puissant." }
    ],
    Feu: [
        { id: "flammeche", nom: "Flammèche", puissance: 40, categorie: "speciale", effet: "Envoie une petite flamme." },
        { id: "roue-de-feu", nom: "Roue de Feu", puissance: 60, categorie: "physique", effet: "S’entoure de flammes et percute la cible." },
        { id: "crocs-feu", nom: "Crocs Feu", puissance: 65, categorie: "physique", effet: "Mord avec des crocs enflammés." },
        { id: "nitrocharge-off", nom: "Nitrocharge", puissance: 50, categorie: "physique", effet: "Percute la cible entouré de flammes." },
        { id: "deflagration", nom: "Déflagration", puissance: 110, categorie: "speciale", effet: "Libère une explosion de flammes." },
        { id: "surchauffe", nom: "Surchauffe", puissance: 130, categorie: "speciale", effet: "Déchaîne une chaleur extrême." },
        { id: "lance-flammes", nom: "Lance-Flammes", puissance: 90, categorie: "speciale", effet: "Déchaîne un puissant jet de flammes." },
        { id: "boutefeu", nom: "Boutefeu", puissance: 120, categorie: "physique", effet: "Charge la cible enveloppé de flammes." }
    ],
    Eau: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "vibraqua", nom: "Vibraqua", puissance: 60, categorie: "speciale", effet: "Envoie une vague d’eau vibrante." },
        { id: "bulle-do", nom: "Bulle d’O", puissance: 40, categorie: "speciale", effet: "Envoie une rafale de bulles." },
        { id: "cascade", nom: "Cascade", puissance: 80, categorie: "physique", effet: "Percute la cible dans un torrent d’eau." },
        { id: "surf", nom: "Surf", puissance: 90, categorie: "speciale", effet: "Submerge la cible sous une grande vague." },
        { id: "aqua-queue", nom: "Aqua-Queue", puissance: 90, categorie: "physique", effet: "Frappe avec une puissante queue d’eau." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." },
        { id: "hydroblast", nom: "Hydroblast", puissance: 150, categorie: "speciale", effet: "Projette un immense jet d’eau." }
    ],
    Insecte: [
        { id: "piqure", nom: "Piqûre", puissance: 60, categorie: "physique", effet: "Pique rapidement la cible." },
        { id: "survinsecte", nom: "Survinsecte", puissance: 50, categorie: "speciale", effet: "Affaiblit la cible avec une nuée d’insectes." },
        { id: "demi-tour", nom: "Demi-Tour", puissance: 70, categorie: "physique", effet: "Frappe puis se replie rapidement." },
        { id: "plaie-croix", nom: "Plaie-Croix", puissance: 80, categorie: "physique", effet: "Entaille la cible en formant une croix." },
        { id: "taillade", nom: "Taillade", puissance: 40, categorie: "physique", effet: "Entaille la cible avec ses membres tranchants." },
        { id: "rayon-signal", nom: "Rayon Signal", puissance: 75, categorie: "speciale", effet: "Projette un rayon d’énergie insectoïde." },
        { id: "bourdon", nom: "Bourdon", puissance: 90, categorie: "speciale", effet: "Produit une puissante onde sonore." },
        { id: "megacorne", nom: "Mégacorne", puissance: 120, categorie: "physique", effet: "Charge avec une corne massive." }
    ],
    "Fée": [
        { id: "voix-enjoleuse", nom: "Voix Enjôleuse", puissance: 40, categorie: "speciale", effet: "Une voix magique inflige des dégâts." },
        { id: "vampibaiser", nom: "Vampibaiser", puissance: 50, categorie: "speciale", effet: "Absorbe une partie de l’énergie adverse." },
        { id: "calinerie", nom: "Câlinerie", puissance: 90, categorie: "physique", effet: "Frappe avec une énergie féerique." },
        { id: "vent-feerique", nom: "Vent Féérique", puissance: 40, categorie: "speciale", effet: "Envoie un souffle enchanté." },
        { id: "eclat-magique", nom: "Éclat Magique", puissance: 80, categorie: "speciale", effet: "Libère une énergie féerique." },
        { id: "explosion-brumeuse", nom: "Explosion Brumeuse", puissance: 100, categorie: "speciale", effet: "Libère une explosion d’énergie féerique." },
        { id: "pouvoir-lunaire", nom: "Pouvoir Lunaire", puissance: 95, categorie: "speciale", effet: "Concentre la puissance de la lune." },
        { id: "eclat-magique-fort", nom: "Éclat Magique", puissance: 80, categorie: "speciale", effet: "Libère une énergie féerique concentrée." }
    ],
    Normal: [
        { id: "charge", nom: "Charge", puissance: 40, categorie: "physique", effet: "Percute la cible." },
        { id: "vive-attaque", nom: "Vive-Attaque", puissance: 40, categorie: "physique", effet: "Frappe rapidement." },
        { id: "coup-d-boule", nom: "Coup d’Boule", puissance: 70, categorie: "physique", effet: "Percute la cible de tout son poids." },
        { id: "vive-attaque-plus", nom: "Météores", puissance: 60, categorie: "speciale", effet: "Envoie des projectiles qui touchent leur cible." },
        { id: "megaphone", nom: "Mégaphone", puissance: 90, categorie: "speciale", effet: "Déclenche une puissante onde sonore." },
        { id: "boutefeu-normal", nom: "Damoclès", puissance: 120, categorie: "physique", effet: "Se jette sur la cible avec force." },
        { id: "ultralaser", nom: "Ultralaser", puissance: 150, categorie: "speciale", effet: "Déchaîne un rayon d’énergie massif." },
        { id: "giga-impact", nom: "Giga Impact", puissance: 150, categorie: "physique", effet: "Charge avec une force considérable." }
    ],
    Spectre: [
        { id: "ombre-portee", nom: "Ombre Portée", puissance: 40, categorie: "physique", effet: "Attaque depuis l’ombre." },
        { id: "lecheouille", nom: "Léchouille", puissance: 30, categorie: "physique", effet: "Attaque la cible avec une langue spectrale." },
        { id: "griffe-ombre", nom: "Griffe Ombre", puissance: 70, categorie: "physique", effet: "Entaille avec une griffe spectrale." },
        { id: "poing-ombre", nom: "Poing Ombre", puissance: 60, categorie: "physique", effet: "Frappe avec un poing spectral." },
        { id: "ball-ombre", nom: "Ball’Ombre", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie spectrale." },
        { id: "revenant", nom: "Revenant", puissance: 90, categorie: "physique", effet: "Disparaît puis frappe depuis l’ombre." },
        { id: "poltergeist", nom: "Hantise", puissance: 90, categorie: "physique", effet: "Frappe la cible depuis le monde spectral." },
        { id: "ball-ombre-forte", nom: "Ball’Ombre", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie spectrale." }
    ],
    Poison: [
        { id: "dard-venin", nom: "Dard-Venin", puissance: 15, categorie: "physique", effet: "Pique avec un dard empoisonné." },
        { id: "acide", nom: "Acide", puissance: 40, categorie: "speciale", effet: "Projette un liquide corrosif." },
        { id: "venoshock", nom: "Choc Venin", puissance: 65, categorie: "speciale", effet: "Frappe avec une onde toxique." },
        { id: "crochet-venin", nom: "Crochet Venin", puissance: 50, categorie: "physique", effet: "Pique avec un appendice empoisonné." },
        { id: "direct-toxik", nom: "Direct Toxik", puissance: 80, categorie: "physique", effet: "Frappe avec un membre chargé de poison." },
        { id: "croix-poison", nom: "Croix Poison", puissance: 70, categorie: "physique", effet: "Entaille avec une lame empoisonnée." },
        { id: "bomb-beurk", nom: "Bomb-Beurk", puissance: 90, categorie: "speciale", effet: "Lance une matière toxique." },
        { id: "detritus", nom: "Détricanon", puissance: 120, categorie: "physique", effet: "Projette un puissant amas toxique." }
    ],
    Sol: [
        { id: "tir-de-boue", nom: "Tir de Boue", puissance: 55, categorie: "speciale", effet: "Projette de la boue sur la cible." },
        { id: "coud-boue", nom: "Coud’Boue", puissance: 20, categorie: "speciale", effet: "Envoie une salve de boue." },
        { id: "tomberoche", nom: "Tomberoche", puissance: 60, categorie: "physique", effet: "Fait s’écrouler des rochers." },
        { id: "drill-run", nom: "Tunnelier", puissance: 80, categorie: "physique", effet: "Frappe en tournoyant comme une foreuse." },
        { id: "telluriforce", nom: "Telluriforce", puissance: 90, categorie: "speciale", effet: "Libère une puissante énergie souterraine." },
        { id: "pietisol", nom: "Piétisol", puissance: 60, categorie: "physique", effet: "Frappe le sol pour créer une onde tellurique." },
        { id: "seisme", nom: "Séisme", puissance: 100, categorie: "physique", effet: "Fait trembler le terrain." },
        { id: "lame-pangeenne", nom: "Lame Pangéenne", puissance: 120, categorie: "physique", effet: "Fait jaillir une puissante lame tellurique." }
    ],
    Combat: [
        { id: "poing-karate", nom: "Poing-Karaté", puissance: 50, categorie: "physique", effet: "Un coup de poing précis." },
        { id: "double-pied", nom: "Double Pied", puissance: 30, categorie: "physique", effet: "Frappe deux fois." },
        { id: "balayage", nom: "Balayage", puissance: 65, categorie: "physique", effet: "Déséquilibre la cible avec un balayage." },
        { id: "onde-vide", nom: "Onde Vide", puissance: 40, categorie: "speciale", effet: "Envoie une onde de combat à distance." },
        { id: "aura-sphere", nom: "Aurasphère", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie de combat." },
        { id: "vampi-poing", nom: "Vampi-Poing", puissance: 75, categorie: "physique", effet: "Frappe et absorbe une partie de l’énergie." },
        { id: "close-combat", nom: "Close Combat", puissance: 120, categorie: "physique", effet: "Enchaîne des coups rapprochés." },
        { id: "exploforce", nom: "Exploforce", puissance: 120, categorie: "speciale", effet: "Libère une puissante énergie de combat." }
    ],
    "Électrik": [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "etincelle", nom: "Étincelle", puissance: 65, categorie: "physique", effet: "Percute la cible avec une décharge." },
        { id: "poing-eclair", nom: "Poing-Éclair", puissance: 75, categorie: "physique", effet: "Frappe avec un poing électrique." },
        { id: "change-eclair", nom: "Change Éclair", puissance: 70, categorie: "speciale", effet: "Frappe avec une décharge rapide." },
        { id: "cage-eclair-frappe", nom: "Électacle", puissance: 120, categorie: "physique", effet: "Charge la cible avec une puissante décharge." },
        { id: "fatal-foudre", nom: "Fatal-Foudre", puissance: 110, categorie: "speciale", effet: "Fait tomber une puissante décharge électrique." },
        { id: "tonnerre", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." },
        { id: "electacle", nom: "Électacle", puissance: 120, categorie: "physique", effet: "Percute la cible enveloppé d’électricité." }
    ],
    Roche: [
        { id: "jet-pierres", nom: "Jet-Pierres", puissance: 50, categorie: "physique", effet: "Lance des pierres sur la cible." },
        { id: "tomberoche-roche", nom: "Tomberoche", puissance: 60, categorie: "physique", effet: "Fait s’écrouler des rochers." },
        { id: "pouvoir-antique", nom: "Pouvoir Antique", puissance: 60, categorie: "speciale", effet: "Attaque avec une énergie venue des temps anciens." },
        { id: "eboulement", nom: "Éboulement", puissance: 75, categorie: "physique", effet: "Fait tomber des rochers sur la cible." },
        { id: "rayon-gemme", nom: "Rayon Gemme", puissance: 80, categorie: "speciale", effet: "Projette un rayon d’énergie minérale." },
        { id: "boule-roc", nom: "Boule Roc", puissance: 25, categorie: "physique", effet: "Bombarde la cible de petits rochers." },
        { id: "lame-de-roc", nom: "Lame de Roc", puissance: 100, categorie: "physique", effet: "Fait surgir des lames rocheuses." },
        { id: "fracass-tete", nom: "Fracass’Tête", puissance: 150, categorie: "physique", effet: "Charge avec une force rocheuse colossale." }
    ],
    Dragon: [
        { id: "draco-rage", nom: "Draco-Rage", puissance: 40, categorie: "speciale", effet: "Libère une énergie draconique." },
        { id: "draco-souffle", nom: "Draco-Souffle", puissance: 60, categorie: "speciale", effet: "Souffle une énergie draconique." },
        { id: "vibrécaille", nom: "Vibrécaille", puissance: 60, categorie: "physique", effet: "Frappe en faisant vibrer ses écailles." },
        { id: "draco-griffe", nom: "Draco-Griffe", puissance: 80, categorie: "physique", effet: "Entaille avec des griffes draconiques." },
        { id: "draco-queue", nom: "Draco-Queue", puissance: 60, categorie: "physique", effet: "Frappe avec une puissante queue." },
        { id: "draco-choc", nom: "Draco-Choc", puissance: 85, categorie: "speciale", effet: "Projette une onde d’énergie draconique." },
        { id: "colere", nom: "Colère", puissance: 120, categorie: "physique", effet: "Déchaîne une série d’attaques draconiques." },
        { id: "draco-meteor", nom: "Draco-Météore", puissance: 130, categorie: "speciale", effet: "Fait pleuvoir des météores draconiques." }
    ],
    "Ténèbres": [
        { id: "poursuite", nom: "Poursuite", puissance: 40, categorie: "physique", effet: "Poursuit la cible pour la frapper." },
        { id: "morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord avec une énergie sombre." },
        { id: "tranche-nuit", nom: "Tranche-Nuit", puissance: 70, categorie: "physique", effet: "Entaille la cible dans l’obscurité." },
        { id: "coup-bas", nom: "Coup Bas", puissance: 70, categorie: "physique", effet: "Frappe par surprise." },
        { id: "vibrobscur", nom: "Vibrobscur", puissance: 80, categorie: "speciale", effet: "Envoie une onde ténébreuse." },
        { id: "machouille", nom: "Mâchouille", puissance: 80, categorie: "physique", effet: "Mord avec une puissante mâchoire." },
        { id: "tricherie", nom: "Tricherie", puissance: 95, categorie: "physique", effet: "Retourne la force adverse contre elle." },
        { id: "centrifugifle", nom: "Centrifugifle", puissance: 120, categorie: "physique", effet: "Frappe avec une série de coups sombres." }
    ],
    Psy: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "extrasenseur", nom: "Extrasenseur", puissance: 80, categorie: "speciale", effet: "Frappe la cible avec une onde psychique." },
        { id: "coupe-psycho", nom: "Coupe Psycho", puissance: 70, categorie: "physique", effet: "Frappe avec une lame d’énergie psychique." },
        { id: "psybeam", nom: "Rafale Psy", puissance: 65, categorie: "speciale", effet: "Envoie un rayon psychique." },
        { id: "psyshock", nom: "Choc Psy", puissance: 80, categorie: "speciale", effet: "Projette une onde psychique concentrée." },
        { id: "zenith-tete", nom: "Psykoud’Boul", puissance: 80, categorie: "physique", effet: "Percute avec une énergie mentale." },
        { id: "prescience", nom: "Prescience", puissance: 120, categorie: "speciale", effet: "Déclenche une attaque psychique différée." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." }
    ],
    Vol: [
        { id: "tornade", nom: "Tornade", puissance: 40, categorie: "speciale", effet: "Crée une petite tornade." },
        { id: "picpic", nom: "Picpic", puissance: 35, categorie: "physique", effet: "Pique avec le bec." },
        { id: "attaque-aile", nom: "Cru-Aile", puissance: 60, categorie: "physique", effet: "Frappe avec ses ailes." },
        { id: "tranchair", nom: "Tranch’Air", puissance: 60, categorie: "speciale", effet: "Envoie des lames d’air." },
        { id: "aeropique", nom: "Aéropique", puissance: 60, categorie: "physique", effet: "Frappe avec une précision remarquable." },
        { id: "bec-vrille", nom: "Bec Vrille", puissance: 80, categorie: "physique", effet: "Perce la cible avec un bec tournoyant." },
        { id: "rapace", nom: "Rapace", puissance: 120, categorie: "physique", effet: "Plonge sur la cible à grande vitesse." },
        { id: "vent-violent", nom: "Vent Violent", puissance: 110, categorie: "speciale", effet: "Déchaîne une violente rafale." }
    ],
    Glace: [
        { id: "poudreuse", nom: "Poudreuse", puissance: 40, categorie: "speciale", effet: "Envoie une rafale de neige." },
        { id: "eclats-glace", nom: "Éclats Glace", puissance: 40, categorie: "physique", effet: "Projette des éclats de glace." },
        { id: "vent-glace", nom: "Vent Glace", puissance: 55, categorie: "speciale", effet: "Envoie un souffle glacé." },
        { id: "avalanche", nom: "Avalanche", puissance: 60, categorie: "physique", effet: "Déclenche une avalanche sur la cible." },
        { id: "crocs-givre", nom: "Crocs Givre", puissance: 65, categorie: "physique", effet: "Mord avec des crocs glacés." },
        { id: "laser-glace", nom: "Laser Glace", puissance: 90, categorie: "speciale", effet: "Projette un rayon glacé." },
        { id: "blizzard", nom: "Blizzard", puissance: 110, categorie: "speciale", effet: "Déchaîne une violente tempête de neige." },
        { id: "chute-glace", nom: "Chute Glace", puissance: 85, categorie: "physique", effet: "Fait tomber un bloc de glace sur la cible." }
    ],
    Acier: [
        { id: "griffe-acier", nom: "Griffe Acier", puissance: 50, categorie: "physique", effet: "Frappe avec des griffes métalliques." },
        { id: "balle-fer", nom: "Balle Fer", puissance: 60, categorie: "physique", effet: "Projette une sphère métallique." },
        { id: "poing-bullet", nom: "Pisto-Poing", puissance: 40, categorie: "physique", effet: "Frappe rapidement avec un poing d’acier." },
        { id: "queue-fer", nom: "Queue de Fer", puissance: 100, categorie: "physique", effet: "Frappe avec une queue durcie comme l’acier." },
        { id: "tete-de-fer", nom: "Tête de Fer", puissance: 80, categorie: "physique", effet: "Percute avec une tête renforcée." },
        { id: "aile-acier", nom: "Aile d’Acier", puissance: 70, categorie: "physique", effet: "Frappe avec des ailes métalliques." },
        { id: "luminocanon", nom: "Luminocanon", puissance: 80, categorie: "speciale", effet: "Projette un rayon métallique." },
        { id: "big-splash-acier", nom: "Métalaser", puissance: 140, categorie: "speciale", effet: "Libère un rayon métallique dévastateur." }
    ]
};

function attaquesGenereesPourEspece(carte) {
    const banque = BANQUE_ATTAQUES_PAR_TYPE[carte.type] || BANQUE_ATTAQUES_PAR_TYPE.Normal;
    const graine = ordreMelange(carte.id);
    const faibles = banque.slice(0, 3);
    const moyennes = banque.slice(3, 6);
    const fortes = banque.slice(6, 8);
    const selection = [
        faibles[graine % faibles.length],
        moyennes[Math.floor(graine / 7) % moyennes.length],
        fortes[Math.floor(graine / 13) % fortes.length]
    ];
    const anciensIds = new Set((ATTAQUES_PAR_TYPE[carte.type] || []).map((attaque) => attaque.id));
    return selection.map((attaque) => ({
        ...attaque,
        id: anciensIds.has(attaque.id) ? attaque.id : carte.id + "-" + attaque.id,
        type: carte.type
    }));
}

// Attaques de soutien : elles sont disponibles hors ligne selon le type du Pokémon.
// Leur amélioration renforce directement leur effet en combat.
const ATTAQUES_SOUTIEN_PAR_TYPE = {
    Plante: { id: "synthese", nom: "Synthèse", puissance: 40, categorie: "soutien", effet: "Restaure une partie des PV du Pokémon.", effetCombat: "soin", valeurEffet: 0.22 },
    Feu: { id: "nitrocharge", nom: "Nitrocharge", puissance: 40, categorie: "soutien", effet: "Augmente temporairement la puissance offensive.", effetCombat: "boost", valeurEffet: 0.15 },
    Eau: { id: "aqua-anneau", nom: "Aqua-Anneau", puissance: 40, categorie: "soutien", effet: "Récupère des PV grâce à un anneau d’eau.", effetCombat: "soin", valeurEffet: 0.18 },
    Insecte: { id: "toile-gluante", nom: "Toile Gluante", puissance: 40, categorie: "soutien", effet: "Ralentit les attaques adverses.", effetCombat: "affaiblir", valeurEffet: 0.20 },
    Normal: { id: "repos", nom: "Repos", puissance: 40, categorie: "soutien", effet: "Restaure une partie des PV.", effetCombat: "soin", valeurEffet: 0.30 },
    Poison: { id: "toxik", nom: "Toxik", puissance: 40, categorie: "soutien", effet: "Empoisonne l’adversaire : il perd des PV à chaque tour.", effetCombat: "poison", valeurEffet: 0.08 },
    Sol: { id: "abri-sol", nom: "Abri", puissance: 40, categorie: "soutien", effet: "Réduit les dégâts de la prochaine riposte.", effetCombat: "bouclier", valeurEffet: 0.40 },
    Fée: { id: "voeu", nom: "Vœu", puissance: 40, categorie: "soutien", effet: "Formule un vœu qui restaure des PV.", effetCombat: "soin", valeurEffet: 0.25 },
    Combat: { id: "gonflette", nom: "Gonflette", puissance: 40, categorie: "soutien", effet: "Augmente temporairement la puissance offensive.", effetCombat: "boost", valeurEffet: 0.18 },
    Électrik: { id: "cage-eclair", nom: "Cage Éclair", puissance: 40, categorie: "soutien", effet: "Paralyse et ralentit les ripostes adverses.", effetCombat: "affaiblir", valeurEffet: 0.25 },
    Roche: { id: "armure", nom: "Armure", puissance: 40, categorie: "soutien", effet: "Renforce la protection contre la prochaine riposte.", effetCombat: "bouclier", valeurEffet: 0.35 },
    Psy: { id: "plenitude", nom: "Plénitude", puissance: 40, categorie: "soutien", effet: "Augmente temporairement la puissance offensive.", effetCombat: "boost", valeurEffet: 0.20 },
    Vol: { id: "atterrissage", nom: "Atterrissage", puissance: 40, categorie: "soutien", effet: "Restaure une partie des PV.", effetCombat: "soin", valeurEffet: 0.22 },
    Glace: { id: "voile-aurore", nom: "Voile Aurore", puissance: 40, categorie: "soutien", effet: "Réduit les dégâts de la prochaine riposte.", effetCombat: "bouclier", valeurEffet: 0.40 },
    Dragon: { id: "danse-draco", nom: "Danse Draco", puissance: 40, categorie: "soutien", effet: "Augmente temporairement la puissance offensive.", effetCombat: "boost", valeurEffet: 0.22 },
    Spectre: { id: "feu-follet", nom: "Feu Follet", puissance: 40, categorie: "soutien", effet: "Affaiblit les attaques physiques adverses.", effetCombat: "affaiblir", valeurEffet: 0.22 },
    Ténèbres: { id: "grimace", nom: "Grimace", puissance: 40, categorie: "soutien", effet: "Ralentit les ripostes adverses.", effetCombat: "affaiblir", valeurEffet: 0.20 },
    Acier: { id: "mur-de-fer", nom: "Mur de Fer", puissance: 40, categorie: "soutien", effet: "Réduit les dégâts de la prochaine riposte.", effetCombat: "bouclier", valeurEffet: 0.45 }
};

// Attaques propres à certaines espèces : ce catalogue est entièrement hors ligne.
// Les autres espèces conservent le catalogue général de leur type jusqu'à son enrichissement.
const ATTAQUES_PAR_ESPECE = {
    bulbizarre: [
        { id: "fouet-lianes", nom: "Fouet Lianes", puissance: 45, categorie: "physique", effet: "Frappe la cible avec ses lianes." },
        { id: "tranch-herbe", nom: "Tranch’Herbe", puissance: 55, categorie: "physique", effet: "Envoie des feuilles tranchantes." },
        { id: "eco-sphere", nom: "Éco-Sphère", puissance: 90, categorie: "speciale", effet: "Projette une sphère d’énergie végétale." }
    ],
    salameche: [
        { id: "flammeche", nom: "Flammèche", puissance: 40, categorie: "speciale", effet: "Envoie une petite flamme." },
        { id: "salameche-griffe", nom: "Griffe", puissance: 40, categorie: "physique", effet: "Frappe avec ses griffes." },
        { id: "lance-flammes", nom: "Lance-Flammes", puissance: 90, categorie: "speciale", effet: "Déchaîne un puissant jet de flammes." }
    ],
    carapuce: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "carapuce-morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord la cible avec force." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    pikachu: [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "pikachu-queue-de-fer", nom: "Queue de Fer", puissance: 100, categorie: "physique", effet: "Frappe avec une queue durcie comme l’acier." },
        { id: "tonnerre", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." }
    ],
    evoli: [
        { id: "evoli-morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord la cible avec force." },
        { id: "evoli-vive-attaque", nom: "Vive-Attaque", puissance: 40, categorie: "physique", effet: "Frappe rapidement avant la riposte." },
        { id: "evoli-dernier-recours", nom: "Dernier Recours", puissance: 140, categorie: "physique", effet: "Lance une attaque très puissante." }
    ],
    dracaufeu: [
        { id: "lance-flammes", nom: "Lance-Flammes", puissance: 90, categorie: "speciale", effet: "Déchaîne un puissant jet de flammes." },
        { id: "dracaufeu-tranche", nom: "Tranche", puissance: 70, categorie: "physique", effet: "Entaille la cible avec ses griffes." },
        { id: "dracaufeu-deflagration", nom: "Déflagration", puissance: 110, categorie: "speciale", effet: "Libère une explosion de flammes." }
    ],
    florizarre: [
        { id: "fouet-lianes", nom: "Fouet Lianes", puissance: 45, categorie: "physique", effet: "Frappe la cible avec ses lianes." },
        { id: "bomb-beurk", nom: "Bomb-Beurk", puissance: 90, categorie: "speciale", effet: "Projette une matière toxique." },
        { id: "florizarre-lance-soleil", nom: "Lance-Soleil", puissance: 120, categorie: "speciale", effet: "Concentre l’énergie solaire en un rayon puissant." }
    ],
    tortank: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "tortank-morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord la cible avec force." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    mewtwo: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "mewtwo-aura-sphere", nom: "Aurasphère", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie qui ne rate pas sa cible dans les jeux Pokémon." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." }
    ],
    mew: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "mew-ancien-pouvoir", nom: "Pouvoir Antique", puissance: 60, categorie: "speciale", effet: "Attaque avec une énergie venue des temps anciens." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." }
    ],
    lucario: [
        { id: "lucario-aura-sphere", nom: "Aurasphère", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie." },
        { id: "lucario-vitesse-extreme", nom: "Vitesse Extrême", puissance: 80, categorie: "physique", effet: "Frappe à une vitesse exceptionnelle." },
        { id: "close-combat", nom: "Close Combat", puissance: 120, categorie: "physique", effet: "Enchaîne des coups rapprochés." }
    ],
    ectoplasma: [
        { id: "ectoplasma-lechouille", nom: "Léchouille", puissance: 30, categorie: "physique", effet: "Attaque la cible avec une langue spectrale." },
        { id: "ball-ombre", nom: "Ball’Ombre", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie spectrale." },
        { id: "bomb-beurk", nom: "Bomb-Beurk", puissance: 90, categorie: "speciale", effet: "Lance une matière toxique." }
    ],
    leviator: [
        { id: "morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord la cible avec force." },
        { id: "leviator-cascade", nom: "Cascade", puissance: 80, categorie: "physique", effet: "Percute la cible dans un torrent d’eau." },
        { id: "ultralaser", nom: "Ultralaser", puissance: 150, categorie: "speciale", effet: "Déchaîne un rayon d’énergie massif." }
    ],
    alakazam: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." },
        { id: "prescience", nom: "Prescience", puissance: 120, categorie: "speciale", effet: "Déclenche une attaque psychique différée." }
    ],
    ronflex: [
        { id: "ronflex-coup-d-boule", nom: "Coup d’Boule", puissance: 70, categorie: "physique", effet: "Percute la cible de tout son poids." },
        { id: "ronflex-seisme", nom: "Séisme", puissance: 100, categorie: "physique", effet: "Fait trembler le terrain." },
        { id: "ronflex-giga-impact", nom: "Giga Impact", puissance: 150, categorie: "physique", effet: "Charge avec une force considérable." }
    ],
    artikodin: [
        { id: "artikodin-vent-glace", nom: "Vent Glace", puissance: 55, categorie: "speciale", effet: "Envoie un souffle glacé." },
        { id: "laser-glace", nom: "Laser Glace", puissance: 90, categorie: "speciale", effet: "Projette un rayon glacé." },
        { id: "blizzard", nom: "Blizzard", puissance: 110, categorie: "speciale", effet: "Déchaîne une violente tempête de neige." }
    ],
    dracolosse: [
        { id: "draco-souffle", nom: "Draco-Souffle", puissance: 60, categorie: "speciale", effet: "Souffle une énergie draconique." },
        { id: "dracolosse-colere", nom: "Colère", puissance: 120, categorie: "physique", effet: "Déchaîne une série d’attaques draconiques." },
        { id: "ultralaser", nom: "Ultralaser", puissance: 150, categorie: "speciale", effet: "Déchaîne un rayon d’énergie massif." }
    ],
    riolu: [
        { id: "riolu-nde-vide", nom: "Onde Vide", puissance: 40, categorie: "speciale", effet: "Envoie une onde de combat à distance." },
        { id: "riolu-poing-karate", nom: "Poing-Karaté", puissance: 50, categorie: "physique", effet: "Porte un coup de poing précis." },
        { id: "riolu-aura-sphere", nom: "Aurasphère", puissance: 80, categorie: "speciale", effet: "Projette une sphère d’énergie." }
    ],
    absol: [
        { id: "absol-tranche-nuit", nom: "Tranche-Nuit", puissance: 70, categorie: "physique", effet: "Entaille la cible avec une attaque sombre." },
        { id: "absol-coupe-psycho", nom: "Coupe Psycho", puissance: 70, categorie: "physique", effet: "Frappe avec une lame d’énergie psychique." },
        { id: "absol-tranche", nom: "Tranche", puissance: 70, categorie: "physique", effet: "Entaille la cible avec précision." }
    ],
    aquali: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "vibraqua", nom: "Vibraqua", puissance: 60, categorie: "speciale", effet: "Envoie une vague d’eau vibrante." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    voltali: [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "voltali-cage-eclair", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." },
        { id: "voltali-fatal-foudre", nom: "Fatal-Foudre", puissance: 110, categorie: "speciale", effet: "Fait tomber une puissante décharge électrique." }
    ],
    pyroli: [
        { id: "flammeche", nom: "Flammèche", puissance: 40, categorie: "speciale", effet: "Envoie une petite flamme." },
        { id: "pyroli-roue-de-feu", nom: "Roue de Feu", puissance: 60, categorie: "physique", effet: "S’entoure de flammes et percute la cible." },
        { id: "pyroli-deflagration", nom: "Déflagration", puissance: 110, categorie: "speciale", effet: "Libère une explosion de flammes." }
    ],
    raichu: [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "poing-eclair", nom: "Poing-Éclair", puissance: 75, categorie: "physique", effet: "Frappe avec un poing électrique." },
        { id: "tonnerre", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." }
    ],
    gardevoir: [
        { id: "choc-mental", nom: "Choc Mental", puissance: 50, categorie: "speciale", effet: "Frappe l’esprit de la cible." },
        { id: "eclat-magique", nom: "Éclat Magique", puissance: 80, categorie: "speciale", effet: "Libère une énergie féerique." },
        { id: "psyko", nom: "Psyko", puissance: 90, categorie: "speciale", effet: "Libère une puissante onde psychique." }
    ],
    jungko: [
        { id: "tranch-herbe", nom: "Tranch’Herbe", puissance: 55, categorie: "physique", effet: "Lance des feuilles tranchantes." },
        { id: "jungko-draco-griffe", nom: "Draco-Griffe", puissance: 80, categorie: "physique", effet: "Entaille avec des griffes draconiques." },
        { id: "jungko-lame-feuille", nom: "Lame-Feuille", puissance: 90, categorie: "physique", effet: "Frappe avec une lame végétale affûtée." }
    ],
    "braségali": [
        { id: "brasegali-flammeche", nom: "Flammèche", puissance: 40, categorie: "speciale", effet: "Envoie une petite flamme." },
        { id: "brasegali-pied-bruleur", nom: "Pied Brûleur", puissance: 85, categorie: "physique", effet: "Frappe avec un coup de pied enflammé." },
        { id: "brasegali-close-combat", nom: "Close Combat", puissance: 120, categorie: "physique", effet: "Enchaîne des coups rapprochés." }
    ],
    laggron: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "seisme", nom: "Séisme", puissance: 100, categorie: "physique", effet: "Fait trembler le terrain." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    tyranocif: [
        { id: "morsure", nom: "Morsure", puissance: 60, categorie: "physique", effet: "Mord la cible avec force." },
        { id: "eboulement", nom: "Éboulement", puissance: 75, categorie: "physique", effet: "Fait tomber des rochers sur la cible." },
        { id: "tyranocif-machouille", nom: "Mâchouille", puissance: 80, categorie: "physique", effet: "Mord avec une puissante mâchoire." }
    ],
    raikou: [
        { id: "eclair", nom: "Éclair", puissance: 40, categorie: "speciale", effet: "Envoie une décharge électrique." },
        { id: "vibrobscur", nom: "Vibrobscur", puissance: 80, categorie: "speciale", effet: "Envoie une onde ténébreuse." },
        { id: "tonnerre", nom: "Tonnerre", puissance: 90, categorie: "speciale", effet: "Foudroie la cible." }
    ],
    suicune: [
        { id: "pistolet-a-o", nom: "Pistolet à O", puissance: 40, categorie: "speciale", effet: "Projette un jet d’eau concentré." },
        { id: "vent-glace", nom: "Vent Glace", puissance: 55, categorie: "speciale", effet: "Envoie un souffle glacé." },
        { id: "hydrocanon", nom: "Hydrocanon", puissance: 110, categorie: "speciale", effet: "Libère un puissant torrent d’eau." }
    ],
    "ho-oh": [
        { id: "hooh-roue-de-feu", nom: "Roue de Feu", puissance: 60, categorie: "physique", effet: "S’entoure de flammes et percute la cible." },
        { id: "hooh-pouvoir-antique", nom: "Pouvoir Antique", puissance: 60, categorie: "speciale", effet: "Attaque avec une énergie venue des temps anciens." },
        { id: "hooh-feu-sacre", nom: "Feu Sacré", puissance: 100, categorie: "physique", effet: "Enveloppe la cible de flammes sacrées." }
    ]
};
const TITRES_PROGRESSION = [
    { niveau: 1, titre: "Novice" },
    { niveau: 5, titre: "Explorateur" },
    { niveau: 10, titre: "Collectionneur" },
    { niveau: 20, titre: "Gardien du Pokédex" },
    { niveau: 30, titre: "Maître collectionneur" },
    { niveau: 40, titre: "Maître d’élite" },
    { niveau: 50, titre: "Légende du Pokédex" }
];
const PAYSAGES_CADRES = [
    "Vallée des aurores",
    "Forêt des lucioles",
    "Lac des étoiles",
    "Îles suspendues",
    "Montagnes opalescentes",
    "Jardin des comètes",
    "Désert des lunes",
    "Cascades cristallines",
    "Plaines célestes",
    "Archipel des nuages",
    "Dôme de givre",
    "Mer des brumes",
    "Sentier des constellations",
    "Canyon d’ambre",
    "Rivière d’émeraude",
    "Pics du crépuscule",
    "Bois des lanternes",
    "Cratère fleuri",
    "Temple des vents",
    "Océan de verre",
    "Falaise des phares",
    "Vallon des cristaux",
    "Prairie des météores",
    "Volcan endormi",
    "Forêt des champignons luminescents",
    "Pont des nuages",
    "Colline des cerfs-volants",
    "Grotte aux reflets",
    "Horizon solaire",
    "Fjord turquoise",
    "Jardin suspendu",
    "Dunes violettes",
    "Cascade arc-en-ciel",
    "Monts enneigés",
    "Rivage des étoiles filantes",
    "Île de jade",
    "Vallée des moulins",
    "Plateau des vents",
    "Baie des coraux",
    "Forêt des géants",
    "Oasis céleste",
    "Falaises de quartz",
    "Lac miroir",
    "Pont du dragon",
    "Montagnes de l’aube",
    "Marais phosphorescent",
    "Jardin des astres",
    "Cap des tempêtes",
    "Sommet de la légende",
    "Couronne des étoiles"
];
const OBJECTIFS_PROGRESSION = [
    { id: "especes-10", titre: "Premières découvertes", mesure: "especes", objectif: 10, xp: 50, pieces: 25 },
    { id: "especes-50", titre: "Collection en expansion", mesure: "especes", objectif: 50, xp: 100, pieces: 50 },
    { id: "especes-150", titre: "Demi-Pokédex", mesure: "especes", objectif: 150, xp: 200, pieces: 100 },
    { id: "boosters-10", titre: "Ouverture en série", mesure: "boosters", objectif: 10, xp: 50, pieces: 25 },
    { id: "boosters-50", titre: "Passion boosters", mesure: "boosters", objectif: 50, xp: 125, pieces: 60 },
    { id: "boosters-100", titre: "Cent boosters", mesure: "boosters", objectif: 100, xp: 250, pieces: 120 },
    { id: "victoires-1", titre: "Première victoire", mesure: "victoires", objectif: 1, xp: 50, pieces: 25 },
    { id: "victoires-10", titre: "Mémoire d’expert", mesure: "victoires", objectif: 10, xp: 150, pieces: 75 },
    { id: "echanges-1", titre: "Premier échange", mesure: "echanges", objectif: 1, xp: 40, pieces: 20 },
    { id: "echanges-10", titre: "Échanges confirmés", mesure: "echanges", objectif: 10, xp: 125, pieces: 60 }
];

function ordreMelange(id) {
    let valeur = 2166136261;
    for (const caractere of id) {
        valeur ^= caractere.charCodeAt(0);
        valeur = Math.imul(valeur, 16777619);
    }
    return valeur >>> 0;
}

const CARTES = [
    ["bulbizarre", 1, "Bulbizarre", "Plante", "commune", "Une graine repose sur son dos et grossit avec lui."],
    ["salameche", 2, "Salamèche", "Feu", "commune", "La flamme de sa queue indique son énergie."],
    ["carapuce", 3, "Carapuce", "Eau", "commune", "Il se cache dans sa carapace dès qu’il hésite."],
    ["chenipan", 4, "Chenipan", "Insecte", "commune", "Il grignote des feuilles plus grandes que lui."],
    ["aspicot", 5, "Aspicot", "Insecte", "commune", "Une petite corne dépasse de son front."],
    ["rondoudou", 6, "Rondoudou", "Fée", "commune", "Sa voix ronde endort toute la pièce."],
    ["miaouss", 7, "Miaouss", "Normal", "commune", "Il collectionne les objets brillants."],
    ["fantominus", 8, "Fantominus", "Spectre", "commune", "Un voile de gaz qui traverse les murs."],
    ["magicarpe", 9, "Magicarpe", "Eau", "commune", "Il bondit hors de l’eau sans raison apparente."],
    ["goupix", 10, "Goupix", "Feu", "commune", "Ses six queues s’agitent quand il est content."],
    ["nosferapti", 11, "Nosferapti", "Poison", "commune", "Il dort le jour, pendu à l’envers."],
    ["sabelette", 12, "Sabelette", "Sol", "commune", "Il s’enfouit dès que le sol vibre."],
    ["togepi", 13, "Togepi", "Fée", "commune", "Une coquille renferme une joie fragile."],
    ["germignon", 14, "Germignon", "Plante", "commune", "Une feuille s’enroule autour de son cou."],
    ["hericendre", 15, "Héricendre", "Feu", "commune", "Les flammes de son dos restent tièdes."],
    ["kaiminus", 16, "Kaiminus", "Eau", "commune", "Sa mâchoire est plus grande que son courage."],
    ["herbizarre", 17, "Herbizarre", "Plante", "peu-commune", "Le bourgeon de son dos commence à fleurir."],
    ["reptincel", 18, "Reptincel", "Feu", "peu-commune", "Il garde le feu serré entre ses griffes."],
    ["carabaffe", 19, "Carabaffe", "Eau", "peu-commune", "Sa carapace porte déjà des entailles de voyage."],
    ["evoli", 20, "Évoli", "Normal", "peu-commune", "Une évolution incertaine, encore toute ouverte."],
    ["melofee", 21, "Mélofée", "Fée", "peu-commune", "On dit que sa danse attire la chance."],
    ["persian", 22, "Persian", "Normal", "peu-commune", "Il marche comme s’il possédait la rue."],
    ["spectrum", 23, "Spectrum", "Spectre", "peu-commune", "Son regard traverse les fenêtres closes."],
    ["nosferalto", 24, "Nosferalto", "Poison", "peu-commune", "Ses ailes battent sans faire de bruit."],
    ["scarabrute", 25, "Scarabrute", "Insecte", "peu-commune", "Deux cornes se croisent au-dessus de sa tête."],
    ["riolu", 26, "Riolu", "Combat", "peu-commune", "Il sent les émotions avant les mots."],
    ["florizarre", 27, "Florizarre", "Plante", "rare", "Un grand jardin tient sur son dos."],
    ["tortank", 28, "Tortank", "Eau", "rare", "Deux canons d’eau sortent de sa carapace."],
    ["pikachu", 29, "Pikachu", "Électrik", "rare", "Ses joues crépitent quand il court."],
    ["aquali", 30, "Aquali", "Eau", "rare", "Une crinière d’eau suit chacun de ses bonds."],
    ["voltali", 31, "Voltali", "Électrik", "rare", "Ses pics lancent des éclats secs."],
    ["pyroli", 32, "Pyroli", "Feu", "rare", "Une crinière de braises entoure son cou."],
    ["feunard", 33, "Feunard", "Feu", "rare", "Neuf queues s’ouvrent comme un éventail."],
    ["onix", 34, "Onix", "Roche", "rare", "Un long corps de pierre serpente sous terre."],
    ["ronflex", 35, "Ronflex", "Normal", "rare", "Il ne se lève que si le repas en vaut la peine."],
    ["raichu", 36, "Raichu", "Électrik", "epique", "La foudre tient dans ses pattes."],
    ["ectoplasma", 37, "Ectoplasma", "Spectre", "epique", "Un sourire flotte dans l’ombre."],
    ["leviator", 38, "Léviator", "Eau", "epique", "Sa colère fait trembler la surface de l’eau."],
    ["draco", 39, "Draco", "Dragon", "epique", "Une aura claire enveloppe son corps."],
    ["lucario", 40, "Lucario", "Combat", "epique", "Il lit l’aura avant de frapper."],
    ["absol", 41, "Absol", "Ténèbres", "epique", "Il apparaît juste avant l’orage."],
    ["dracaufeu", 42, "Dracaufeu", "Feu", "legendaire", "Ses ailes enflamment le ciel du soir."],
    ["dracolosse", 43, "Dracolosse", "Dragon", "legendaire", "Il vole si haut que les nuages s’écartent."],
    ["mewtwo", 44, "Mewtwo", "Psy", "legendaire", "Un regard silencieux, trop lourd à soutenir."],
    ["mew", 45, "Mew", "Psy", "legendaire", "Minuscule, insaisissable, presque une rumeur."],
    ["rattata", 46, "Rattata", "Normal", "commune", "Ses incisives ne cessent jamais de pousser."],
    ["roucool", 47, "Roucool", "Normal", "commune", "Un battement d’ailes annonce son passage."],
    ["piafabec", 48, "Piafabec", "Normal", "commune", "Il voyage en bande dans les grands champs."],
    ["abo", 49, "Abo", "Poison", "commune", "Il se glisse dans les herbes sans faire de bruit."],
    ["nidoran-f", 50, "Nidoran♀", "Poison", "commune", "Ses petites cornes servent à détecter le danger."],
    ["nidoran-m", 51, "Nidoran♂", "Poison", "commune", "Il dresse ses oreilles au moindre bruit."],
    ["racaillou", 52, "Racaillou", "Roche", "commune", "Des pierres roulent doucement autour de lui."],
    ["kaimorse", 53, "Kaimorse", "Eau", "commune", "Ses crocs émergent même dans son sommeil."],
    ["paras", 54, "Paras", "Insecte", "commune", "Deux champignons poussent sur son dos."],
    ["mimitoss", 55, "Mimitoss", "Insecte", "commune", "Il saupoudre l’air de minuscules écailles."],
    ["caninos", 56, "Caninos", "Feu", "commune", "Une petite flamme l’accompagne partout."],
    ["ramoloss", 57, "Ramoloss", "Eau", "commune", "Sa queue traîne à la surface comme un flotteur."],
    ["tadmorv", 58, "Tadmorv", "Poison", "commune", "Une odeur mystérieuse flotte autour de lui."],
    ["kokiyas", 59, "Kokiyas", "Eau", "commune", "Sa coquille enferme une perle rare."],
    ["excelangue", 60, "Excelangue", "Normal", "commune", "Sa langue dépasse de loin la longueur de son corps."],
    ["lippoutou", 61, "Lippoutou", "Fée", "commune", "Sa danse réchauffe les coeurs."],
    ["otaria", 62, "Otaria", "Eau", "commune", "Il lance un cri clair depuis les récifs."],
    ["stari", 63, "Stari", "Eau", "commune", "Un cristal rouge brille au centre de son corps."],
    ["abra", 64, "Abra", "Psy", "commune", "Il s’endort souvent pour récupérer son énergie."],
    ["koffing", 65, "Koffing", "Poison", "commune", "Des bulles gonflent sous sa peau."],
    ["rattatac", 66, "Rattatac", "Normal", "peu-commune", "Ses moustaches détectent le vent."],
    ["roucoups", 67, "Roucools", "Normal", "peu-commune", "Il protège son nid avec une grande détermination."],
    ["coconfort", 68, "Coconfort", "Insecte", "peu-commune", "Sa coque durcit encore avant l’éclosion."],
    ["chrysacier", 69, "Chrysacier", "Insecte", "peu-commune", "Il attend sous sa carapace que son énergie s’éveille."],
    ["nidorino", 70, "Nidorino", "Poison", "peu-commune", "Sa corne est devenue plus dure que le fer."],
    ["nidorina", 71, "Nidorina", "Poison", "peu-commune", "Elle replie ses épines quand elle se sent en sécurité."],
    ["machoc", 72, "Machoc", "Combat", "peu-commune", "Ses muscles se gonflent dès qu’il s’entraîne."],
    ["gravalanch", 73, "Gravalanch", "Roche", "peu-commune", "Il dévale les pentes en cascade."],
    ["galopa", 74, "Galopa", "Feu", "peu-commune", "Ses flammes brillent à mesure qu’il accélère."],
    ["colossinge", 75, "Colossinge", "Combat", "peu-commune", "Il pivote rapidement pour éviter les attaques."],
    ["lamantine", 76, "Lamantine", "Eau", "peu-commune", "Ses nageoires coupent la brume marine."],
    ["grodoudou", 77, "Grodoudou", "Fée", "peu-commune", "Sa voix grave fait vibrer les vitres."],
    ["hypnomade", 78, "Hypnomade", "Psy", "rare", "Son pendule trace des cercles lumineux."],
    ["roucarnage", 79, "Roucarnage", "Normal", "rare", "Ses ailes puissantes remuent l’air au-dessus des villes."],
    ["metamorph", 80, "Métamorph", "Normal", "rare", "Chaque cellule peut prendre une autre forme."],
    ["dardargnan", 81, "Dardargnan", "Insecte", "rare", "Ses trois aiguillons frappent en même temps."],
    ["nidoqueen", 82, "Nidoqueen", "Poison", "rare", "Elle protège sa tribu derrière ses écailles."],
    ["nidoking", 83, "Nidoking", "Poison", "rare", "Sa queue fait trembler le sol."],
    ["grotadmorv", 84, "Grotadmorv", "Poison", "rare", "Sa présence laisse une traînée étrange."],
    ["crustabri", 85, "Crustabri", "Eau", "rare", "Ses pinces se referment comme des tenailles."],
    ["tentacruel", 86, "Tentacruel", "Eau", "rare", "Les tentacules autour de sa tête ondulent librement."],
    ["machopeur", 87, "Machopeur", "Combat", "rare", "Chaque bras peut soulever une charge immense."],
    ["grolem", 88, "Grolem", "Roche", "rare", "Sa carapace abrite des cœurs de pierre."],
    ["aeromite", 89, "Aéromite", "Insecte", "rare", "Ses ailes dessinent des motifs dans l’obscurité."],
    ["tauros", 90, "Tauros", "Normal", "rare", "Il charge droit devant sans se retourner."],
    ["lokhlass", 91, "Lokhlass", "Eau", "rare", "Il transporte les voyageurs avec calme."],
    ["alakazam", 92, "Alakazam", "Psy", "epique", "Ses cuillères se plièrent par la seule pensée."],
    ["mackogneur", 93, "Mackogneur", "Combat", "epique", "Quatre poings frappent avec une précision absolue."],
    ["hypocean", 94, "Hypocéan", "Eau", "epique", "Sa crinière flotte comme des algues."],
    ["artikodin", 95, "Artikodin", "Eau", "legendaire", "Ses ailes glacent l’air autour de lui."],
    ["soporifik", 96, "Soporifik", "Psy", "commune", "Il suit les rêves qui flottent dans l’air du soir."],
    ["krabby", 98, "Krabby", "Eau", "commune", "Ses pinces claquent au rythme des vagues."],
    ["krabboss", 99, "Krabboss", "Eau", "peu-commune", "Une pince imposante lui sert de bouclier."],
    ["voltorbe", 100, "Voltorbe", "Électrik", "commune", "Une étincelle le fait rouler à toute vitesse."],
    ["electrode", 101, "Électrode", "Électrik", "rare", "Il accumule l’électricité jusqu’à vibrer."],
    ["noeunoeuf", 102, "Noeunoeuf", "Plante", "commune", "Ses petites têtes restent toujours groupées."],
    ["noadkoko", 103, "Noadkoko", "Plante", "rare", "Ses trois visages observent des directions différentes."],
    ["osselait", 104, "Osselait", "Sol", "commune", "Il garde près de lui un petit os poli."],
    ["ossatueur", 105, "Ossatueur", "Sol", "rare", "Son os dessine des arcs rapides dans la poussière."],
    ["kicklee", 106, "Kicklee", "Combat", "rare", "Ses jambes s’étirent avec une précision étonnante."],
    ["tygnon", 107, "Tygnon", "Combat", "rare", "Ses poings fendent l’air en cadence."],
    ["smogo", 109, "Smogo", "Poison", "commune", "Une brume violette s’échappe de ses pores."],
    ["smogogo", 110, "Smogogo", "Poison", "rare", "Deux nuages tournent lentement autour de lui."],
    ["rhinocorne", 111, "Rhinocorne", "Sol", "commune", "Il fonce sans détour à travers les buissons."],
    ["rhinoféros", 112, "Rhinoféros", "Sol", "rare", "Sa peau épaisse amortit les chocs."],
    ["leveinard", 113, "Leveinard", "Normal", "rare", "Il partage volontiers les oeufs qu’il trouve."],
    ["saquedeneu", 114, "Saquedeneu", "Plante", "peu-commune", "Ses lianes s’entrelacent en une épaisse chevelure."],
    ["kangourex", 115, "Kangourex", "Normal", "rare", "Il veille sur son petit à chaque instant."],
    ["hypotrempe", 116, "Hypotrempe", "Eau", "commune", "Un jet d’encre lui permet de disparaître."],
    ["poissirene", 118, "Poissirène", "Eau", "commune", "Sa nageoire brillante ondule dans les courants."],
    ["poissoroy", 119, "Poissoroy", "Eau", "peu-commune", "Il remonte les rivières pour bâtir son nid."],
    ["staross", 121, "Staross", "Eau", "rare", "Son joyau lance des reflets au fond de l’eau."],
    ["mr-mime", 122, "M. Mime", "Psy", "rare", "Il dessine des murs invisibles dans l’espace."],
    ["insecateur", 123, "Insécateur", "Insecte", "rare", "Ses lames tracent des éclairs dans les hautes herbes."],
    ["elektek", 125, "Élektek", "Électrik", "rare", "Ses antennes crépitent lorsqu’un orage approche."],
    ["magmar", 126, "Magmar", "Feu", "rare", "Une chaleur ondulante l’accompagne partout."],
    ["porygon", 137, "Porygon", "Normal", "rare", "Il glisse dans les espaces numériques."],
    ["amonita", 138, "Amonita", "Eau", "rare", "Il flotte doucement sous sa coquille spiralée."],
    ["amonistar", 139, "Amonistar", "Eau", "epique", "Ses tentacules explorent les fonds rocheux."],
    ["kabuto", 140, "Kabuto", "Eau", "rare", "Sa carapace ancienne brille sous l’eau."],
    ["kabutops", 141, "Kabutops", "Roche", "epique", "Il fend l’eau avec ses membres acérés."],
    ["ptera", 142, "Ptéra", "Roche", "epique", "Il plane au-dessus des falaises escarpées."],
    ["electhor", 145, "Électhor", "Électrik", "legendaire", "Ses ailes font gronder le ciel autour de lui."],
    ["sulfura", 146, "Sulfura", "Feu", "legendaire", "Une lueur chaude accompagne son vol."],
    ["minidraco", 147, "Minidraco", "Dragon", "peu-commune", "Il grandit lentement dans les eaux tranquilles."],
    ["macronium", 153, "Macronium", "Plante", "peu-commune", "Son collier de feuilles diffuse un parfum frais."],
    ["meganium", 154, "Méganium", "Plante", "rare", "Une fleur parfumée s’ouvre autour de son cou."],
    ["feurisson", 156, "Feurisson", "Feu", "peu-commune", "Des flammes courtes jaillissent de son dos."],
    ["typhlosion", 157, "Typhlosion", "Feu", "epique", "Une vague de chaleur trouble l’air à son passage."],
    ["crocrodil", 159, "Crocrodil", "Eau", "peu-commune", "Ses mâchoires claquent avec énergie."],
    ["aligatueur", 160, "Aligatueur", "Eau", "rare", "Il bondit hors de l’eau pour surprendre sa proie."],
    ["fouinette", 161, "Fouinette", "Normal", "commune", "Il monte la garde depuis les branches basses."],
    ["fouinar", 162, "Fouinar", "Normal", "peu-commune", "Son corps souple se faufile dans les passages étroits."],
    ["hohoot", 163, "Hoothoot", "Normal", "commune", "Il pivote la tête pour suivre les sons nocturnes."],
    ["noarfang", 164, "Noarfang", "Normal", "rare", "Ses grands yeux distinguent les formes dans la nuit."],
    ["coxy", 165, "Coxy", "Insecte", "commune", "Il se rassemble avec ses compagnons au crépuscule."],
    ["coxyclaque", 166, "Coxyclaque", "Insecte", "rare", "Ses bras rapides frappent en rythme."],
    ["mimigal", 167, "Mimigal", "Insecte", "commune", "Il tisse de fins fils entre les feuilles."],
    ["migalos", 168, "Migalos", "Insecte", "rare", "Sa toile forme un réseau presque invisible."],
    ["nostenfer", 169, "Nostenfer", "Poison", "rare", "Ses ailes silencieuses traversent la pénombre."],
    ["loupio", 170, "Loupio", "Eau", "commune", "Ses antennes brillent dans les eaux profondes."],
    ["lanturn", 171, "Lanturn", "Eau", "peu-commune", "Sa lumière guide les nageurs dans l’obscurité."],
    ["pichu", 172, "Pichu", "Électrik", "commune", "Une étincelle lui échappe quand il s’agite."],
    ["melo", 173, "Mélo", "Fée", "commune", "Il fredonne doucement sous la lune."],
    ["toudoudou", 174, "Toudoudou", "Normal", "commune", "Sa voix minuscule résonne comme une clochette."],
    ["togetic", 176, "Togetic", "Fée", "rare", "Il apporte une sensation de calme autour de lui."],
    ["natu", 177, "Natu", "Psy", "commune", "Il observe l’horizon sans quitter le sol."],
    ["xatu", 178, "Xatu", "Psy", "rare", "Il reste immobile, attentif aux signes lointains."],
    ["wattouat", 179, "Wattouat", "Électrik", "commune", "Sa laine crépite doucement par temps sec."],
    ["lainergie", 180, "Lainergie", "Électrik", "peu-commune", "Sa toison lumineuse retient l’électricité."],
    ["pharamp", 181, "Pharamp", "Électrik", "rare", "Sa queue éclaire les chemins au loin."],
    ["joliflor", 182, "Joliflor", "Plante", "rare", "Il se balance au soleil en faisant danser ses pétales."],
    ["marill", 183, "Marill", "Eau", "commune", "Sa queue flottante le maintient à la surface."],
    ["azumarill", 184, "Azumarill", "Eau", "rare", "Il bondit sur les vagues avec légèreté."],
    ["simularbre", 185, "Simularbre", "Roche", "peu-commune", "Il reste figé pour ressembler à un arbre."],
    ["tarpaud", 186, "Tarpaud", "Eau", "rare", "Son chant rassemble les Pokémon des mares."],
    ["granivol", 187, "Granivol", "Plante", "commune", "Le vent l’emporte au-dessus des prairies."],
    ["floravol", 188, "Floravol", "Plante", "peu-commune", "Il voyage en flottant d’un champ à l’autre."],
    ["cotovol", 189, "Cotovol", "Plante", "rare", "Ses graines légères se dispersent à l’horizon."],
    ["capumain", 190, "Capumain", "Normal", "peu-commune", "Sa queue agile attrape les fruits les plus hauts."],
    ["tournegrin", 191, "Tournegrin", "Plante", "commune", "Il suit le soleil tout au long de la journée."],
    ["heliatronc", 192, "Héliatronc", "Plante", "rare", "Ses pétales s’ouvrent largement à la lumière."],
    ["yanma", 193, "Yanma", "Insecte", "rare", "Ses ailes battent si vite qu’elles deviennent floues."],
    ["axoloto", 194, "Axoloto", "Eau", "commune", "Il se repose dans les eaux peu profondes."],
    ["maraiste", 195, "Maraiste", "Eau", "peu-commune", "Il dérive paisiblement le long des berges."],
    ["mentali", 196, "Mentali", "Psy", "epique", "Son regard suit les mouvements avant qu’ils n’arrivent."],
    ["noctali", 197, "Noctali", "Ténèbres", "epique", "Des anneaux brillants apparaissent dans la nuit."],
    ["cornèbre", 198, "Cornèbre", "Ténèbres", "peu-commune", "Il s’envole dès qu’un bruit trouble le silence."],
    ["roigada", 199, "Roigada", "Eau", "epique", "Il réfléchit longuement au bord de l’eau."],
    ["feuforeve", 200, "Feuforêve", "Spectre", "peu-commune", "Un rire léger résonne dans les couloirs vides."],
    ["zarbi", 201, "Zarbi", "Psy", "rare", "Ses formes étranges semblent écrire dans l’air."],
    ["qulbutoke", 202, "Qulbutoké", "Psy", "rare", "Il attend patiemment avant de réagir."],
    ["girafarig", 203, "Girafarig", "Normal", "rare", "Sa seconde tête reste attentive derrière lui."],
    ["pomdepik", 204, "Pomdepik", "Insecte", "commune", "Il s’accroche aux troncs pour rester à l’abri."],
    ["foretress", 205, "Foretress", "Acier", "rare", "Sa coque métallique protège son corps fragile."],
    ["insolourdo", 206, "Insolourdo", "Normal", "rare", "Il préfère se cacher sous le sol meuble."],
    ["scorplane", 207, "Scorplane", "Sol", "rare", "Il plane d’une falaise à l’autre sans bruit."],
    ["steelix", 208, "Steelix", "Acier", "epique", "Son corps métallique serpente sous la roche."],
    ["snubbull", 209, "Snubbull", "Fée", "commune", "Son air grognon cache un tempérament doux."],
    ["granbull", 210, "Granbull", "Fée", "rare", "Ses puissantes mâchoires découragent les importuns."],
    ["qwilfish", 211, "Qwilfish", "Eau", "rare", "Il gonfle son corps pour repousser le danger."],
    ["cizayox", 212, "Cizayox", "Acier", "epique", "Ses pinces rouges brillent comme du métal poli."],
    ["caratroc", 213, "Caratroc", "Insecte", "rare", "Il garde des baies dans sa carapace."],
    ["scarhino", 214, "Scarhino", "Insecte", "rare", "Sa corne l’aide à déplacer les obstacles."],
    ["farfuret", 215, "Farfuret", "Ténèbres", "rare", "Il se glisse furtivement près des rochers."],
    ["teddiursa", 216, "Teddiursa", "Normal", "commune", "Il garde toujours une patte près de son goûter."],
    ["ursaring", 217, "Ursaring", "Normal", "rare", "Il parcourt la forêt à la recherche de baies."],
    ["limagma", 218, "Limagma", "Feu", "commune", "Son corps tiède laisse une trace brillante."],
    ["volcaropod", 219, "Volcaropod", "Feu", "rare", "Une chaleur douce rayonne depuis sa coquille."],
    ["marcacrin", 220, "Marcacrin", "Glace", "commune", "Son groin fouille la neige à la recherche de racines."],
    ["cochignon", 221, "Cochignon", "Glace", "rare", "Sa fourrure épaisse le protège des vents froids."],
    ["corayon", 222, "Corayon", "Eau", "rare", "Ses branches colorées abritent de petits poissons."],
    ["remoraid", 223, "Rémoraid", "Eau", "commune", "Il fend l’eau en suivant les grands courants."],
    ["octillery", 224, "Octillery", "Eau", "rare", "Il se réfugie dans les rochers au moindre bruit."],
    ["cadoizo", 225, "Cadoizo", "Glace", "commune", "Il transporte des cadeaux dans sa queue."],
    ["demanta", 226, "Démanta", "Eau", "rare", "Il plane sous la surface comme une voile."],
    ["airmure", 227, "Airmure", "Acier", "rare", "Ses ailes brillantes fendent les bourrasques."],
    ["malosse", 228, "Malosse", "Ténèbres", "commune", "Son flair le guide à travers les sentiers sombres."],
    ["demolosse", 229, "Démolosse", "Ténèbres", "epique", "Son souffle chaud résonne dans les vallées."],
    ["hyporoi", 230, "Hyporoi", "Eau", "epique", "Il se repose dans les profondeurs calmes."],
    ["phanpy", 231, "Phanpy", "Sol", "commune", "Il roule sur lui-même pour dévaler les pentes."],
    ["donphan", 232, "Donphan", "Sol", "rare", "Sa peau robuste encaisse les chocs du terrain."],
    ["porygon2", 233, "Porygon2", "Normal", "epique", "Il explore les réseaux avec une curiosité nouvelle."],
    ["cerfrousse", 234, "Cerfrousse", "Normal", "rare", "Ses bois attirent le regard dans la brume."],
    ["queulorior", 235, "Queulorior", "Normal", "rare", "Il laisse des motifs colorés sur les rochers."],
    ["debugant", 236, "Debugant", "Combat", "commune", "Il s’entraîne en répétant les mêmes mouvements."],
    ["kapoera", 237, "Kapoera", "Combat", "rare", "Il tourne sur lui-même pour esquiver les obstacles."],
    ["lippouti", 238, "Lippouti", "Glace", "commune", "Il s’amuse à laisser de petites traces dans la neige."],
    ["elekid", 239, "Élekid", "Électrik", "commune", "Il accumule l’énergie en agitant ses bras."],
    ["magby", 240, "Magby", "Feu", "commune", "Une petite fumée s’échappe de son nez."],
    ["ecremeuh", 241, "Écrémeuh", "Normal", "rare", "Elle avance calmement dans les pâturages."],
    ["leuphorie", 242, "Leuphorie", "Normal", "epique", "Sa présence rassurante apaise les alentours."],
    ["raikou", 243, "Raikou", "Électrik", "legendaire", "Il traverse les plaines porté par l’orage."],
    ["entei", 244, "Entei", "Feu", "legendaire", "Une chaleur profonde émane de ses pas."],
    ["suicune", 245, "Suicune", "Eau", "legendaire", "Il glisse sur l’eau en laissant une onde claire."],
    ["embrylex", 246, "Embrylex", "Roche", "commune", "Il se nourrit de petits cailloux au soleil."],
    ["ymphect", 247, "Ymphect", "Roche", "peu-commune", "Sa coque arrondie roule sur les pentes."],
    ["tyranocif", 248, "Tyranocif", "Roche", "epique", "Le sol tremble légèrement lorsqu’il s’approche."],
    ["lugia", 249, "Lugia", "Psy", "legendaire", "Il plane au-dessus des vagues dans le silence."],
    ["ho-oh", 250, "Ho-Oh", "Feu", "legendaire", "Ses plumes colorées brillent au soleil levant."],
    ["celebi", 251, "Celebi", "Psy", "legendaire", "Une lueur verte accompagne son passage."],
    ["arcko", 252, "Arcko", "Plante", "commune", "Il grimpe aux troncs avec une agilité tranquille."],
    ["massko", 253, "Massko", "Plante", "peu-commune", "Il bondit entre les branches sans les faire plier."],
    ["jungko", 254, "Jungko", "Plante", "epique", "Ses feuilles effilées frémissent dans la brise."],
    ["poussifeu", 255, "Poussifeu", "Feu", "commune", "Une chaleur douce se dégage de son duvet."],
    ["galifeu", 256, "Galifeu", "Feu", "peu-commune", "Il s’échauffe en courant autour des clairières."],
    ["braségali", 257, "Braségali", "Feu", "epique", "Ses mouvements rapides dessinent des cercles lumineux."],
    ["gobou", 258, "Gobou", "Eau", "commune", "Il écoute les vibrations du sol avec ses nageoires."],
    ["flobio", 259, "Flobio", "Eau", "peu-commune", "Il avance sans hésiter dans les marécages."],
    ["laggron", 260, "Laggron", "Eau", "epique", "Ses puissantes nageoires le portent dans les courants."],
    ["medhyena", 261, "Medhyèna", "Ténèbres", "commune", "Il explore les sentiers en petits groupes."],
    ["grahyena", 262, "Grahyèna", "Ténèbres", "rare", "Il suit les pistes avec une grande endurance."],
    ["zigzaton", 263, "Zigzaton", "Normal", "commune", "Il zigzague entre les pierres avec entrain."],
    ["lineon", 264, "Linéon", "Normal", "peu-commune", "Il court droit devant sur les chemins dégagés."],
    ["chenipotte", 265, "Chenipotte", "Insecte", "commune", "Il grignote les jeunes feuilles du jardin."],
    ["armulys", 266, "Armulys", "Insecte", "peu-commune", "Il reste immobile sous une feuille protectrice."],
    ["charmillon", 267, "Charmillon", "Insecte", "rare", "Ses ailes colorées dansent au-dessus des fleurs."],
    ["blindalys", 268, "Blindalys", "Insecte", "peu-commune", "Sa coque mate le dissimule parmi les branches."],
    ["papinox", 269, "Papinox", "Insecte", "rare", "Ses ailes soulèvent une fine poussière argentée."],
    ["nenupiot", 270, "Nénupiot", "Eau", "commune", "Il flotte paisiblement sur les étangs."],
    ["lombre", 271, "Lombre", "Eau", "peu-commune", "Il se cache sous les larges feuilles des marais."],
    ["ludicolo", 272, "Ludicolo", "Eau", "epique", "Il se met à danser dès qu’il entend un rythme."],
    ["grainipiot", 273, "Grainipiot", "Plante", "commune", "Il se suspend aux branches pour observer la forêt."],
    ["pifeuil", 274, "Pifeuil", "Plante", "peu-commune", "Il souffle dans une feuille pour faire un son léger."],
    ["tengalice", 275, "Tengalice", "Plante", "epique", "Il agite ses éventails pour appeler la brise."],
    ["nirondelle", 276, "Nirondelle", "Vol", "commune", "Il s’élance au-dessus des prairies au petit matin."],
    ["heledelle", 277, "Hélédelle", "Vol", "rare", "Ses ailes le portent très haut dans le ciel."],
    ["goelise", 278, "Goélise", "Eau", "commune", "Il suit les bateaux en quête de courants favorables."],
    ["bekipan", 279, "Bekipan", "Eau", "rare", "Il plane près des falaises au-dessus des vagues."],
    ["tarsal", 280, "Tarsal", "Psy", "commune", "Il perçoit les émotions dans l’atmosphère."],
    ["kirlia", 281, "Kirlia", "Psy", "peu-commune", "Il tourne sur lui-même lorsqu’il est heureux."],
    ["gardevoir", 282, "Gardevoir", "Psy", "epique", "Il veille attentivement sur ceux qui lui sont chers."],
    ["arakdo", 283, "Arakdo", "Insecte", "rare", "Il marche sur l’eau grâce à ses pattes légères."],
    ["maskadra", 284, "Maskadra", "Insecte", "rare", "Ses ailes dessinent des formes dans la brume."],
    ["balignon", 285, "Balignon", "Plante", "commune", "Il se repose à l’ombre des grands arbres."],
    ["chapignon", 286, "Chapignon", "Combat", "rare", "Ses bonds précis le font danser autour de ses adversaires."],
    ["parecool", 287, "Parecool", "Normal", "commune", "Il passe de longues heures à se reposer."],
    ["vigoroth", 288, "Vigoroth", "Normal", "peu-commune", "Il bouge sans arrêt pour dépenser son énergie."],
    ["monaflemit", 289, "Monaflèmit", "Normal", "epique", "Il choisit soigneusement le moment de se lever."],
    ["ningale", 290, "Ningale", "Insecte", "commune", "Il creuse des galeries sous les racines."],
    ["ninjask", 291, "Ninjask", "Insecte", "rare", "Il file entre les arbres à une vitesse fulgurante."],
    ["munja", 292, "Munja", "Spectre", "rare", "Une enveloppe vide semble flotter dans l’air."],
    ["chuchmur", 293, "Chuchmur", "Normal", "commune", "Il murmure si bas qu’on doit tendre l’oreille."],
    ["ramboum", 294, "Ramboum", "Normal", "peu-commune", "Ses appels résonnent loin dans la vallée."],
    ["brouhabam", 295, "Brouhabam", "Normal", "rare", "Sa voix grave fait vibrer les rochers voisins."],
    ["makuhita", 296, "Makuhita", "Combat", "commune", "Il s’entraîne en poussant de lourds troncs."],
    ["hariyama", 297, "Hariyama", "Combat", "rare", "Il frappe le sol pour montrer sa force."],
    ["azurill", 298, "Azurill", "Normal", "commune", "Sa queue rebondissante l’aide à sautiller."],
    ["tarinor", 299, "Tarinor", "Roche", "peu-commune", "Il s’oriente en suivant les champs magnétiques."],
    ["skitty", 300, "Skitty", "Normal", "commune", "Il poursuit joyeusement tout ce qui bouge."],
    ["delcatty", 301, "Delcatty", "Normal", "rare", "Il choisit toujours l’endroit le plus confortable."],
    ["tenefix", 302, "Ténéfix", "Ténèbres", "rare", "Ses yeux brillent dans les cavernes sombres."],
    ["mysdibule", 303, "Mysdibule", "Acier", "rare", "Sa mâchoire arrière surprend les curieux."],
    ["galekid", 304, "Galekid", "Acier", "commune", "Il collectionne de petits morceaux de métal."],
    ["galegon", 305, "Galegon", "Acier", "peu-commune", "Son armure se renforce au fil de ses voyages."],
    ["galeking", 306, "Galeking", "Acier", "epique", "Il protège les montagnes qu’il parcourt."],
    ["meditikka", 307, "Méditikka", "Combat", "commune", "Il médite pour garder un esprit calme."],
    ["charmina", 308, "Charmina", "Combat", "rare", "Ses mouvements souples suivent un rythme silencieux."],
    ["dynavolt", 309, "Dynavolt", "Électrik", "commune", "Des étincelles courent le long de sa fourrure."],
    ["elecsprint", 310, "Élecsprint", "Électrik", "rare", "Il bondit au loin lorsque le tonnerre gronde."],
    ["posipi", 311, "Posipi", "Électrik", "peu-commune", "Il encourage ses amis avec de petites étincelles."],
    ["negapi", 312, "Négapi", "Électrik", "peu-commune", "Il accompagne ses amis d’un éclair joyeux."],
    ["muciole", 313, "Muciole", "Insecte", "rare", "Il trace des motifs lumineux dans la nuit."],
    ["lumivole", 314, "Lumivole", "Insecte", "rare", "Sa lumière attire les visiteurs des bois."],
    ["roselia", 315, "Rosélia", "Plante", "rare", "Ses fleurs diffusent un parfum subtil."],
    ["gloupti", 316, "Gloupti", "Poison", "commune", "Il avale de grandes gorgées d’air."],
    ["avaltout", 317, "Avaltout", "Poison", "rare", "Son corps souple absorbe les petits obstacles."],
    ["carvanha", 318, "Carvanha", "Eau", "commune", "Il nage en bancs dans les eaux chaudes."],
    ["sharpedo", 319, "Sharpedo", "Eau", "rare", "Il fend les vagues en ligne droite."],
    ["wailmer", 320, "Wailmer", "Eau", "commune", "Il fait jaillir de l’eau en soufflant."],
    ["wailord", 321, "Wailord", "Eau", "rare", "Son souffle peut être aperçu de très loin."],
    ["chamallot", 322, "Chamallot", "Feu", "commune", "Une chaleur douce se répand autour de lui."],
    ["camerupt", 323, "Camérupt", "Feu", "rare", "De petites fumerolles s’élèvent de ses bosses."],
    ["chartor", 324, "Chartor", "Feu", "rare", "Il avance lentement en laissant une traînée tiède."],
    ["spoink", 325, "Spoink", "Psy", "commune", "Il rebondit pour garder son énergie en mouvement."]
].map(([id, numero, nom, type, rarete, texte]) => ({ id, numero, nom, type, rarete, texte }))
    .sort((a, b) => {
        const ordreRarete = ORDRE_RARETES.indexOf(a.rarete) - ORDRE_RARETES.indexOf(b.rarete);
        return ordreRarete || ordreMelange(a.id) - ordreMelange(b.id);
    })
    .map((carte, index) => ({ ...carte, numero: index + 1 }));

const NOMBRE_ZONES_AVENTURE = 100;
const THEMES_ZONES_AVENTURE = [
    "Bois des lucioles",
    "Marais brumeux",
    "Falaises d’émeraude",
    "Ruines noyées",
    "Vallée des souffles",
    "Désert vermeil",
    "Jardin suspendu",
    "Caverne cristalline",
    "Archipel céleste",
    "Forêt des murmures",
    "Lac lunaire",
    "Canyon chantant",
    "Prairie dorée",
    "Monts de givre",
    "Domaine des ombres",
    "Observatoire oublié",
    "Plateau des vents",
    "Jungle ancienne",
    "Récif des étoiles",
    "Citadelle perdue"
];
function forceGardienPourZone(numeroZone) {
    // Progression continue : zone 1 ≈ 2, zone 50 ≈ 20, zone 100 ≈ 40
    return Math.max(2, Math.round(1.5 + (numeroZone - 1) * 0.38 + Math.pow(numeroZone / 25, 1.35)));
}

const ZONES_AVENTURE = [
    ...ZONES_INITIAL_AVENTURE.map((zone, index) => ({
        ...zone,
        force: Math.max(zone.force, forceGardienPourZone(index + 1))
    })),
    ...Array.from(
        { length: NOMBRE_ZONES_AVENTURE - ZONES_INITIAL_AVENTURE.length },
        (_, index) => {
            const numero = ZONES_INITIAL_AVENTURE.length + index + 1;
            const carte = CARTES[index % CARTES.length];
            return {
                id: "zone-" + numero,
                nom: "Zone " + numero + " · " + THEMES_ZONES_AVENTURE[index % THEMES_ZONES_AVENTURE.length],
                carteId: carte.id,
                cout: Math.min(42, 18 + Math.floor((numero - 1) / 5)),
                force: forceGardienPourZone(numero),
                pieces: 280 + (numero - 1) * 18 + Math.floor(forceGardienPourZone(numero) * 8),
                energie: Math.min(40, 12 + Math.floor((numero - 1) / 4)),
                symbole: TYPES[carte.type].symbole
            };
        }
    )
];

const BOOSTERS = [
    {
        id: "sentier",
        nom: "Booster Sentier",
        prix: 80,
        texte: "Le paquet du début de route. Idéal pour remplir les premières pages.",
        fond: "linear-gradient(160deg, #166534, #14532d)",
        poids: { commune: 68, "peu-commune": 22, rare: 8, epique: 2, legendaire: 0 }
    },
    {
        id: "grotte",
        nom: "Booster Grotte",
        prix: 200,
        texte: "Un paquet plus sombre, avec de meilleures chances de cartes rares.",
        fond: "linear-gradient(160deg, #312e81, #1e1b4b)",
        poids: { commune: 40, "peu-commune": 30, rare: 18, epique: 9, legendaire: 3 }
    },
    {
        id: "aurore",
        nom: "Booster Aurore",
        prix: 450,
        texte: "Le paquet le plus précieux. C’est ici que tombent les légendaires.",
        fond: "linear-gradient(160deg, #b45309, #7c2d12)",
        poids: { commune: 12, "peu-commune": 23, rare: 30, epique: 22, legendaire: 13 }
    }
];

const CLE_STOCKAGE = "collection-pokemon-v1";
const PIECES_DEPART = 750;

const piecesEl = document.getElementById("pieces");
const energieNavEl = document.getElementById("energie-nav");
const essencesNavEl = document.getElementById("essences-nav");
let equipeEtendueId = null;
const statsEl = document.getElementById("stats");
const galerieCadresEl = document.getElementById("galerie-cadres");
const resumeEquipePageEl = document.getElementById("resume-equipe-page");
const grilleEquipePageEl = document.getElementById("grille-equipe-page");
const progressionGalerieCadresEl = document.getElementById("progression-galerie-cadres");
const niveauProgressionEl = document.getElementById("niveau-progression");
const titreProgressionEl = document.getElementById("titre-profil-progression");
const prochainTitreProgressionEl = document.getElementById("prochain-titre-progression");
const experienceProgressionEl = document.getElementById("experience-progression");
const barreXpProgressionEl = document.getElementById("barre-xp-progression");
const resumeStatistiquesProgressionEl = document.getElementById("resume-statistiques-progression");
const messageProgressionEl = document.getElementById("message-progression");
const listeObjectifsProgressionEl = document.getElementById("liste-objectifs-progression");
const listeBoosters = document.getElementById("liste-boosters");
const messageBooster = document.getElementById("message-booster");
const boutonRecompenseGrotte = document.getElementById("reclamer-grotte");
const grille = document.getElementById("grille");
const compteurFiltre = document.getElementById("compteur-filtre");
const listeDoublons = document.getElementById("liste-doublons");
const messageEchange = document.getElementById("message-echange");
const tarifsVente = document.getElementById("tarifs-vente");
const annoncesEchangeEl = document.getElementById("annonces-echange");
const dialogueEchange = document.getElementById("dialogue-echange");
const titreDialogueEchange = document.getElementById("titre-dialogue-echange");
const cartesAOffrir = document.getElementById("cartes-a-offrir");
const listeMissions = document.getElementById("liste-missions");
const messageMissions = document.getElementById("message-missions");
const contenuJeu = document.getElementById("contenu-jeu");
const progressionJeu = document.getElementById("progression-jeu");
const progressionZonesAventure = document.getElementById("progression-zones-aventure");
const remplissageZonesAventure = document.getElementById("remplissage-zones-aventure");
const chronoJeu = document.getElementById("chrono-jeu");
const messageJeu = document.getElementById("message-jeu");
const recherche = document.getElementById("recherche");
const filtreType = document.getElementById("filtre-type");
const filtreRarete = document.getElementById("filtre-rarete");
const filtreCollection = document.getElementById("filtre-collection");
const triCartes = document.getElementById("tri-cartes");
const critereObjectif = document.getElementById("critere-objectif");
const valeurObjectif = document.getElementById("valeur-objectif");
const progressionObjectif = document.getElementById("progression-objectif");
const detailsObjectif = document.getElementById("details-objectif");
const barreProgressionObjectif = document.getElementById("barre-progression-objectif");
const cartesManquantesObjectif = document.getElementById("cartes-manquantes-objectif");
const recompensePokedex = document.getElementById("recompense-pokedex");
const ouverture = document.getElementById("ouverture");
const titreOuverture = document.getElementById("titre-ouverture");
const resumeOuverture = document.getElementById("resume-ouverture");
const progressionOuverture = document.getElementById("progression-ouverture");
const cartesOuvertes = document.getElementById("cartes-ouvertes");
const boutonToutReveler = document.getElementById("tout-reveler");
const detail = document.getElementById("detail");
const detailContenu = document.getElementById("detail-contenu");
const messageSauvegarde = document.getElementById("message-sauvegarde");
const fichierSauvegarde = document.getElementById("fichier-sauvegarde");
const apercuSauvegarde = document.getElementById("apercu-sauvegarde");
const nomFichierSauvegarde = document.getElementById("nom-fichier-sauvegarde");
const resumeFichierSauvegarde = document.getElementById("resume-fichier-sauvegarde");
const resumeActuelSauvegarde = document.getElementById("resume-actuel-sauvegarde");
const erreurApercuSauvegarde = document.getElementById("erreur-apercu-sauvegarde");

let fraiches = new Set();
let annonceEnCours = null;
let notificationsMissions = [];
let notificationsProgression = [];
let minuterieJeu = null;
let temporisationJeu = null;
let transitionJeu = false;
let cartesRetourneesTemporairement = [];
let tirageActif = [];
let indexTirageActif = 0;
let carteActiveTirage = null;
let pileTirage = null;
let cartesRevelees = null;
let minuterieRevelation = null;
let minuterieOuverturePaquet = null;
let revelationEnCours = false;
let toutRevelerActif = false;
let sauvegardeEnAttente = null;
let actualiserOptionsValeurObjectif = () => {};
let zoneAventureSelectionnee = null;
let combatAventureEnCours = false;
let combatAventureActif = null;

function etatInitial() {
    return {
        pieces: PIECES_DEPART,
        cartes: {},
        equipe: [],
        experiencePokemon: {},
        essences: 0,
        ameliorationsPokemon: {},
        annoncesEchange: { date: "", parRarete: {} },
        echangesEchange: { date: "", parRarete: {} },
        aventure: { energie: 100, prochaineRecharge: Date.now() + DUREE_REGEN_AVENTURE, zonesTerminees: [] },
        missions: { date: "", boosters: {}, raretes: {} },
        miniJeu: { date: "", partiesJouees: 0, piecesGagnees: 0, enCours: null },
        progression: {
            xp: 0,
            boostersOuverts: 0,
            partiesTerminees: 0,
            victoiresMemoire: 0,
            echangesRealises: 0,
            objectifs: {}
        },
        recompenseGrotteDate: "",
        recompenseDexCompletee: false
    };
}

function normaliserProgression(progression) {
    if (!progression || typeof progression !== "object" || Array.isArray(progression)) {
        return etatInitial().progression;
    }

    const compteValide = (valeur, maximum) => (
        Number.isSafeInteger(valeur) && valeur >= 0 ? Math.min(valeur, maximum) : 0
    );
    const objectifs = {};
    OBJECTIFS_PROGRESSION.forEach((objectif) => {
        objectifs[objectif.id] = Boolean(
            progression.objectifs
            && typeof progression.objectifs === "object"
            && progression.objectifs[objectif.id] === true
        );
    });

    return {
        xp: compteValide(progression.xp, XP_MAX),
        boostersOuverts: compteValide(progression.boostersOuverts, 10000000),
        partiesTerminees: compteValide(progression.partiesTerminees, 10000000),
        victoiresMemoire: compteValide(progression.victoiresMemoire, 10000000),
        echangesRealises: compteValide(progression.echangesRealises, 10000000),
        objectifs
    };
}

function partieMemoireValide(partie) {
    if (
        !partie
        || !Array.isArray(partie.cartes)
        || partie.cartes.length !== PAIRES_MEMOIRE * 2
        || !Array.isArray(partie.pairesTrouvees)
        || !Array.isArray(partie.selection)
        || partie.selection.length > 2
        || !Number.isInteger(partie.coups)
        || partie.coups < 0
        || !(partie.debut === null || (Number.isFinite(partie.debut) && partie.debut > 0))
    ) return false;

    const occurrences = new Map();
    partie.cartes.forEach((id) => occurrences.set(id, (occurrences.get(id) || 0) + 1));
    return occurrences.size === PAIRES_MEMOIRE
        && [...occurrences.entries()].every(([id, nombre]) =>
            nombre === 2 && CARTES.some((carte) => carte.id === id)
        )
        && partie.pairesTrouvees.every((id) => occurrences.get(id) === 2)
        && new Set(partie.pairesTrouvees).size === partie.pairesTrouvees.length
        && new Set(partie.selection).size === partie.selection.length
        && partie.selection.every((index) =>
            Number.isInteger(index) && index >= 0 && index < partie.cartes.length
        );
}

function normaliserAmeliorationsPokemon(source) {
    if (!source || typeof source !== "object" || Array.isArray(source)) return {};
    const resultat = {};
    Object.entries(source).forEach(([id, donnees]) => {
        if (!CARTES.some((carte) => carte.id === id) || !donnees || typeof donnees !== "object") return;
        const stats = {};
        ["pv", "attaque", "defense", "attaqueSpeciale", "vitesse"].forEach((stat) => {
            const niveau = donnees.stats && Number.isInteger(donnees.stats[stat]) ? donnees.stats[stat] : 0;
            stats[stat] = Math.max(0, Math.min(NIVEAUX_AMELIORATION_MAX, niveau));
        });
        const attaques = {};
        if (donnees.attaques && typeof donnees.attaques === "object" && !Array.isArray(donnees.attaques)) {
            Object.entries(donnees.attaques).forEach(([attaqueId, niveau]) => {
                if (Number.isInteger(niveau) && niveau >= 0 && niveau <= 2) attaques[attaqueId] = niveau;
            });
        }
        resultat[id] = { stats, attaques };
    });
    return resultat;
}

function normaliserEtat(lu) {
    if (!lu || typeof lu.pieces !== "number" || typeof lu.cartes !== "object" || lu.cartes === null) {
        return null;
    }
    const annoncesValides = lu.annoncesEchange
        && typeof lu.annoncesEchange.date === "string"
        && lu.annoncesEchange.parRarete
        && typeof lu.annoncesEchange.parRarete === "object"
        && !Array.isArray(lu.annoncesEchange.parRarete);
    const echangesValides = lu.echangesEchange
        && typeof lu.echangesEchange.date === "string"
        && lu.echangesEchange.parRarete
        && typeof lu.echangesEchange.parRarete === "object"
        && !Array.isArray(lu.echangesEchange.parRarete);
    const missionsValides = lu.missions
        && typeof lu.missions.date === "string"
        && lu.missions.boosters
        && typeof lu.missions.boosters === "object"
        && !Array.isArray(lu.missions.boosters)
        && lu.missions.raretes
        && typeof lu.missions.raretes === "object"
        && !Array.isArray(lu.missions.raretes);
    const ancienMiniJeuValide = lu.miniJeu
        && typeof lu.miniJeu.date === "string"
        && Array.isArray(lu.miniJeu.questionsRepondues)
        && Number.isInteger(lu.miniJeu.bonnesReponses)
        && (lu.miniJeu.enCours === null || (
            lu.miniJeu.enCours
            && typeof lu.miniJeu.enCours.carteId === "string"
            && Array.isArray(lu.miniJeu.enCours.options)
        ));
    const miniJeuValide = lu.miniJeu
        && typeof lu.miniJeu.date === "string"
        && Number.isInteger(lu.miniJeu.partiesJouees)
        && lu.miniJeu.partiesJouees >= 0
        && lu.miniJeu.partiesJouees <= PARTIES_JEU_PAR_JOUR
        && Number.isInteger(lu.miniJeu.piecesGagnees)
        && lu.miniJeu.piecesGagnees >= 0
        && lu.miniJeu.piecesGagnees <= PARTIES_JEU_PAR_JOUR * PAIRES_MEMOIRE * RECOMPENSE_MAX_PAR_PAIRE
        && (lu.miniJeu.enCours === null || partieMemoireValide(lu.miniJeu.enCours));
    const miniJeuAncienNormalise = ancienMiniJeuValide
        ? {
            date: lu.miniJeu.date,
            partiesJouees: 0,
            piecesGagnees: 0,
            enCours: null
        }
        : null;
    return {
        pieces: lu.pieces,
        cartes: lu.cartes,
        equipe: Array.isArray(lu.equipe)
            ? [...new Set(lu.equipe.filter((id) => typeof id === "string" && CARTES.some((carte) => carte.id === id) && (lu.cartes[id] || 0) > 0))].slice(0, 3)
            : [],
        experiencePokemon: lu.experiencePokemon && typeof lu.experiencePokemon === "object" && !Array.isArray(lu.experiencePokemon)
            ? Object.fromEntries(Object.entries(lu.experiencePokemon).filter(([id, xp]) => CARTES.some((carte) => carte.id === id) && Number.isSafeInteger(xp) && xp >= 0).map(([id, xp]) => [id, Math.min(xp, XP_MAX)]))
            : {},
        essences: Number.isSafeInteger(lu.essences) && lu.essences >= 0 ? Math.min(lu.essences, 100000000) : 0,
        ameliorationsPokemon: normaliserAmeliorationsPokemon(lu.ameliorationsPokemon),
        annoncesEchange: annoncesValides ? lu.annoncesEchange : { date: "", parRarete: {} },
        echangesEchange: echangesValides ? lu.echangesEchange : { date: "", parRarete: {} },
        aventure: lu.aventure
            && typeof lu.aventure === "object"
            && Number.isSafeInteger(lu.aventure.energie)
            ? {
                energie: Math.max(0, Math.min(ENERGIE_MAX_AVENTURE, lu.aventure.energie)),
                prochaineRecharge: Number.isFinite(lu.aventure.prochaineRecharge)
                    ? lu.aventure.prochaineRecharge
                    : Date.now() + DUREE_REGEN_AVENTURE,
                zonesTerminees: Array.isArray(lu.aventure.zonesTerminees)
                    ? [...new Set(lu.aventure.zonesTerminees)].filter((id) => ZONES_AVENTURE.some((zone) => zone.id === id))
                    : []
            }
            : etatInitial().aventure,
        missions: missionsValides ? lu.missions : { date: "", boosters: {}, raretes: {} },
        miniJeu: miniJeuValide
            ? lu.miniJeu
            : (miniJeuAncienNormalise || etatInitial().miniJeu),
        progression: normaliserProgression(lu.progression),
        recompenseGrotteDate: typeof lu.recompenseGrotteDate === "string" ? lu.recompenseGrotteDate : "",
        recompenseDexCompletee: lu.recompenseDexCompletee === true
    };
}

function charger() {
    try {
        const brut = localStorage.getItem(CLE_STOCKAGE);
        if (!brut) return etatInitial();
        return normaliserEtat(JSON.parse(brut)) || etatInitial();
    } catch (erreur) {
        return etatInitial();
    }
}

let etat = charger();

function sauver() {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat));
}

async function exporterSauvegarde() {
    const contenu = {
        format: "pokedex-collection",
        version: 1,
        exporteLe: new Date().toISOString(),
        donnees: etat
    };
    const fichier = new Blob([JSON.stringify(contenu, null, 2)], { type: "application/json" });
    const nomFichier = "pokedex-sauvegarde-" + new Date().toISOString().slice(0, 10) + ".json";

    if (typeof window.showSaveFilePicker === "function") {
        const handle = await window.showSaveFilePicker({
            suggestedName: nomFichier,
            types: [{
                description: "Sauvegarde du Pokédex",
                accept: { "application/json": [".json"] }
            }]
        });
        const flux = await handle.createWritable();
        await flux.write(fichier);
        await flux.close();
        messageSauvegarde.textContent = "Sauvegarde enregistrée à l’emplacement choisi.";
        return;
    }

    const url = URL.createObjectURL(fichier);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = nomFichier;
    lien.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    messageSauvegarde.textContent = "Ce navigateur ne permet pas de choisir un emplacement. La sauvegarde a été téléchargée.";
}

async function importerSauvegarde(fichier) {
    if (!fichier) return;
    try {
        const contenu = JSON.parse(await fichier.text());
        if (
            !contenu
            || typeof contenu !== "object"
            || Array.isArray(contenu)
            || contenu.format !== "pokedex-collection"
            || contenu.version !== 1
        ) {
            throw new Error("Ce fichier n’est pas une sauvegarde reconnue du Pokédex.");
        }
        const donnees = contenu.donnees;
        if (
            !donnees
            || !Number.isSafeInteger(donnees.pieces)
            || donnees.pieces < 0
            || !donnees.cartes
            || typeof donnees.cartes !== "object"
            || Array.isArray(donnees.cartes)
        ) {
            throw new Error("La sauvegarde ne contient pas de collection valide.");
        }
        const cartesValides = Object.entries(donnees.cartes).every(([id, quantite]) =>
            id.length > 0 && Number.isSafeInteger(quantite) && quantite > 0
        );
        const donneesNormalisees = normaliserEtat(donnees);
        if (!cartesValides || !donneesNormalisees) {
            throw new Error("La sauvegarde contient des données invalides ou incompatibles.");
        }
        sauvegardeEnAttente = donneesNormalisees;
        const dateExport = typeof contenu.exporteLe === "string" ? new Date(contenu.exporteLe) : null;
        const dateLisible = dateExport && !Number.isNaN(dateExport.getTime())
            ? dateExport.toLocaleString("fr-FR")
            : "Date inconnue";
        nomFichierSauvegarde.textContent = fichier.name + " · exportée le " + dateLisible;
        remplirResumeSauvegarde(resumeFichierSauvegarde, donneesNormalisees);
        remplirResumeSauvegarde(resumeActuelSauvegarde, etat);
        erreurApercuSauvegarde.textContent = "";
        messageSauvegarde.textContent = "";
        apercuSauvegarde.showModal();
    } catch (erreur) {
        messageSauvegarde.textContent = erreur instanceof SyntaxError
            ? "Le fichier sélectionné n’est pas un JSON valide."
            : "Import impossible : " + erreur.message;
    }
}

function remplirResumeSauvegarde(conteneur, donnees) {
    const especes = CARTES.filter((carte) => donnees.cartes[carte.id] > 0).length;
    const exemplaires = Object.values(donnees.cartes).reduce((total, quantite) => total + quantite, 0);
    const lignes = [
        ["Pièces", donnees.pieces.toLocaleString("fr-FR")],
        ["Espèces découvertes", especes + " / " + CARTES.length],
        ["Cartes au total", exemplaires.toLocaleString("fr-FR")],
        ["Niveau", String(calculerNiveau(donnees.progression.xp).niveau)]
    ];

    conteneur.replaceChildren();
    lignes.forEach(([libelle, valeur]) => {
        conteneur.append(el("dt", "", libelle), el("dd", "", valeur));
    });
}

function el(tag, classe, texte) {
    const noeud = document.createElement(tag);
    if (classe) noeud.className = classe;
    if (texte != null) noeud.textContent = texte;
    return noeud;
}

function numero(carte) {
    return "#" + String(carte.numero).padStart(3, "0");
}

/**
 * URL de base de l'app (dossier de script.js).
 * Méthode la plus fiable sur GitHub Pages + PWA installée (évite les chemins cassés).
 */
function baseApplication() {
    const scripts = document.querySelectorAll("script[src]");
    for (const script of scripts) {
        const attr = script.getAttribute("src") || "";
        if (!/script\.js(\?|$)/i.test(attr)) continue;
        try {
            const absolue = new URL(script.src, window.location.href);
            return absolue.href.replace(/script\.js(\?.*)?$/i, "");
        } catch (_) { /* continue */ }
    }
    try {
        const page = new URL(window.location.href);
        let path = page.pathname || "/";
        if (!path.endsWith("/")) {
            path = /\.html?$/i.test(path) ? path.replace(/[^/]+$/, "") : path + "/";
        }
        return page.origin + path;
    } catch (_) {
        return "./";
    }
}

function urlAsset(...segments) {
    const rel = segments.filter(Boolean).join("/").replace(/^\/+/, "");
    try {
        return new URL(rel, baseApplication()).href;
    } catch (_) {
        return baseApplication() + rel;
    }
}

function creerArtPokemon(carte) {
    const art = el("div", "art");
    const image = document.createElement("img");
    const id = carte && carte.id ? String(carte.id) : "";
    const candidats = [
        urlAsset("images/pokemon/" + id + ".png"),
        urlAsset("images/pokemon/" + id + ".jpg"),
        urlAsset("images/pokemon/" + id + ".jpeg"),
        urlAsset("images/pokemon/" + id + ".webp")
    ];
    let indexCandidat = 0;
    image.alt = "Illustration de " + (carte && carte.nom ? carte.nom : id);
    image.loading = "lazy";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer-when-downgrade";
    const essayerSuivant = () => {
        indexCandidat += 1;
        if (indexCandidat < candidats.length) {
            image.src = candidats[indexCandidat];
            return;
        }
        image.remove();
        art.textContent = (TYPES[carte.type] && TYPES[carte.type].symbole) || "✦";
    };
    image.addEventListener("error", essayerSuivant);
    image.src = candidats[0];
    art.append(image);
    return art;
}

function peindre(noeud, carte) {
    const type = TYPES[carte.type];
    const rarete = RARETES[carte.rarete];
    noeud.style.setProperty("--type", type.couleur);
    noeud.style.setProperty("--rarete", rarete.couleur);
}

function normaliser(texte) {
    return texte.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function rareteAuHasard(poids) {
    const total = ORDRE_RARETES.reduce((somme, rarete) => somme + (poids[rarete] || 0), 0);
    let tirage = Math.random() * total;
    for (const rarete of ORDRE_RARETES) {
        tirage -= poids[rarete] || 0;
        if (tirage <= 0) return rarete;
    }
    return "commune";
}

function carteDeRarete(rarete) {
    const pool = CARTES.filter((carte) => carte.rarete === rarete);
    const source = pool.length ? pool : CARTES;
    return source[Math.floor(Math.random() * source.length)];
}

function ligneChances(poids) {
    return ORDRE_RARETES
        .filter((rarete) => poids[rarete] > 0)
        .map((rarete) => RARETES[rarete].label + " " + poids[rarete])
        .join(" · ");
}

function calculerNiveau(xpTotal) {
    let niveau = 1;
    let xpRestant = Math.min(xpTotal, XP_MAX);
    let xpRequis = XP_NIVEAU_INITIAL;
    while (niveau < NIVEAU_MAX && xpRestant >= xpRequis) {
        xpRestant -= xpRequis;
        niveau += 1;
        xpRequis += XP_AUGMENTATION_PAR_NIVEAU;
    }
    if (niveau === NIVEAU_MAX) return { niveau, xpRestant: 0, xpRequis: 1 };
    return { niveau, xpRestant, xpRequis };
}

function titrePourNiveau(niveau) {
    return TITRES_PROGRESSION
        .filter((titre) => titre.niveau <= niveau)
        .slice(-1)[0];
}

function valeurObjectifProgression(mesure) {
    if (mesure === "especes") {
        return CARTES.filter((carte) => (etat.cartes[carte.id] || 0) > 0).length;
    }
    if (mesure === "boosters") return etat.progression.boostersOuverts;
    if (mesure === "victoires") return etat.progression.victoiresMemoire;
    if (mesure === "echanges") return etat.progression.echangesRealises;
    return 0;
}

function ajouterExperienceJoueur(points) {
    if (!Number.isSafeInteger(points) || points <= 0) return 0;

    const ancienNiveau = calculerNiveau(etat.progression.xp).niveau;
    const xpGagne = Math.min(points, XP_MAX - etat.progression.xp);
    if (xpGagne <= 0) return 0;
    etat.progression.xp += xpGagne;
    notificationsProgression.push("+" + xpGagne + " XP.");
    const nouveauNiveau = calculerNiveau(etat.progression.xp).niveau;
    if (nouveauNiveau > ancienNiveau) {
        const niveauxGagnes = nouveauNiveau - ancienNiveau;
        const piecesGagnees = niveauxGagnes * PIECES_PAR_NIVEAU;
        etat.pieces += piecesGagnees;
        notificationsProgression.push(
            niveauxGagnes + " cadre" + (niveauxGagnes > 1 ? "s" : "")
            + " ajouté" + (niveauxGagnes > 1 ? "s" : "") + " à la Galerie."
        );
        if (titrePourNiveau(nouveauNiveau).niveau > titrePourNiveau(ancienNiveau).niveau) {
            notificationsProgression.push("Nouveau titre : " + titrePourNiveau(nouveauNiveau).titre + ".");
        }
        notificationsProgression.push(
            "Niveau " + nouveauNiveau + " atteint : +" + piecesGagnees + " pièces."
        );
    }
    return xpGagne;
}


function ajouterExperience(points) {
    if (!Number.isSafeInteger(points) || points <= 0) return;
    ajouterExperienceJoueur(points);
    ajouterExperienceEquipe(points);
}

function actualiserObjectifsProgression() {
    let modifie = false;
    OBJECTIFS_PROGRESSION.forEach((objectif) => {
        if (
            etat.progression.objectifs[objectif.id]
            || valeurObjectifProgression(objectif.mesure) < objectif.objectif
        ) return;

        etat.progression.objectifs[objectif.id] = true;
        etat.pieces += objectif.pieces;
        ajouterExperience(objectif.xp);
        notificationsProgression.push(
            "Objectif « " + objectif.titre + " » accompli : +" + objectif.xp
            + " XP et +" + objectif.pieces + " pièces."
        );
        modifie = true;
    });
    return modifie;
}

function creerResumeProgression() {
    const niveau = calculerNiveau(etat.progression.xp);
    const niveauMaximal = niveau.niveau === NIVEAU_MAX;
    const resume = el("a", "resume-progression");
    resume.href = "#progression";
    resume.append(
        el("span", "resume-progression-titre", "Niveau " + niveau.niveau + " · " + titrePourNiveau(niveau.niveau).titre)
    );
    const barre = el("progress", "barre-xp");
    barre.max = niveauMaximal ? 1 : niveau.xpRequis;
    barre.value = niveauMaximal ? 1 : niveau.xpRestant;
    barre.setAttribute(
        "aria-label",
        niveauMaximal ? "Niveau maximum atteint" : "Progression vers le niveau " + (niveau.niveau + 1)
    );
    resume.append(
        barre,
        el(
            "span",
            "resume-progression-xp",
            niveauMaximal
                ? XP_MAX.toLocaleString("fr-FR") + " / " + XP_MAX.toLocaleString("fr-FR") + " XP · Maximum"
                : niveau.xpRestant + " / " + niveau.xpRequis + " XP"
        )
    );
    return resume;
}

function creerNoeudSvg(nom, attributs) {
    const noeud = document.createElementNS("http://www.w3.org/2000/svg", nom);
    Object.entries(attributs).forEach(([cle, valeur]) => noeud.setAttribute(cle, valeur));
    return noeud;
}

function creerIllustrationCadre(niveau, paysage) {
    const svg = creerNoeudSvg("svg", { viewBox: "0 0 640 360", role: "img" });
    svg.setAttribute("aria-label", paysage + " — illustration du cadre niveau " + niveau);

    const teinte = (niveau * 47) % 360;
    const gradientId = "ciel-cadre-" + niveau;
    const defs = creerNoeudSvg("defs", {});
    const ciel = creerNoeudSvg("linearGradient", {
        id: gradientId,
        x1: "0",
        y1: "0",
        x2: "0",
        y2: "1"
    });
    ciel.append(
        creerNoeudSvg("stop", { offset: "0%", "stop-color": "hsl(" + teinte + " 64% 18%)" }),
        creerNoeudSvg("stop", { offset: "100%", "stop-color": "hsl(" + ((teinte + 38) % 360) + " 76% 57%)" })
    );
    defs.append(ciel);
    svg.append(defs);
    svg.append(creerNoeudSvg("rect", { width: "640", height: "360", fill: "url(#" + gradientId + ")" }));

    const ajouter = (nom, attributs) => svg.append(creerNoeudSvg(nom, attributs));
    const couleur = (decalage = 0) => "hsl(" + ((teinte + decalage) % 360) + " 62% ";
    const titre = paysage.toLowerCase();
    const soleilX = 105 + (niveau * 73) % 430;
    const soleilY = 64 + (niveau * 19) % 48;

    ajouter("circle", { cx: String(soleilX), cy: String(soleilY), r: "34", fill: "#fff1a8", opacity: "0.9" });
    for (let index = 0; index < 18; index += 1) {
        ajouter("circle", {
            cx: String(30 + (index * 83 + niveau * 19) % 590),
            cy: String(24 + (index * 37 + niveau * 11) % 145),
            r: index % 5 === 0 ? "2.5" : "1.3",
            fill: "#fff7d6",
            opacity: "0.72"
        });
    }

    const scene = titre.includes("forêt") || titre.includes("bois")
        ? "foret"
        : titre.includes("lac") || titre.includes("fjord") || titre.includes("rivière") || titre.includes("oasis")
            ? "lac"
            : titre.includes("cascade")
                ? "cascade"
                : titre.includes("île") || titre.includes("archipel") || titre.includes("baie") || titre.includes("rivage")
                    ? "iles"
                    : titre.includes("désert") || titre.includes("dune") || titre.includes("canyon")
                        ? "desert"
                        : titre.includes("volcan") || titre.includes("cratère")
                            ? "volcan"
                            : titre.includes("grotte")
                                ? "grotte"
                                : titre.includes("pont")
                                    ? "pont"
                                    : titre.includes("temple")
                                        ? "temple"
                                        : titre.includes("falaise") || titre.includes("pics") || titre.includes("sommet") || titre.includes("mont")
                                            ? "montagne"
                                            : titre.includes("ciel") || titre.includes("couronne") || titre.includes("étoile") || titre.includes("constellation") || titre.includes("astre")
                                                ? "ciel"
                                                : titre.includes("jardin") || titre.includes("prairie") || titre.includes("prairie") || titre.includes("vallée") || titre.includes("vallon") || titre.includes("plateau")
                                                    ? "vallee"
                                                    : titre.includes("mer") || titre.includes("océan")
                                                        ? "mer"
                                                        : titre.includes("marais")
                                                            ? "marais"
                                                            : "general";

    if (scene === "foret") {
        ajouter("rect", { x: "0", y: "230", width: "640", height: "130", fill: couleur(155) + "18%)" });
        for (let index = 0; index < 13; index += 1) {
            const x = index * 52 - 15;
            ajouter("rect", { x: String(x + 20), y: "200", width: "10", height: "90", fill: "#40251d" });
            ajouter("path", { d: "M" + x + " 220 L" + (x + 25) + " 125 L" + (x + 50) + " 220Z", fill: couleur(145) + "34%)" });
        }
        if (titre.includes("champignon")) {
            [[130, 260], [430, 280], [540, 245]].forEach(([x, y]) => {
                ajouter("rect", { x: String(x), y: String(y), width: "12", height: "42", rx: "6", fill: "#f3d8a8" });
                ajouter("ellipse", { cx: String(x + 6), cy: String(y), rx: "38", ry: "18", fill: "#ca79ba" });
            });
        }
    } else if (scene === "lac") {
        ajouter("path", { d: "M0 220 L120 150 L230 215 L350 130 L470 210 L640 145 L640 360 L0 360Z", fill: couleur(205) + "30%)" });
        ajouter("rect", { x: "0", y: "220", width: "640", height: "140", fill: "#78b6c9", opacity: "0.88" });
        for (let index = 0; index < 7; index += 1) {
            ajouter("path", { d: "M" + (35 + index * 84) + " " + (255 + index % 3 * 18) + " q30 -12 60 0", fill: "none", stroke: "#d7f4ef", "stroke-width": "4", opacity: "0.55" });
        }
    } else if (scene === "cascade") {
        ajouter("rect", { x: "0", y: "0", width: "640", height: "360", fill: couleur(200) + "28%)" });
        ajouter("path", { d: "M390 0 L520 0 L495 360 L425 360Z", fill: "#c9edf1", opacity: "0.92" });
        ajouter("path", { d: "M410 330 Q470 275 535 330 Q580 360 640 330 L640 360 L390 360Z", fill: "#68aeca" });
    } else if (scene === "iles") {
        ajouter("rect", { x: "0", y: "245", width: "640", height: "115", fill: "#3a9fb5" });
        [[90, 240], [320, 225], [535, 250]].forEach(([x, y]) => {
            ajouter("ellipse", { cx: String(x), cy: String(y), rx: "82", ry: "28", fill: couleur(145) + "32%)" });
            ajouter("rect", { x: String(x - 5), y: String(y - 52), width: "10", height: "56", fill: "#5a3a27" });
            ajouter("circle", { cx: String(x), cy: String(y - 62), rx: "38", fill: "#67a35a" });
        });
    } else if (scene === "desert") {
        ajouter("rect", { x: "0", y: "210", width: "640", height: "150", fill: "#bd7d46" });
        ajouter("path", { d: "M0 290 Q180 195 355 290 T640 265 L640 360 L0 360Z", fill: "#dea75d" });
        ajouter("path", { d: "M0 330 Q230 250 470 330 T640 315 L640 360 L0 360Z", fill: "#8d5538", opacity: "0.75" });
    } else if (scene === "volcan") {
        ajouter("path", { d: "M70 360 L290 105 L390 360Z", fill: "#4f3d4d" });
        ajouter("path", { d: "M240 170 L290 105 L340 170Z", fill: "#f5b85c" });
        ajouter("ellipse", { cx: "290", cy: "105", rx: "55", ry: "18", fill: "#6b4852" });
    } else if (scene === "grotte") {
        ajouter("rect", { x: "0", y: "220", width: "640", height: "140", fill: "#27264a" });
        ajouter("path", { d: "M0 0 L180 0 L150 360 L0 360Z", fill: "#17162d" });
        ajouter("path", { d: "M640 0 L470 0 L500 360 L640 360Z", fill: "#17162d" });
        [[235, 260, 16], [310, 310, 24], [390, 250, 18], [455, 300, 12]].forEach(([x, y, r]) => {
            ajouter("circle", { cx: String(x), cy: String(y), r: String(r), fill: "#78d9d1", opacity: "0.82" });
        });
    } else if (scene === "pont") {
        ajouter("rect", { x: "0", y: "245", width: "640", height: "115", fill: "#5d86a1" });
        ajouter("path", { d: "M80 270 Q320 70 560 270", fill: "none", stroke: "#e1c58c", "stroke-width": "28" });
        for (let x = 120; x <= 520; x += 80) {
            ajouter("line", { x1: String(x), y1: "260", x2: String(x), y2: "315", stroke: "#8f704d", "stroke-width": "8" });
        }
    } else if (scene === "temple") {
        ajouter("rect", { x: "0", y: "260", width: "640", height: "100", fill: couleur(155) + "28%)" });
        ajouter("rect", { x: "170", y: "155", width: "300", height: "145", fill: "#a7a0bd" });
        ajouter("rect", { x: "210", y: "195", width: "220", height: "105", fill: "#36304d" });
        ajouter("path", { d: "M145 155 L320 45 L495 155Z", fill: "#d5c6df" });
        for (let x = 195; x <= 445; x += 50) ajouter("rect", { x: String(x), y: "175", width: "16", height: "125", fill: "#c6b8cb" });
    } else if (scene === "montagne") {
        ajouter("path", { d: "M0 360 L120 180 L220 360Z", fill: couleur(210) + "28%)" });
        ajouter("path", { d: "M170 360 L360 75 L540 360Z", fill: couleur(220) + "32%)" });
        ajouter("path", { d: "M305 165 L360 75 L416 168 L390 150 L360 108 L330 150Z", fill: "#eef4f7" });
        ajouter("path", { d: "M430 360 L540 150 L640 360Z", fill: couleur(225) + "24%)" });
    } else if (scene === "ciel") {
        ajouter("circle", { cx: "320", cy: "180", r: "72", fill: "#f7e58a", opacity: "0.9" });
        ajouter("path", { d: "M0 260 Q160 210 320 260 T640 250 L640 360 L0 360Z", fill: couleur(215) + "25%)" });
    } else if (scene === "vallee") {
        ajouter("path", { d: "M0 360 L0 210 Q160 130 320 220 Q480 95 640 210 L640 360Z", fill: couleur(145) + "34%)" });
        ajouter("path", { d: "M0 360 L0 275 Q170 220 320 290 Q480 200 640 270 L640 360Z", fill: couleur(155) + "27%)" });
        if (titre.includes("moulins")) {
            [[470, 205], [535, 250]].forEach(([x, y]) => {
                ajouter("rect", { x: String(x), y: String(y), width: "22", height: "65", fill: "#d5c4a1" });
                ajouter("circle", { cx: String(x + 11), cy: String(y), r: "34", fill: "none", stroke: "#e6d9b7", "stroke-width": "7" });
                ajouter("line", { x1: String(x + 11), y1: String(y - 34), x2: String(x + 11), y2: String(y + 34), stroke: "#e6d9b7", "stroke-width": "5" });
                ajouter("line", { x1: String(x - 23), y1: String(y), x2: String(x + 45), y2: String(y), stroke: "#e6d9b7", "stroke-width": "5" });
            });
        }
    } else if (scene === "mer") {
        ajouter("rect", { x: "0", y: "210", width: "640", height: "150", fill: "#257a95" });
        for (let index = 0; index < 8; index += 1) {
            ajouter("path", { d: "M" + (index * 90 - 30) + " " + (250 + index % 2 * 35) + " q45 -25 90 0", fill: "none", stroke: "#b9edf0", "stroke-width": "8", opacity: "0.55" });
        }
    } else if (scene === "marais") {
        ajouter("rect", { x: "0", y: "220", width: "640", height: "140", fill: "#315c55" });
        ajouter("rect", { x: "0", y: "250", width: "640", height: "110", fill: "#1f4546", opacity: "0.8" });
        for (let index = 0; index < 10; index += 1) {
            const x = 25 + index * 64;
            ajouter("path", { d: "M" + x + " 260 q15 -80 30 0", fill: "none", stroke: "#74a866", "stroke-width": "7" });
        }
    } else {
        ajouter("path", { d: "M0 360 L0 230 Q150 150 320 240 Q470 130 640 220 L640 360Z", fill: couleur(180) + "30%)" });
        ajouter("path", { d: "M0 360 L0 290 Q180 230 350 300 Q500 240 640 290 L640 360Z", fill: couleur(210) + "20%)" });
    }

    return svg;
}

function renderGalerieCadres() {
    const niveau = calculerNiveau(etat.progression.xp).niveau;
    progressionGalerieCadresEl.textContent = niveau + " / " + NIVEAU_MAX + " cadres débloqués";
    galerieCadresEl.replaceChildren();

    for (let niveauCadre = 1; niveauCadre <= NIVEAU_MAX; niveauCadre += 1) {
        const paysage = PAYSAGES_CADRES[niveauCadre - 1];
        const debloque = niveauCadre <= niveau;
        const article = el("article", "carte-cadre" + (debloque ? " debloque" : " verrouille"));
        article.style.setProperty("--cadre-teinte", String((niveauCadre * 47) % 360));

        const visuel = el("div", "visuel-cadre" + (debloque ? "" : " verrouille"));
        if (debloque) {
            visuel.append(creerIllustrationCadre(niveauCadre, paysage));
        } else {
            visuel.append(el("span", "illustration-verrouillee", "Illustration masquée"));
        }
        article.append(
            el("p", "niveau-cadre", "Niveau " + niveauCadre),
            visuel,
            el("h3", "", paysage),
            el("p", "statut-cadre", debloque ? "Débloqué" : "Débloqué au niveau " + niveauCadre)
        );
        galerieCadresEl.append(article);
    }
}

function renderPieces() {
    piecesEl.textContent = etat.pieces + " pièces";
}

function renderEnergieAventure() {
    if (!energieNavEl) return;
    energieNavEl.textContent = "⚡ " + etat.aventure.energie + "/" + ENERGIE_MAX_AVENTURE;
    energieNavEl.title = "Énergie : " + etat.aventure.energie + " sur " + ENERGIE_MAX_AVENTURE;
    energieNavEl.setAttribute(
        "aria-label",
        "Énergie : " + etat.aventure.energie + " sur " + ENERGIE_MAX_AVENTURE
    );
}

function renderEssences() {
    if (!essencesNavEl) return;
    essencesNavEl.textContent = "✧ " + (etat.essences || 0);
    essencesNavEl.title = "Essences disponibles pour entraîner tes Pokémon";
    essencesNavEl.setAttribute("aria-label", (etat.essences || 0) + " Essences disponibles");
}

function renderProgressionZonesAventure() {
    const zonesExplorees = etat.aventure.zonesTerminees.length;
    const totalZones = ZONES_AVENTURE.length;
    const pourcentage = zonesExplorees / totalZones * 100;

    progressionJeu.textContent = zonesExplorees + "/" + totalZones + " zones explorées";
    progressionZonesAventure.setAttribute("aria-valuenow", String(zonesExplorees));
    progressionZonesAventure.setAttribute(
        "aria-valuetext",
        zonesExplorees + " sur " + totalZones + " zones explorées"
    );
    remplissageZonesAventure.style.width = pourcentage + "%";
}

function renderStats() {
    const uniques = CARTES.filter((carte) => etat.cartes[carte.id]).length;
    const exemplaires = Object.values(etat.cartes).reduce((somme, nombre) => somme + nombre, 0);
    const pourcentage = Math.round((uniques / CARTES.length) * 100);

    statsEl.replaceChildren();

    const barre = el("div", "progression");
    const remplissage = el("span");
    remplissage.style.width = pourcentage + "%";
    barre.append(remplissage);

    const chiffres = el("div", "chiffres");
    chiffres.append(
        blocChiffre(uniques + "/" + CARTES.length, "espèces découvertes"),
        blocChiffre(String(exemplaires), "cartes au total"),
        blocChiffre(pourcentage + " %", "du Pokédex")
    );

    const parRarete = el("div", "par-rarete");
    ORDRE_RARETES.forEach((rarete) => {
        const total = CARTES.filter((carte) => carte.rarete === rarete).length;
        const obtenu = CARTES.filter((carte) => carte.rarete === rarete && etat.cartes[carte.id]).length;
        const bloc = el("p");
        bloc.append(el("strong", "", obtenu + "/" + total), el("small", "", RARETES[rarete].label));
        parRarete.append(bloc);
    });

    statsEl.append(barre, chiffres, parRarete, creerResumeProgression());
}

const BASE_STATS_PAR_RARETE = {
    commune: 42,
    "peu-commune": 52,
    rare: 64,
    epique: 78,
    legendaire: 92
};

function variationStatStable(id, indexStat) {
    let hash = 0;
    const cle = id + ":" + indexStat;
    for (let i = 0; i < cle.length; i += 1) hash = (hash * 31 + cle.charCodeAt(i)) >>> 0;
    return (hash % 17) - 8;
}

function statsEffectivesPokemon(id) {
    const carte = CARTES.find((candidate) => candidate.id === id);
    const cles = ["pv", "attaque", "defense", "attaqueSpeciale", "vitesse"];
    if (!carte) {
        return Object.fromEntries(cles.map((cle) => [cle, 0]));
    }
    const base = BASE_STATS_PAR_RARETE[carte.rarete] || 42;
    const niveau = calculerNiveau(experiencePokemon(id)).niveau;
    const multiplicateurNiveau = 1 + (niveau - 1) * 0.018;
    const ameliorations = ameliorationsPokemon(id);
    const resultat = {};
    cles.forEach((cle, index) => {
        const variation = variationStatStable(id, index);
        const bonusPourcent = BONUS_STATS[ameliorations.stats[cle] || 0] || 0;
        resultat[cle] = Math.round((base + variation) * multiplicateurNiveau * (1 + bonusPourcent / 100));
    });
    return resultat;
}

const LIBELLES_STATS_EQUIPE = [
    ["pv", "PV", "Points de vie"],
    ["attaque", "Attaque", "Attaque"],
    ["defense", "Défense", "Défense"],
    ["attaqueSpeciale", "Att. spéciale", "Attaque spéciale"],
    ["vitesse", "Vitesse", "Vitesse"]
];

function pointsForValues(valeurs, _points, cx, cy, rayon, total) {
    return valeurs.map((valeur, index) => {
        const angle = (-Math.PI / 2) + index * (Math.PI * 2 / total);
        const facteur = Math.max(0.035, Math.min(1, valeur));
        return [cx + Math.cos(angle) * rayon * facteur, cy + Math.sin(angle) * rayon * facteur];
    });
}

function creerPanneauGraphiquesInteractifs(id, ameliorations) {
    const stats = statsEffectivesPokemon(id);
    const maximumAffichage = 140;
    const nomPokemon = CARTES.find((c) => c.id === id)?.nom || "ce Pokémon";
    const paliers = Object.values(ameliorations.stats || {}).reduce((total, valeur) => total + (valeur || 0), 0);
    const panneau = el("div", "panneau-graphiques-equipe");
    const outils = el("div", "outils-graphiques-equipe");
    const boutonRadar = el("button", "bouton secondaire actif-graphique", "Radar");
    const boutonBarres = el("button", "bouton secondaire", "Barres");
    const boutonMixte = el("button", "bouton secondaire", "Les deux");
    boutonRadar.type = "button";
    boutonBarres.type = "button";
    boutonMixte.type = "button";
    outils.append(boutonRadar, boutonBarres, boutonMixte);
    const infoActive = el("p", "info-stat-active-equipe", "Survole ou clique une stat pour la détailler.");
    const zoneRadar = el("div", "zone-radar-equipe");
    const zoneBarres = el("div", "barres-stats-equipe");
    zoneBarres.hidden = true;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 360 300");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Diagramme radar interactif des statistiques de " + nomPokemon);
    svg.classList.add("diagramme-stats-equipe");
    const cx = 180, cy = 135, rayon = 92;
    const creer = (tag, attrs, texte) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, String(value)));
        if (texte !== undefined) node.textContent = texte;
        return node;
    };
    const points = (facteur) => LIBELLES_STATS_EQUIPE.map((_, index) => {
        const angle = (-Math.PI / 2) + index * (Math.PI * 2 / LIBELLES_STATS_EQUIPE.length);
        return [cx + Math.cos(angle) * rayon * facteur, cy + Math.sin(angle) * rayon * facteur];
    });
    [0.25, 0.5, 0.75, 1].forEach((niveau) => {
        svg.append(creer("polygon", { points: points(niveau).map((p) => p.join(",")).join(" "), class: "grille-radar-equipe" }));
    });
    points(1).forEach(([x, y]) => svg.append(creer("line", { x1: cx, y1: cy, x2: x, y2: y, class: "axe-radar-equipe" })));
    const valeurs = LIBELLES_STATS_EQUIPE.map(([cle]) => stats[cle] || 0);
    const facteurs = valeurs.map((valeur) => Math.max(0.04, Math.min(1, valeur / maximumAffichage)));
    const coords = pointsForValues(facteurs, null, cx, cy, rayon, LIBELLES_STATS_EQUIPE.length);
    const surface = creer("polygon", { points: coords.map((p) => p.join(",")).join(" "), class: "surface-radar-equipe" });
    svg.append(surface);

    const pointsInteractifs = [];
    const barresInteractives = [];
    let indexActif = null;

    const majSelection = (index) => {
        indexActif = index;
        pointsInteractifs.forEach((point, i) => {
            point.classList.toggle("point-radar-actif", i === index);
            point.setAttribute("r", i === index ? "8" : "5");
        });
        barresInteractives.forEach((barre, i) => {
            barre.classList.toggle("barre-stat-active", i === index);
        });
        if (index === null) {
            infoActive.textContent = "Survole ou clique une stat pour la détailler.";
            return;
        }
        const [cle, court, long] = LIBELLES_STATS_EQUIPE[index];
        const niveauStat = ameliorations.stats[cle] || 0;
        const bonus = BONUS_STATS[niveauStat] || 0;
        infoActive.innerHTML = "<strong>" + long + "</strong> : <span>" + valeurs[index] + "</span> · bonus entraînement +" + bonus + "% (niv. " + niveauStat + "/4)";
    };

    LIBELLES_STATS_EQUIPE.forEach(([cle, court, long], index) => {
        const angle = (-Math.PI / 2) + index * (Math.PI * 2 / LIBELLES_STATS_EQUIPE.length);
        const xLabel = cx + Math.cos(angle) * 122;
        const yLabel = cy + Math.sin(angle) * 122;
        const anchor = xLabel < cx - 10 ? "end" : (xLabel > cx + 10 ? "start" : "middle");
        const label = creer("text", {
            x: xLabel,
            y: yLabel - 6,
            class: "label-radar-equipe",
            "text-anchor": anchor,
            "dominant-baseline": "middle"
        }, court);
        const valeurTexte = creer("text", {
            x: xLabel,
            y: yLabel + 10,
            class: "valeur-radar-equipe",
            "text-anchor": anchor,
            "dominant-baseline": "middle"
        }, String(valeurs[index]));
        svg.append(label, valeurTexte);

        const [x, y] = coords[index];
        const hit = creer("circle", {
            cx: x,
            cy: y,
            r: 16,
            class: "hit-radar-equipe"
        });
        const point = creer("circle", {
            cx: x,
            cy: y,
            r: 5,
            class: "point-radar-equipe",
            "data-stat": cle
        });
        point.style.setProperty("--delai", (index * 60) + "ms");
        const activer = () => majSelection(index);
        hit.addEventListener("mouseenter", activer);
        hit.addEventListener("focus", activer);
        hit.addEventListener("click", (event) => {
            event.stopPropagation();
            majSelection(indexActif === index ? null : index);
        });
        hit.setAttribute("tabindex", "0");
        hit.setAttribute("role", "button");
        hit.setAttribute("aria-label", long + " : " + valeurs[index]);
        svg.append(hit, point);
        pointsInteractifs.push(point);

        const ligne = el("div", "barre-stat-equipe");
        ligne.tabIndex = 0;
        ligne.setAttribute("role", "button");
        ligne.setAttribute("aria-label", long + " : " + valeurs[index]);
        const etiquette = el("div", "etiquette-barre-stat");
        etiquette.append(el("strong", "", court), el("span", "", String(valeurs[index])));
        const piste = el("div", "piste-barre-stat");
        const remplissage = el("div", "remplissage-barre-stat");
        const pourcent = Math.max(4, Math.min(100, Math.round((valeurs[index] / maximumAffichage) * 100)));
        remplissage.style.setProperty("--largeur-cible", pourcent + "%");
        remplissage.style.setProperty("--delai", (index * 70) + "ms");
        piste.append(remplissage);
        ligne.append(etiquette, piste);
        ligne.addEventListener("mouseenter", activer);
        ligne.addEventListener("focus", activer);
        ligne.addEventListener("click", (event) => {
            event.stopPropagation();
            majSelection(indexActif === index ? null : index);
        });
        zoneBarres.append(ligne);
        barresInteractives.push(ligne);
    });

    svg.append(creer("text", {
        x: cx,
        y: 285,
        class: "legende-radar-equipe",
        "text-anchor": "middle"
    }, "Stats effectives · entraînement " + paliers + "/20 · clique pour figer"));
    zoneRadar.append(svg);

    const appliquerVue = (mode) => {
        zoneRadar.hidden = mode === "barres";
        zoneBarres.hidden = mode === "radar";
        boutonRadar.classList.toggle("actif-graphique", mode === "radar" || mode === "mixte");
        boutonBarres.classList.toggle("actif-graphique", mode === "barres" || mode === "mixte");
        boutonMixte.classList.toggle("actif-graphique", mode === "mixte");
        if (mode === "mixte") {
            zoneRadar.hidden = false;
            zoneBarres.hidden = false;
        }
    };
    boutonRadar.addEventListener("click", (event) => { event.stopPropagation(); appliquerVue("radar"); });
    boutonBarres.addEventListener("click", (event) => { event.stopPropagation(); appliquerVue("barres"); });
    boutonMixte.addEventListener("click", (event) => { event.stopPropagation(); appliquerVue("mixte"); });

    panneau.append(outils, infoActive, zoneRadar, zoneBarres);
    requestAnimationFrame(() => panneau.classList.add("panneau-graphiques-pret"));
    return panneau;
}

function renderEquipe() {
    if (!resumeEquipePageEl || !grilleEquipePageEl) return;
    const nombre = etat.equipe.length;
    resumeEquipePageEl.textContent = nombre + " / 3 Pokémon sélectionnés";
    grilleEquipePageEl.replaceChildren();

    if (!nombre) {
        const vide = el("article", "equipe-page-vide");
        vide.append(
            el("div", "symbole-equipe-vide", "✦"),
            el("h3", "", "Ton équipe est encore vide"),
            el("p", "", "Ouvre une fiche dans le Pokédex et sélectionne « Ajouter à l’équipe ». Tu peux choisir jusqu’à trois espèces."),
        );
        grilleEquipePageEl.append(vide);
        return;
    }

    const ordreAffichage = [...etat.equipe];
    if (equipeEtendueId && ordreAffichage.includes(equipeEtendueId)) {
        ordreAffichage.sort((a, b) => {
            if (a === equipeEtendueId) return -1;
            if (b === equipeEtendueId) return 1;
            return etat.equipe.indexOf(a) - etat.equipe.indexOf(b);
        });
    }

    ordreAffichage.forEach((id) => {
        const carte = CARTES.find((candidate) => candidate.id === id);
        if (!carte) return;
        const article = el("article", "carte-equipe-page");
        peindre(article, carte);
        const entete = el("div", "entete-carte-equipe-page");
        entete.append(el("span", "rarete-equipe-page", RARETES[carte.rarete].label));
        const art = creerArtPokemon(carte);
        art.classList.add("art-equipe-page");
        const nom = el("h3", "", carte.nom);
        const type = el("p", "type-equipe-page", carte.type);
        const xp = experiencePokemon(id);
        const progression = calculerNiveau(xp);
        const niveau = el("div", "niveau-equipe-page");
        niveau.append(
            el("strong", "", "Niveau " + progression.niveau),
            el("span", "", progression.niveau >= NIVEAU_MAX
                ? "Niveau maximum · " + xp.toLocaleString("fr-FR") + " XP"
                : xp.toLocaleString("fr-FR") + " XP au total · " + progression.xpRestant + "/" + progression.xpRequis + " vers le prochain niveau")
        );
        const barre = el("progress", "barre-xp-equipe-page");
        barre.max = progression.niveau >= NIVEAU_MAX ? 1 : progression.xpRequis;
        barre.value = progression.niveau >= NIVEAU_MAX ? 1 : progression.xpRestant;
        barre.setAttribute("aria-label", "Expérience de " + carte.nom);
        const ameliorations = ameliorationsPokemon(id);
        const paliersStats = Object.values(ameliorations.stats).reduce((total, valeur) => total + valeur, 0);
        const resumeAmeliorations = el("p", "resume-ameliorations-equipe-page", "Entraînement : " + paliersStats + "/20 améliorations de statistiques · " + Object.values(ameliorations.attaques).filter((valeur) => valeur > 0).length + " attaques améliorées");
        const actions = el("div", "actions-equipe-page");
        const estEtendue = equipeEtendueId === id;
        article.classList.toggle("carte-equipe-etendue", estEtendue);
        article.setAttribute("aria-expanded", String(estEtendue));
        const basculerDetails = () => {
            equipeEtendueId = equipeEtendueId === id ? null : id;
            renderEquipe();
        };
        const boutonStats = el("button", "bouton bouton-diagramme-equipe", estEtendue ? "Masquer le diagramme" : "Voir le diagramme des stats");
        boutonStats.type = "button";
        boutonStats.addEventListener("click", (event) => {
            event.stopPropagation();
            basculerDetails();
        });
        const gerer = el("button", "bouton", "Fiche et attaques");
        gerer.type = "button";
        gerer.addEventListener("click", (event) => { event.stopPropagation(); ouvrirDetail(id); });
        const retirer = el("button", "bouton secondaire", "Retirer");
        retirer.type = "button";
        retirer.addEventListener("click", (event) => {
            event.stopPropagation();
            etat.equipe = etat.equipe.filter((membre) => membre !== id);
            if (equipeEtendueId === id) equipeEtendueId = null;
            sauver();
            renderEquipe();
            renderMiniJeu();
        });
        actions.append(boutonStats, gerer, retirer);
        article.append(entete, art, nom, type, niveau, barre, resumeAmeliorations, actions);
        if (estEtendue) {
            const entrainement = el("section", "detail-entrainement-equipe");
            entrainement.append(el("h4", "", "Graphiques des statistiques"));
            entrainement.append(creerPanneauGraphiquesInteractifs(id, ameliorations));
            entrainement.append(el("h4", "sous-titre-entrainement-equipe", "Entraînement"));
            const commandes = el("div", "commandes-entrainement-equipe");
            LIBELLES_STATS_EQUIPE.forEach(([cle, , libelle]) => {
                const niveauStat = ameliorations.stats[cle] || 0;
                const ligne = el("div", "ligne-entrainement-equipe");
                const info = el("div", "info-entrainement-equipe");
                info.append(el("strong", "", libelle), el("span", "", "+" + BONUS_STATS[niveauStat] + "% · Niveau " + niveauStat + "/4"));
                const bouton = el("button", "bouton secondaire", niveauStat >= 4 ? "Maximum" : "Améliorer · " + COUTS_STATS[niveauStat] + " ✧");
                bouton.type = "button";
                bouton.disabled = niveauStat >= 4 || (etat.essences || 0) < COUTS_STATS[niveauStat];
                bouton.addEventListener("click", (event) => { event.stopPropagation(); acheterAmeliorationStat(id, cle, true); });
                ligne.append(info, bouton);
                commandes.append(ligne);
            });
            entrainement.append(commandes);
            article.append(entrainement);
        }
        grilleEquipePageEl.append(article);
    });

    for (let index = nombre; index < 3; index += 1) {
        const emplacement = el("div", "emplacement-equipe-page");
        emplacement.append(el("span", "", "+"), el("strong", "", "Emplacement libre"), el("small", "", "Choisis un Pokémon dans le Pokédex"));
        grilleEquipePageEl.append(emplacement);
    }
}

function renderProgression() {
    const niveau = calculerNiveau(etat.progression.xp);
    const niveauMaximal = niveau.niveau === NIVEAU_MAX;
    const titre = titrePourNiveau(niveau.niveau);
    const prochainTitre = TITRES_PROGRESSION.find((element) => element.niveau > niveau.niveau);
    niveauProgressionEl.textContent = String(niveau.niveau);
    titreProgressionEl.textContent = titre.titre;
    prochainTitreProgressionEl.textContent = prochainTitre
        ? "Prochain titre : " + prochainTitre.titre + " au niveau " + prochainTitre.niveau + "."
        : "Tous les titres sont débloqués.";
    experienceProgressionEl.textContent = niveauMaximal
        ? "Niveau maximum · " + XP_MAX.toLocaleString("fr-FR") + " XP"
        : niveau.xpRestant + " / " + niveau.xpRequis + " XP vers le niveau suivant";
    barreXpProgressionEl.max = niveauMaximal ? 1 : niveau.xpRequis;
    barreXpProgressionEl.value = niveauMaximal ? 1 : niveau.xpRestant;
    resumeStatistiquesProgressionEl.replaceChildren(
        el("p", "", valeurObjectifProgression("especes") + " espèces découvertes"),
        el("p", "", etat.progression.boostersOuverts + " boosters ouverts"),
        el("p", "", etat.progression.victoiresMemoire + " victoires au mini-jeu"),
        el("p", "", etat.progression.echangesRealises + " échanges effectués")
    );

    listeObjectifsProgressionEl.replaceChildren();
    OBJECTIFS_PROGRESSION.forEach((objectif) => {
        const valeur = valeurObjectifProgression(objectif.mesure);
        const termine = etat.progression.objectifs[objectif.id];
        const article = el("article", "objectif-progression");
        const barre = el("progress", "barre-objectif-progression");
        barre.max = objectif.objectif;
        barre.value = Math.min(valeur, objectif.objectif);
        barre.setAttribute("aria-label", "Progression : " + objectif.titre);
        article.append(
            el("h4", "", objectif.titre),
            el("p", "objectif-progression-description", valeur + " / " + objectif.objectif),
            barre,
            el(
                "p",
                termine ? "objectif-progression-recompense obtenu" : "objectif-progression-recompense",
                termine
                    ? "Accompli · récompense reçue"
                    : "Récompense : " + objectif.xp + " XP et " + objectif.pieces + " pièces"
            )
        );
        listeObjectifsProgressionEl.append(article);
    });

    messageProgressionEl.textContent = notificationsProgression.join(" ");
    notificationsProgression = [];
}

function blocChiffre(valeur, libelle) {
    const bloc = el("p");
    bloc.append(el("strong", "", valeur), el("span", "", libelle));
    return bloc;
}

function renderBoosters() {
    listeBoosters.replaceChildren();

    BOOSTERS.forEach((booster) => {
        const article = el("article", "paquet");
        const dos = el("div", "dos-paquet");
        dos.style.setProperty("--fond", booster.fond);
        dos.append(el("span", "", "5 CARTES"));

        const bouton = el("button", "bouton", etat.pieces >= booster.prix ? "Ouvrir" : "Pas assez de pièces");
        bouton.type = "button";
        bouton.dataset.booster = booster.id;
        bouton.disabled = etat.pieces < booster.prix;

        article.append(
            dos,
            el("h3", "", booster.nom),
            el("p", "", booster.texte),
            el("p", "prix", booster.prix + " pièces"),
            el("p", "chances", "Chances sur 100 : " + ligneChances(booster.poids)),
            bouton
        );
        listeBoosters.append(article);
    });
}

function renderRecompenseQuotidienne() {
    const disponible = etat.recompenseGrotteDate !== dateLocale();
    boutonRecompenseGrotte.disabled = !disponible;
    boutonRecompenseGrotte.textContent = disponible
        ? "Réclamer et ouvrir le booster Grotte"
        : "Booster Grotte déjà réclamé aujourd’hui";
}

function cartesFiltrees() {
    const requete = normaliser(recherche.value.trim());
    const visibles = CARTES.filter((carte) => {
        const correspondNom = !requete || normaliser(carte.nom).includes(requete);
        const correspondType = !filtreType.value || carte.type === filtreType.value;
        const correspondRarete = !filtreRarete.value || carte.rarete === filtreRarete.value;
        const possedee = Boolean(etat.cartes[carte.id]);
        const correspondCollection = !filtreCollection.value
            || (filtreCollection.value === "possedees" ? possedee : !possedee);
        return correspondNom && correspondType && correspondRarete && correspondCollection;
    });

    if (triCartes.value === "nom") {
        visibles.sort((a, b) => a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }));
    } else if (triCartes.value === "rarete") {
        visibles.sort((a, b) =>
            ORDRE_RARETES.indexOf(b.rarete) - ORDRE_RARETES.indexOf(a.rarete)
            || a.numero - b.numero
        );
    } else if (triCartes.value === "exemplaires") {
        visibles.sort((a, b) =>
            (etat.cartes[b.id] || 0) - (etat.cartes[a.id] || 0)
            || a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" })
        );
    }

    return visibles;
}

function renderPokedex() {
    recompensePokedex.hidden = !verifierRecompensePokedex();
    renderObjectifCollection();
    const visibles = cartesFiltrees();
    const decouvertes = visibles.filter((carte) => etat.cartes[carte.id]).length;
    compteurFiltre.textContent = visibles.length + " cartes affichées · " + decouvertes + " obtenues";
    grille.replaceChildren();

    if (!visibles.length) {
        grille.append(el("p", "vide", "Aucune carte ne correspond à ces filtres."));
        return;
    }

    visibles.forEach((carte) => {
        const quantite = etat.cartes[carte.id] || 0;
        const possedee = quantite > 0;
        const carteEl = el(possedee ? "button" : "article", "carte-poke" + (possedee ? " possedee" : " verrouillee") + (fraiches.has(carte.id) ? " fraiche" : ""));
        if (possedee) carteEl.type = "button";
        carteEl.dataset.id = carte.id;
        peindre(carteEl, carte);

        const haut = el("div", "carte-haut");
        haut.append(el("span", "", numero(carte)), el("span", "", possedee ? carte.type : "Verrouillée"));

        const art = possedee ? creerArtPokemon(carte) : el("div", "art", "?");
        const nom = el("h3", "", possedee ? carte.nom : "???");
        const badge = el("span", "badge", RARETES[carte.rarete].label);
        const quantiteEl = el("p", "quantite-collection", quantite + " exemplaire" + (quantite === 1 ? "" : "s"));
        quantiteEl.setAttribute("aria-label", quantite + " exemplaire" + (quantite === 1 ? "" : "s"));

        carteEl.append(haut, art, nom, badge, quantiteEl);
        grille.append(carteEl);
    });
}

function verifierRecompensePokedex() {
    const complet = CARTES.every((carte) => etat.cartes[carte.id] > 0);
    if (complet && !etat.recompenseDexCompletee) {
        etat.recompenseDexCompletee = true;
        sauver();
    }
    return complet && etat.recompenseDexCompletee;
}

function renderObjectifCollection() {
    const valeur = valeurObjectif.value;
    if (!valeur) {
        progressionObjectif.textContent = "Choisis un objectif pour afficher ta progression.";
        detailsObjectif.hidden = true;
        return;
    }

    const estRarete = critereObjectif.value === "rarete";
    const cartesObjectif = CARTES.filter((carte) =>
        estRarete ? carte.rarete === valeur : carte.type === valeur
    );
    const cartesObtenues = cartesObjectif.filter((carte) => etat.cartes[carte.id] > 0);
    const manquantes = cartesObjectif.filter((carte) => !etat.cartes[carte.id]);
    detailsObjectif.hidden = false;
    barreProgressionObjectif.max = Math.max(cartesObjectif.length, 1);
    barreProgressionObjectif.value = cartesObtenues.length;
    progressionObjectif.textContent = cartesObjectif.length
        ? cartesObtenues.length + " / " + cartesObjectif.length + " cartes obtenues · " + manquantes.length + " à découvrir"
        : "Aucune carte ne correspond à cet objectif.";
    cartesManquantesObjectif.replaceChildren();

    if (!manquantes.length && cartesObjectif.length) {
        cartesManquantesObjectif.append(el("li", "objectif-termine", "Objectif atteint !"));
        return;
    }

    manquantes.forEach((carte) => {
        const element = el("li", "carte-manquante-objectif", numero(carte) + " · " + RARETES[carte.rarete].label);
        element.style.setProperty("--rarete", RARETES[carte.rarete].couleur);
        cartesManquantesObjectif.append(element);
    });
}

function dateLocale() {
    const date = new Date();
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

function preparerCompteurEchanges() {
    const aujourdhui = dateLocale();
    if (etat.echangesEchange.date !== aujourdhui) {
        etat.echangesEchange = { date: aujourdhui, parRarete: {} };
        return true;
    }
    return false;
}

function nombreEchangesRarete(rarete) {
    preparerCompteurEchanges();
    const nombre = etat.echangesEchange.parRarete[rarete];
    return Number.isSafeInteger(nombre) && nombre >= 0
        ? Math.min(nombre, ECHANGES_PAR_RARETE_PAR_JOUR)
        : 0;
}

function maximumEchangesAtteint(rarete) {
    return nombreEchangesRarete(rarete) >= ECHANGES_PAR_RARETE_PAR_JOUR;
}

function preparerAnnoncesEchange() {
    const aujourdhui = dateLocale();
    let modifie = false;
    modifie = preparerCompteurEchanges() || modifie;
    if (etat.annoncesEchange.date !== aujourdhui) {
        etat.annoncesEchange = { date: aujourdhui, parRarete: {} };
        modifie = true;
    }

    ORDRE_RARETES.forEach((rarete) => {
        const annonce = etat.annoncesEchange.parRarete[rarete];
        if (maximumEchangesAtteint(rarete)) {
            if (!annonce || annonce.terminee !== true) {
                etat.annoncesEchange.parRarete[rarete] = {
                    carteId: annonce && typeof annonce.carteId === "string" ? annonce.carteId : "",
                    terminee: true
                };
                modifie = true;
            }
            return;
        }

        const cartesManquantes = CARTES.filter((carte) => carte.rarete === rarete && !etat.cartes[carte.id]);
        const cartesEnDouble = CARTES.filter((carte) => carte.rarete === rarete && (etat.cartes[carte.id] || 0) > 1);
        if (!cartesManquantes.length || !cartesEnDouble.length) {
            if (annonce) {
                delete etat.annoncesEchange.parRarete[rarete];
                modifie = true;
            }
            return;
        }

        if (
            annonce
            && typeof annonce.carteId === "string"
            && typeof annonce.terminee === "boolean"
            && !annonce.terminee
            && cartesManquantes.some((carte) => carte.id === annonce.carteId)
        ) return;

        const cible = cartesManquantes[Math.floor(Math.random() * cartesManquantes.length)];
        etat.annoncesEchange.parRarete[rarete] = { carteId: cible.id, terminee: false };
        modifie = true;
    });

    if (modifie) sauver();
}

function renderEchange() {
    listeDoublons.replaceChildren();
    annoncesEchangeEl.replaceChildren();
    tarifsVente.replaceChildren();
    ORDRE_RARETES.forEach((rarete) => {
        const tarif = el("li", "tarif-vente");
        tarif.append(
            el("span", "", RARETES[rarete].label),
            el("strong", "", RARETES[rarete].prixVente + " pièces")
        );
        tarifsVente.append(tarif);
    });

    preparerAnnoncesEchange();
    const limitesEchanges = el("div", "limites-echanges");
    ORDRE_RARETES.forEach((rarete) => {
        const nombre = nombreEchangesRarete(rarete);
        const maximumAtteint = nombre >= ECHANGES_PAR_RARETE_PAR_JOUR;
        const statut = el("p", "limite-echange" + (maximumAtteint ? " maximum" : ""));
        statut.style.setProperty("--rarete", RARETES[rarete].couleur);
        statut.append(
            el("strong", "", RARETES[rarete].label),
            el("span", "", maximumAtteint
                ? "Maximum atteint · " + ECHANGES_PAR_RARETE_PAR_JOUR + "/" + ECHANGES_PAR_RARETE_PAR_JOUR
                : nombre + "/" + ECHANGES_PAR_RARETE_PAR_JOUR + " échanges aujourd’hui")
        );
        limitesEchanges.append(statut);
    });
    annoncesEchangeEl.append(limitesEchanges);

    let nombreAnnonces = 0;
    ORDRE_RARETES.forEach((rarete) => {
        if (maximumEchangesAtteint(rarete)) return;
        const annonce = etat.annoncesEchange.parRarete[rarete];
        if (!annonce || annonce.terminee) return;
        const carte = CARTES.find((candidat) => candidat.id === annonce.carteId);
        if (!carte || etat.cartes[carte.id]) return;

        const bouton = el("button", "carte-poke possedee annonce-echange");
        bouton.type = "button";
        bouton.dataset.annonce = rarete;
        peindre(bouton, carte);
        bouton.append(
            el("div", "carte-haut", "Annonce du jour"),
            creerArtPokemon(carte),
            el("h3", "", carte.nom),
            el("span", "badge", RARETES[rarete].label),
            el("p", "exemplaires", "Échange contre un doublon de même rareté")
        );
        annoncesEchangeEl.append(bouton);
        nombreAnnonces += 1;
    });

    if (!nombreAnnonces) {
        annoncesEchangeEl.append(el("p", "vide", "Aucune annonce disponible pour le moment. Une annonce apparaît si une carte de cette rareté te manque et que tu as un doublon à proposer."));
    }

    const doublons = CARTES.filter((carte) => (etat.cartes[carte.id] || 0) > 1);

    if (!doublons.length) {
        listeDoublons.append(el("p", "vide", "Aucun doublon pour le moment. Les cartes en double obtenues dans les boosters apparaîtront ici."));
        return;
    }

    doublons.forEach((carte) => {
        const exemplaires = etat.cartes[carte.id] - 1;
        const article = el("article", "carte-poke possedee");
        peindre(article, carte);
        article.append(
            el("div", "carte-haut", numero(carte)),
            creerArtPokemon(carte),
            el("h3", "", carte.nom),
            el("span", "badge", RARETES[carte.rarete].label),
            el("p", "exemplaires", exemplaires + " doublon" + (exemplaires > 1 ? "s" : ""))
        );

        const bouton = el("button", "bouton vendre-carte", "Vendre un doublon · " + RARETES[carte.rarete].prixVente + " pièces");
        bouton.type = "button";
        bouton.dataset.vendre = carte.id;
        article.append(bouton);
        listeDoublons.append(article);
    });
}

function preparerMissions() {
    const aujourdhui = dateLocale();
    let modifie = false;
    if (etat.missions.date !== aujourdhui) {
        etat.missions.date = aujourdhui;
        etat.missions.boosters = {};
        modifie = true;
    }

    BOOSTERS.forEach((booster) => {
        const mission = etat.missions.boosters[booster.id];
        if (
            mission
            && Number.isInteger(mission.progression)
            && mission.progression >= 0
            && mission.progression < OUVERTURES_PAR_MISSION
            && Number.isInteger(mission.recompenses)
            && mission.recompenses >= 0
            && mission.recompenses <= RECOMPENSES_BOOSTERS_PAR_JOUR
        ) return;

        etat.missions.boosters[booster.id] = { progression: 0, recompenses: 0 };
        modifie = true;
    });

    ORDRE_RARETES.forEach((rarete) => {
        if (typeof etat.missions.raretes[rarete] !== "boolean") {
            etat.missions.raretes[rarete] = false;
            modifie = true;
        }
    });

    if (modifie) sauver();
}

function actualiserMissions() {
    preparerMissions();
    let modifie = false;

    ORDRE_RARETES.forEach((rarete) => {
        const cartesRarete = CARTES.filter((carte) => carte.rarete === rarete);
        const complete = cartesRarete.every((carte) => (etat.cartes[carte.id] || 0) > 0);
        if (complete && !etat.missions.raretes[rarete]) {
            etat.missions.raretes[rarete] = true;
            etat.pieces += RECOMPENSES_POKEDEX[rarete];
            notificationsMissions.push("Pokédex " + RARETES[rarete].label + " complété : +" + RECOMPENSES_POKEDEX[rarete] + " pièces.");
            modifie = true;
        }
    });

    if (modifie) sauver();
}

function enregistrerOuvertureMission(booster) {
    preparerMissions();
    const mission = etat.missions.boosters[booster.id];
    if (mission.recompenses >= RECOMPENSES_BOOSTERS_PAR_JOUR) return;

    mission.progression += 1;
    if (mission.progression === OUVERTURES_PAR_MISSION) {
        mission.progression = 0;
        mission.recompenses += 1;
        etat.pieces += booster.prix;
        notificationsMissions.push(
            "Mission " + booster.nom + " terminée : +" + booster.prix + " pièces."
        );
    }
}

function renderMissions() {
    listeMissions.replaceChildren();

    BOOSTERS.forEach((booster) => {
        const mission = etat.missions.boosters[booster.id];
        const article = el("article", "mission");
        const terminee = mission.recompenses >= RECOMPENSES_BOOSTERS_PAR_JOUR;
        if (terminee) article.classList.add("mission-terminee");
        const progression = el("div", "mission-barre");
        const remplissage = el("span");
        remplissage.style.width = (mission.progression / OUVERTURES_PAR_MISSION * 100) + "%";
        progression.append(remplissage);

        article.append(
            el("p", "mission-cadence", "Mission quotidienne"),
            el("h4", "", booster.nom),
            el("p", "", "Ouvrir " + OUVERTURES_PAR_MISSION + " fois ce booster."),
            progression,
            el(
                "p",
                "mission-etat",
                terminee
                    ? RECOMPENSES_BOOSTERS_PAR_JOUR + "/" + RECOMPENSES_BOOSTERS_PAR_JOUR + " récompenses reçues aujourd'hui"
                    : mission.progression + "/" + OUVERTURES_PAR_MISSION + " ouvertures · " + mission.recompenses + "/" + RECOMPENSES_BOOSTERS_PAR_JOUR + " récompenses aujourd'hui"
            ),
            el("p", "mission-recompense", "Récompense : " + booster.prix + " pièces")
        );
        if (terminee) article.append(el("p", "mission-terminee-bandeau", "Mission terminée"));
        listeMissions.append(article);
    });

    ORDRE_RARETES.forEach((rarete) => {
        const cartesRarete = CARTES.filter((carte) => carte.rarete === rarete);
        const obtenues = cartesRarete.filter((carte) => (etat.cartes[carte.id] || 0) > 0).length;
        const recompenseRecue = etat.missions.raretes[rarete];
        const complete = obtenues === cartesRarete.length;
        const statut = recompenseRecue
            ? (complete ? "Complétée · récompense reçue" : "Récompense reçue · " + obtenues + "/" + cartesRarete.length + " Pokémon")
            : (complete ? "Complétée" : obtenues + "/" + cartesRarete.length + " Pokémon");
        const article = el("article", "mission");
        if (complete) article.classList.add("mission-terminee");
        article.append(
            el("p", "mission-cadence", "Mission unique"),
            el("h4", "", "Pokédex " + RARETES[rarete].label),
            el("p", "", "Obtenir tous les Pokémon de cette rareté."),
            el("p", "mission-etat", statut),
            el("p", "mission-recompense", "Récompense : " + RECOMPENSES_POKEDEX[rarete] + " pièces")
        );
        if (complete) article.append(el("p", "mission-terminee-bandeau", "Mission terminée"));
        listeMissions.append(article);
    });

    if (notificationsMissions.length) {
        messageMissions.textContent = notificationsMissions.join(" ");
        notificationsMissions = [];
    }
}

function preparerAventure() {
    if (!etat.aventure) {
        etat.aventure = etatInitial().aventure;
    }

    let modifie = false;
    const maintenant = Date.now();
    if (!Number.isFinite(etat.aventure.prochaineRecharge)) {
        etat.aventure.prochaineRecharge = maintenant + DUREE_REGEN_AVENTURE;
        modifie = true;
    }

    if (maintenant >= etat.aventure.prochaineRecharge) {
        const cycles = Math.floor((maintenant - etat.aventure.prochaineRecharge) / DUREE_REGEN_AVENTURE) + 1;
        const avant = etat.aventure.energie;
        etat.aventure.energie = Math.min(
            ENERGIE_MAX_AVENTURE,
            etat.aventure.energie + cycles * ENERGIE_REGEN_AVENTURE
        );
        etat.aventure.prochaineRecharge += cycles * DUREE_REGEN_AVENTURE;
        modifie = avant !== etat.aventure.energie || modifie;
    }

    if (modifie) sauver();
    renderEnergieAventure();
}

function zoneDebloquee(index) {
    if (index === 0) return true;
    return etat.aventure.zonesTerminees.includes(ZONES_AVENTURE[index - 1].id);
}

function renderCarteAventure() {
    const carte = el("section", "carte-aventure");
    const entete = el("div", "carte-aventure-entete");
    const progression = el("p", "zone-aventure-numero",
        etat.aventure.zonesTerminees.length + " / " + ZONES_AVENTURE.length + " étapes découvertes"
    );
    const legende = el("p", "legende-carte-aventure", "Le chemin se dévoile au fil de tes victoires.");
    entete.append(el("div", "", "Sentier des gardiens"), progression, legende);

    const nombreRangees = Math.ceil(ZONES_AVENTURE.length / 2);
    const chemin = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    chemin.classList.add("chemin-carte-aventure");
    chemin.setAttribute("viewBox", "0 0 1000 " + nombreRangees * 250);
    chemin.setAttribute("preserveAspectRatio", "none");
    chemin.setAttribute("aria-hidden", "true");
    const positionZone = (index) => {
        const rangee = Math.floor(index / 2);
        const ordreDansRangee = index % 2;
        const colonne = rangee % 2 === 0 ? ordreDansRangee : 1 - ordreDansRangee;
        return {
            x: colonne === 0 ? 250 : 750,
            y: rangee * 250 + 125
        };
    };
    const traces = ZONES_AVENTURE.slice(0, -1).map((_, index) => {
        const depart = positionZone(index);
        const arrivee = positionZone(index + 1);
        if (depart.y === arrivee.y) {
            const ecart = arrivee.x - depart.x;
            return "M " + depart.x + " " + depart.y
                + " C " + (depart.x + ecart * 0.3) + " " + depart.y
                + " " + (arrivee.x - ecart * 0.3) + " " + arrivee.y
                + " " + arrivee.x + " " + arrivee.y;
        }
        const direction = depart.x > 500 ? 1 : -1;
        const ecartVertical = arrivee.y - depart.y;
        return "M " + depart.x + " " + depart.y
            + " C " + (depart.x + direction * 150) + " " + (depart.y + ecartVertical * 0.3)
            + " " + (arrivee.x + direction * 150) + " " + (arrivee.y - ecartVertical * 0.3)
            + " " + arrivee.x + " " + arrivee.y;
    });
    traces.forEach((trace, index) => {
        const segment = document.createElementNS("http://www.w3.org/2000/svg", "path");
        segment.classList.add("chemin-carte-segment");
        if (etat.aventure.zonesTerminees.includes(ZONES_AVENTURE[index].id)) {
            segment.classList.add("chemin-carte-ouvert");
        }
        segment.setAttribute("d", trace);
        chemin.append(segment);
    });
    carte.append(entete, chemin);

    ZONES_AVENTURE.forEach((zone, index) => {
        const debloquee = zoneDebloquee(index);
        const terminee = etat.aventure.zonesTerminees.includes(zone.id);
        const statut = terminee ? "terminée" : (debloquee ? "à explorer" : "verrouillée");
        const article = el("article", "zone-aventure noeud-carte-aventure"
            + (debloquee ? " debloquee" : " verrouillee")
            + (terminee ? " exploree" : ""));
        const rangee = Math.floor(index / 2);
        const ordreDansRangee = index % 2;
        const colonne = rangee % 2 === 0 ? ordreDansRangee : 1 - ordreDansRangee;
        article.style.gridRow = String(rangee + 2);
        article.style.gridColumn = String(colonne + 1);
        article.setAttribute("aria-label", "Zone " + (index + 1) + " : " + statut);
        if (debloquee && !terminee) article.setAttribute("aria-current", "step");

        const adversaire = CARTES.find((carteCandidate) => carteCandidate.id === zone.carteId);
        article.append(
            el("div", "zone-aventure-haut", debloquee ? zone.symbole : "🔒"),
            el("p", "zone-aventure-numero", "Zone " + (index + 1)),
            el("h3", "", debloquee ? zone.nom : "Étape à découvrir"),
            el("p", "zone-aventure-adversaire", debloquee
                ? "Gardien : " + (adversaire ? adversaire.nom : "Pokémon mystérieux")
                : "Poursuis le sentier pour révéler ce lieu.")
        );

        if (debloquee) {
            article.append(el("p", "force-zone-aventure", "Force du gardien " + zone.force));
            const bouton = el("button", "bouton zone-aventure-bouton", terminee ? "Rejouer · " + zone.cout + " énergie" : "Affronter · " + zone.cout + " énergie");
            bouton.type = "button";
            bouton.dataset.zoneAventure = zone.id;
            if (etat.aventure.energie < zone.cout) {
                bouton.disabled = true;
                bouton.title = "Il te faut " + zone.cout + " points d’énergie pour partir.";
            }
            article.append(bouton);
        } else {
            article.append(el("p", "zone-aventure-verrou", "À découvrir"));
        }
        carte.append(article);
    });
    contenuJeu.append(carte);
}

const AVANTAGES_TYPES = {
    Plante: ["Eau", "Sol", "Roche"],
    Feu: ["Plante", "Insecte", "Acier", "Glace"],
    Eau: ["Feu", "Sol", "Roche"],
    Insecte: ["Plante", "Psy", "Ténèbres"],
    "Fée": ["Combat", "Dragon", "Ténèbres"],
    Spectre: ["Psy", "Spectre"],
    Poison: ["Plante", "Fée"],
    Sol: ["Électrik", "Feu", "Poison", "Roche", "Acier"],
    Combat: ["Normal", "Roche", "Acier", "Glace", "Ténèbres"],
    "Électrik": ["Eau", "Vol"],
    Roche: ["Feu", "Insecte", "Vol", "Glace"],
    Dragon: ["Dragon"],
    "Ténèbres": ["Psy", "Spectre"],
    Psy: ["Combat", "Poison"],
    Vol: ["Plante", "Insecte", "Combat"],
    Glace: ["Plante", "Sol", "Vol", "Dragon"],
    Acier: ["Fée", "Glace", "Roche"]
};

const FAIBLESSES_TYPES = {
    Normal: ["Combat"], Feu: ["Eau", "Sol", "Roche"], Eau: ["Plante", "Électrik"],
    Plante: ["Feu", "Glace", "Poison", "Vol", "Insecte"], "Électrik": ["Sol"],
    Glace: ["Feu", "Combat", "Roche", "Acier"], Combat: ["Vol", "Psy", "Fée"],
    Poison: ["Sol", "Psy"], Sol: ["Eau", "Plante", "Glace"], Vol: ["Électrik", "Glace", "Roche"],
    Psy: ["Insecte", "Spectre", "Ténèbres"], Insecte: ["Feu", "Vol", "Roche"],
    Roche: ["Eau", "Plante", "Combat", "Sol", "Acier"], Spectre: ["Spectre", "Ténèbres"],
    Dragon: ["Glace", "Dragon", "Fée"], "Ténèbres": ["Combat", "Insecte", "Fée"],
    Acier: ["Feu", "Combat", "Sol"], "Fée": ["Poison", "Acier"]
};
const RESISTANCES_TYPES = {
    Normal: [], Feu: ["Feu", "Plante", "Glace", "Insecte", "Acier", "Fée"],
    Eau: ["Feu", "Eau", "Glace", "Acier"], Plante: ["Eau", "Électrik", "Plante", "Sol"],
    "Électrik": ["Électrik", "Vol", "Acier"], Glace: ["Glace"],
    Combat: ["Insecte", "Roche", "Ténèbres"], Poison: ["Plante", "Combat", "Poison", "Insecte", "Fée"],
    Sol: ["Poison", "Roche"], Vol: ["Plante", "Combat", "Insecte"],
    Psy: ["Combat", "Psy"], Insecte: ["Plante", "Combat", "Sol"],
    Roche: ["Normal", "Feu", "Poison", "Vol"], Spectre: ["Poison", "Insecte"],
    Dragon: ["Feu", "Eau", "Électrik", "Plante"], "Ténèbres": ["Spectre", "Ténèbres"],
    Acier: ["Normal", "Plante", "Glace", "Vol", "Psy", "Insecte", "Roche", "Dragon", "Acier", "Fée"],
    "Fée": ["Combat", "Insecte", "Ténèbres"]
};
const IMMUNITES_TYPES = {
    Normal: ["Spectre"], Sol: ["Électrik"], Vol: ["Sol"], Spectre: ["Normal", "Combat"],
    "Ténèbres": ["Psy"], Acier: ["Poison"], "Fée": ["Dragon"]
};

function multiplicateurTypeAttaque(typeAttaque, typeDefense) {
    if ((IMMUNITES_TYPES[typeDefense] || []).includes(typeAttaque)) return 0;
    if ((FAIBLESSES_TYPES[typeDefense] || []).includes(typeAttaque)) return 1.5;
    if ((RESISTANCES_TYPES[typeDefense] || []).includes(typeAttaque)) return 0.5;
    return 1;
}

function classeEfficaciteType(multiplicateur) {
    if (multiplicateur === 0) return "immunite";
    if (multiplicateur > 1) return "super-efficace";
    if (multiplicateur < 1) return "peu-efficace";
    return "neutre";
}

function libelleEfficaciteType(multiplicateur) {
    if (multiplicateur === 0) return "Sans effet";
    if (multiplicateur > 1) return "Super efficace";
    if (multiplicateur < 1) return "Peu efficace";
    return "Efficacité normale";
}

function creerRoueTypes(typeDefense) {
    const types = Object.keys(TYPES);
    const svgNS = "http://www.w3.org/2000/svg";
    const conteneur = el("div", "roue-types-combat");
    const titre = el("h4", "titre-roue-types", "Roue des types");
    const sousTitre = el("p", "sous-titre-roue-types", "Contre " + typeDefense + " · clique un type pour le détail");
    const info = el("p", "info-roue-types", "Les types en vert sont super efficaces contre ce gardien.");
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 320 320");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Roue des types contre " + typeDefense);
    svg.classList.add("svg-roue-types");
    const creer = (tag, attrs, texte) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, String(value)));
        if (texte !== undefined) node.textContent = texte;
        return node;
    };
    const cx = 160, cy = 160, rayonExterne = 132, rayonInterne = 48;
    svg.append(creer("circle", { cx, cy, r: rayonExterne + 8, class: "fond-roue-types" }));
    types.forEach((typeAttaque, index) => {
        const debut = (-Math.PI / 2) + index * (Math.PI * 2 / types.length);
        const fin = debut + (Math.PI * 2 / types.length);
        const multiplicateur = multiplicateurTypeAttaque(typeAttaque, typeDefense);
        const classe = classeEfficaciteType(multiplicateur);
        const x1 = cx + Math.cos(debut) * rayonInterne;
        const y1 = cy + Math.sin(debut) * rayonInterne;
        const x2 = cx + Math.cos(debut) * rayonExterne;
        const y2 = cy + Math.sin(debut) * rayonExterne;
        const x3 = cx + Math.cos(fin) * rayonExterne;
        const y3 = cy + Math.sin(fin) * rayonExterne;
        const x4 = cx + Math.cos(fin) * rayonInterne;
        const y4 = cy + Math.sin(fin) * rayonInterne;
        const grandArc = (fin - debut) > Math.PI ? 1 : 0;
        const d = [
            "M", x1, y1,
            "L", x2, y2,
            "A", rayonExterne, rayonExterne, 0, grandArc, 1, x3, y3,
            "L", x4, y4,
            "A", rayonInterne, rayonInterne, 0, grandArc, 0, x1, y1,
            "Z"
        ].join(" ");
        const secteur = creer("path", {
            d,
            class: "secteur-roue-types " + classe,
            "data-type": typeAttaque,
            tabindex: "0",
            role: "button",
            "aria-label": typeAttaque + " : " + libelleEfficaciteType(multiplicateur)
        });
        secteur.style.setProperty("--couleur-type", TYPES[typeAttaque].couleur);
        const activer = () => {
            info.innerHTML = "<strong>" + TYPES[typeAttaque].symbole + " " + typeAttaque
                + "</strong> → " + typeDefense + " : <span class=\"eff-" + classe + "\">"
                + libelleEfficaciteType(multiplicateur) + " (×" + multiplicateur + ")</span>";
            svg.querySelectorAll(".secteur-roue-types").forEach((node) => node.classList.remove("secteur-actif"));
            secteur.classList.add("secteur-actif");
        };
        secteur.addEventListener("mouseenter", activer);
        secteur.addEventListener("focus", activer);
        secteur.addEventListener("click", (event) => { event.stopPropagation(); activer(); });
        svg.append(secteur);
        const angleMilieu = (debut + fin) / 2;
        const xr = cx + Math.cos(angleMilieu) * ((rayonInterne + rayonExterne) / 2);
        const yr = cy + Math.sin(angleMilieu) * ((rayonInterne + rayonExterne) / 2);
        svg.append(creer("text", {
            x: xr,
            y: yr,
            class: "label-secteur-roue",
            "text-anchor": "middle",
            "dominant-baseline": "middle"
        }, TYPES[typeAttaque].symbole));
    });
    svg.append(creer("circle", { cx, cy, r: rayonInterne - 2, class: "centre-roue-types" }));
    svg.append(creer("text", {
        x: cx,
        y: cy - 6,
        class: "centre-roue-symbole",
        "text-anchor": "middle",
        "dominant-baseline": "middle"
    }, TYPES[typeDefense]?.symbole || "●"));
    svg.append(creer("text", {
        x: cx,
        y: cy + 14,
        class: "centre-roue-nom",
        "text-anchor": "middle",
        "dominant-baseline": "middle"
    }, typeDefense));
    conteneur.append(titre, sousTitre, svg, info);
    const legende = el("div", "legende-roue-types");
    [
        ["super-efficace", "Super efficace"],
        ["neutre", "Normal"],
        ["peu-efficace", "Peu efficace"],
        ["immunite", "Sans effet"]
    ].forEach(([classe, texte]) => {
        const item = el("span", "item-legende-roue " + classe);
        item.textContent = texte;
        legende.append(item);
    });
    conteneur.append(legende);
    return conteneur;
}

function puissanceCarteAventure(carte, adversaire) {
    const indiceRarete = ORDRE_RARETES.indexOf(carte.rarete);
    const niveau = calculerNiveau(experiencePokemon(carte.id)).niveau;
    let puissance = indiceRarete * 2 + 2 + Math.floor((niveau - 1) / 5);
    const multiplicateur = multiplicateurTypeAttaque(carte.type, adversaire.type);
    if (multiplicateur > 1) puissance += 5;
    else if (multiplicateur === 0) puissance -= 3;
    else if (multiplicateur < 1) puissance -= 1;
    if (carte.type === adversaire.type) puissance += 1;
    puissance += Math.floor((bonusStatPokemon(carte.id, "attaque") + bonusStatPokemon(carte.id, "attaqueSpeciale")) / 4);
    return Math.max(1, puissance);
}

function pointsDeVieGardien(zone) {
    const index = Math.max(0, ZONES_AVENTURE.findIndex((candidate) => candidate.id === zone.id));
    return Math.round(95 + zone.force * 9 + index * 2.2);
}

function degatsBaseGardien(zone) {
    return 11 + zone.force + Math.floor(zone.force / 4);
}

function renderCombatAventure(zoneId) {
    const zone = ZONES_AVENTURE.find((candidate) => candidate.id === zoneId);
    if (!zone) return;
    const adversaire = CARTES.find((candidate) => candidate.id === zone.carteId)
        || CARTES.find((candidate) => candidate.rarete === (zone.force >= 10 ? "legendaire" : "commune"))
        || CARTES[0];

    const bloc = el("section", "combat-aventure");
    bloc.append(
        el("p", "zone-aventure-numero", "Zone " + (ZONES_AVENTURE.indexOf(zone) + 1)),
        el("h3", "", zone.nom)
    );

    const duel = el("div", "combat-aventure-duel");
    const carteAdversaire = el("article", "carte-poke adversaire-aventure");
    peindre(carteAdversaire, adversaire);
    const enTeteGardien = el("div", "carte-haut");
    enTeteGardien.append(
        el("span", "", "Gardien de la zone"),
        el("strong", "force-gardien", "Force " + zone.force)
    );
    carteAdversaire.append(
        enTeteGardien,
        creerArtPokemon(adversaire),
        el("h3", "", adversaire.nom),
        el("span", "badge", adversaire.type + " · " + RARETES[adversaire.rarete].label),
        el("p", "resume-force-gardien", "PV estimés " + pointsDeVieGardien(zone) + " · Dégâts de base ≈ " + degatsBaseGardien(zone))
    );

    const cartesPossedees = CARTES
        .filter((candidate) => estDansEquipe(candidate.id) && (etat.cartes[candidate.id] || 0) > 0)
        .sort((a, b) => puissanceCarteAventure(b, adversaire) - puissanceCarteAventure(a, adversaire))
        .slice(0, 6);

    const choix = el("div", "choix-combat-aventure");
    if (!cartesPossedees.length) {
        choix.append(el("p", "vide", etat.equipe.length ? "Ton équipe ne contient aucun Pokémon disponible." : "Ajoute jusqu’à 3 Pokémon depuis les fiches de ton Pokédex avant de combattre."));
    } else {
        cartesPossedees.forEach((carte) => {
            const puissance = puissanceCarteAventure(carte, adversaire);
            const multiplicateur = multiplicateurTypeAttaque(carte.type, adversaire.type);
            const bouton = el("button", "carte-poke choix-aventure");
            bouton.type = "button";
            bouton.dataset.combatAventure = carte.id;
            bouton.dataset.zoneAventure = zone.id;
            peindre(bouton, carte);
            bouton.append(
                el("div", "carte-haut", "Puissance " + puissance),
                creerArtPokemon(carte),
                el("h3", "", carte.nom),
                el("span", "badge", carte.type + " · " + RARETES[carte.rarete].label),
                el("span", "badge-efficacite-choix " + classeEfficaciteType(multiplicateur), libelleEfficaciteType(multiplicateur))
            );
            choix.append(bouton);
        });
    }

    const retour = el("button", "bouton secondaire", "Retour aux zones");
    retour.type = "button";
    retour.dataset.retourAventure = "1";

    duel.append(carteAdversaire, creerRoueTypes(adversaire.type));
    bloc.append(duel, el("h4", "", "Choisis ton Pokémon"), choix, retour);
    contenuJeu.append(bloc);
}

function affronterZoneAventure(zoneId, carteId) {
    const zone = ZONES_AVENTURE.find((candidate) => candidate.id === zoneId);
    const zoneIndex = ZONES_AVENTURE.indexOf(zone);
    const carte = CARTES.find((candidate) => candidate.id === carteId);
    if (
        combatAventureEnCours
        || !zone
        || !zoneDebloquee(zoneIndex)
        || !carte
        || (etat.cartes[carte.id] || 0) <= 0
        || !estDansEquipe(carte.id)
    ) return;
    if (etat.aventure.energie < zone.cout) {
        messageJeu.textContent = "Énergie insuffisante : cette zone coûte " + zone.cout + " points.";
        return;
    }

    const adversaire = CARTES.find((candidate) => candidate.id === zone.carteId)
        || CARTES.find((candidate) => candidate.rarete === (zone.force >= 10 ? "legendaire" : "commune"))
        || CARTES[0];
    const puissance = puissanceCarteAventure(carte, adversaire);
    combatAventureEnCours = true;
    etat.aventure.energie -= zone.cout;
    sauver();
    renderEnergieAventure();
    montrerAnimationCombatAventure({
        zone,
        carte,
        adversaire,
        puissance,
        coutEnergie: zone.cout
    });
}

function montrerAnimationCombatAventure(resultat) {
    zoneAventureSelectionnee = resultat.zone.id;
    progressionJeu.textContent = etat.aventure.zonesTerminees.length
        + "/" + ZONES_AVENTURE.length + " zones explorées";

    const multiplicateurPv = 1 + bonusStatPokemon(resultat.carte.id, "pv") / 100;
    const pointsDeVieJoueur = Math.round((90 + resultat.puissance * 5) * multiplicateurPv);
    const pointsDeVieAdversaire = pointsDeVieGardien(resultat.zone);
    combatAventureActif = {
        ...resultat,
        ambiancePrecedente: ["ambiance-matin", "ambiance-jour", "ambiance-soir", "ambiance-nuit"]
            .filter((ambiance) => document.body.classList.contains(ambiance)),
        pvJoueurMax: pointsDeVieJoueur,
        pvJoueur: pointsDeVieJoueur,
        pvAdversaireMax: pointsDeVieAdversaire,
        pvAdversaire: pointsDeVieAdversaire,
        tour: 1,
        bloque: false,
        termine: false,
        animation: "entree",
        fx: { type: "entree" },
        action: "Le gardien apparaît. À toi de jouer !"
    };
    combatAventureActif.ambiancePrecedente.forEach((ambiance) => document.body.classList.remove(ambiance));
    document.documentElement.classList.add("combat-immersif-actif");
    dessinerAreneCombatAventure();
}

function creerJaugeVieCombat(nom, pointsDeVie, maximum, camp) {
    const panneau = el("div", "jauge-vie-combat " + camp);
    const entete = el("div", "entete-jauge-vie-combat");
    entete.append(el("strong", "", nom), el("span", "", pointsDeVie + " / " + maximum + " PV"));
    const piste = el("div", "piste-vie-combat");
    const remplissage = el("div", "remplissage-vie-combat");
    const ratio = maximum > 0 ? Math.max(0, Math.min(100, (pointsDeVie / maximum) * 100)) : 0;
    remplissage.style.width = ratio + "%";
    if (ratio <= 25) remplissage.classList.add("critique");
    else if (ratio <= 50) remplissage.classList.add("faible");
    piste.append(remplissage);
    const barre = el("progress", "barre-vie-combat");
    barre.max = maximum;
    barre.value = pointsDeVie;
    barre.setAttribute("aria-label", "Points de vie de " + nom);
    barre.hidden = true;
    panneau.append(entete, piste, barre);
    return panneau;
}

function dessinerAreneCombatAventure() {
    const combat = combatAventureActif;
    if (!combat) return;
    const ancienneArene = document.querySelector(".combat-plein-ecran");
    // L'animation d'entrée ne doit jouer qu'à l'ouverture initiale du combat.
    // Sinon, chaque attaque fait brièvement réapparaître l'écran situé derrière l'arène.
    const miseAJourCombat = Boolean(ancienneArene);
    if (ancienneArene) ancienneArene.remove();

    const arene = el("section", "arene-combat-aventure combat-plein-ecran" + (miseAJourCombat ? " mise-a-jour-combat" : ""));
    arene.setAttribute("role", "dialog");
    arene.setAttribute("aria-modal", "true");
    arene.setAttribute("aria-labelledby", "titre-arene-combat");

    const decor = el("div", "decors-arene-aventure");
    decor.setAttribute("aria-hidden", "true");
    decor.append(
        el("div", "gradins-arene-aventure"),
        el("div", "projecteurs-arene-aventure"),
        el("div", "terrain-arene-aventure"),
        el("div", "cercle-arene-aventure")
    );

    const titre = el("header", "titre-arene-aventure");
    const titreZone = el("div");
    const nomZone = el("h3", "", combat.zone.nom);
    nomZone.id = "titre-arene-combat";
    titreZone.append(
        el("p", "zone-aventure-numero", "Zone " + (ZONES_AVENTURE.indexOf(combat.zone) + 1) + " · Tour " + combat.tour),
        nomZone
    );
    const abandonner = el("button", "bouton quitter-combat", "Abandonner");
    abandonner.type = "button";
    abandonner.disabled = combat.bloque;
    abandonner.dataset.abandonnerCombat = "1";
    titre.append(titreZone, abandonner);

    const jauges = el("div", "jauges-combat");
    jauges.append(
        creerJaugeVieCombat(combat.carte.nom, combat.pvJoueur, combat.pvJoueurMax, "jauge-joueur"),
        creerJaugeVieCombat(combat.adversaire.nom, combat.pvAdversaire, combat.pvAdversaireMax, "jauge-adversaire")
    );

    const combatants = el("div", "combatants-aventure");
    combatants.setAttribute("aria-label", "Ton Pokémon face au gardien");
    const joueur = el("article", "combatant-aventure combatant-joueur");
    peindre(joueur, combat.carte);
    joueur.append(
        el("p", "role-combatant", "Ton Pokémon"),
        creerArtPokemon(combat.carte),
        el("h4", "", combat.carte.nom),
        el("p", "puissance-combatant", "Puissance " + combat.puissance)
    );
    const adversaire = el("article", "combatant-aventure combatant-adversaire");
    peindre(adversaire, combat.adversaire);
    adversaire.append(
        el("p", "role-combatant", "Gardien"),
        creerArtPokemon(combat.adversaire),
        el("h4", "", combat.adversaire.nom),
        el("p", "puissance-combatant", "Force " + combat.zone.force)
    );
    combatants.append(joueur, el("span", "vers-combat-aventure", "VS"), adversaire);

    const fx = combat.fx || {};
    const coucheFx = el("div", "couche-fx-combat");
    coucheFx.setAttribute("aria-hidden", "true");
    if (combat.animation === "joueur") {
        joueur.classList.add(fx.miss ? "attaque-ratee" : "attaque-gagnante");
        if (!fx.miss) adversaire.classList.add("subit-defaite");
        if (fx.miss) adversaire.classList.add("esquive-combat");
        arene.classList.add("secousse-legere");
        if (fx.superEfficace) arene.classList.add("flash-super-efficace");
        const projectile = el("div", "projectile-combat projectile-joueur" + (fx.speciale ? " projectile-special" : ""));
        if (fx.couleurType) projectile.style.setProperty("--couleur-fx", fx.couleurType);
        coucheFx.append(projectile);
        if (fx.degats > 0) {
            const chiffre = el("div", "chiffre-degats-combat adversaire" + (fx.superEfficace ? " critique" : (fx.peuEfficace ? " faible" : "")));
            chiffre.textContent = "-" + fx.degats;
            adversaire.append(chiffre);
            const impact = el("div", "impact-combat adversaire");
            if (fx.couleurType) impact.style.setProperty("--couleur-fx", fx.couleurType);
            adversaire.append(impact);
        } else if (fx.miss) {
            adversaire.append(el("div", "chiffre-degats-combat adversaire faible", "0"));
        } else if (fx.soin) {
            const chiffre = el("div", "chiffre-degats-combat joueur soin");
            chiffre.textContent = "+" + fx.soin;
            joueur.append(chiffre);
            joueur.classList.add("soin-combat");
        } else if (fx.effet) {
            joueur.classList.add("buff-combat");
            joueur.append(el("div", "etincelles-buff-combat"));
        }
    } else if (combat.animation === "adversaire") {
        joueur.classList.add("subit-defaite");
        adversaire.classList.add("attaque-gagnante");
        arene.classList.add("secousse-forte");
        const projectile = el("div", "projectile-combat projectile-adversaire");
        coucheFx.append(projectile);
        if (fx.degats > 0) {
            const chiffre = el("div", "chiffre-degats-combat joueur");
            chiffre.textContent = "-" + fx.degats;
            joueur.append(chiffre);
            joueur.append(el("div", "impact-combat joueur"));
        }
    } else if (combat.animation === "entree") {
        joueur.classList.add("entree-combatant-joueur");
        adversaire.classList.add("entree-combatant-adversaire");
        arene.classList.add("ouverture-combat");
    }
    combatants.append(coucheFx);

    const commandes = el("div", "commandes-combat");
    const action = el("p", "action-combat-aventure", combat.action);
    action.setAttribute("aria-live", "polite");
    commandes.append(action);

    if (!combat.termine) {
        const attaques = attaquesPokemon(combat.carte);
        const progressionAttaques = ameliorationsPokemon(combat.carte.id);
        const choixAttaques = el("div", "choix-attaques-combat");
        attaques.forEach((attaque, index) => {
            const niveau = progressionAttaques.attaques[attaque.id] || 0;
            const bouton = el("button", "attaque-combat" + (attaque.categorie === "speciale" ? " attaque-speciale" : ""));
            bouton.type = "button";
            bouton.dataset.attaqueCombat = String(index);
            bouton.disabled = combat.bloque;
            bouton.append(
                el("strong", "", attaque.nom + (attaque.effetCombat ? " · Soutien" : " · " + puissanceActuelleAttaque(combat.carte.id, attaque) + " PUI")),
                el("span", "", descriptionEffetAttaque(combat.carte.id, attaque)
                    + (attaque.effetCombat ? "" : " · Type " + attaque.type
                        + (multiplicateurTypeAttaque(attaque.type, combat.adversaire.type) > 1 ? " · Super efficace"
                            : (multiplicateurTypeAttaque(attaque.type, combat.adversaire.type) === 0 ? " · Sans effet" :
                                (multiplicateurTypeAttaque(attaque.type, combat.adversaire.type) < 1 ? " · Peu efficace" : ""))))
                    + (niveau ? " · Amélioration niv. " + niveau : ""))
            );
            choixAttaques.append(bouton);
        });
        commandes.append(choixAttaques);
    }

    arene.append(decor, titre, jauges, combatants, commandes);
    document.body.append(arene);
    arene.addEventListener("click", (evenement) => {
        const attaque = evenement.target.closest("[data-attaque-combat]");
        if (attaque) {
            jouerTourCombatAventure(Number(attaque.dataset.attaqueCombat));
            return;
        }
        if (evenement.target.closest("[data-abandonner-combat]")) terminerCombatAventure(false, true);
    });

    if (!combat.bloque && !combat.termine) {
        const premiereAttaque = arene.querySelector("[data-attaque-combat]");
        if (premiereAttaque) premiereAttaque.focus({ preventScroll: true });
    }
}

function jouerTourCombatAventure(indexAttaque) {
    const combat = combatAventureActif;
    if (!combat || combat.bloque || combat.termine) return;

    const attaques = attaquesPokemon(combat.carte);
    const attaque = attaques[indexAttaque];
    if (!attaque) return;

    const multiplicateurType = attaque.effetCombat ? 1 : multiplicateurTypeAttaque(attaque.type, combat.adversaire.type);
    const niveauEffet = niveauAttaquePokemon(combat.carte.id, attaque.id);
    const multiplicateurEffet = 1 + niveauEffet * 0.05;
    let degats = 0;
    let messageEffet = "";
    if (attaque.effetCombat === "soin") {
        const soin = Math.max(1, Math.round(combat.pvJoueurMax * attaque.valeurEffet * multiplicateurEffet));
        const avant = combat.pvJoueur;
        combat.pvJoueur = Math.min(combat.pvJoueurMax, combat.pvJoueur + soin);
        messageEffet = " et récupère " + (combat.pvJoueur - avant) + " PV";
    } else if (attaque.effetCombat === "bouclier") {
        combat.reductionProchaineRiposte = Math.min(0.75, attaque.valeurEffet * multiplicateurEffet);
        messageEffet = " et se protège contre la prochaine riposte (" + Math.round(combat.reductionProchaineRiposte * 100) + "% de dégâts en moins)";
    } else if (attaque.effetCombat === "boost") {
        combat.bonusAttaqueTemporaire = Math.min(0.60, (combat.bonusAttaqueTemporaire || 0) + attaque.valeurEffet * multiplicateurEffet);
        messageEffet = " et augmente sa puissance offensive de " + Math.round(attaque.valeurEffet * multiplicateurEffet * 100) + "%";
    } else if (attaque.effetCombat === "affaiblir") {
        combat.reductionAdversaireTemporaire = Math.min(0.60, (combat.reductionAdversaireTemporaire || 0) + attaque.valeurEffet * multiplicateurEffet);
        messageEffet = " et affaiblit les prochaines ripostes adverses";
    } else if (attaque.effetCombat === "poison") {
        combat.degatsPoison = Math.max(combat.degatsPoison || 0, Math.round(combat.pvAdversaireMax * attaque.valeurEffet * multiplicateurEffet));
        messageEffet = " et empoisonne l’adversaire";
    } else {
        const statOffensive = attaque.categorie === "speciale" ? "attaqueSpeciale" : "attaque";
        const bonusOffensif = 1 + bonusStatPokemon(combat.carte.id, statOffensive) / 100 + (combat.bonusAttaqueTemporaire || 0);
        const degatsBase = Math.round((puissanceActuelleAttaque(combat.carte.id, attaque) / 5
            + Math.floor(combat.puissance * 0.65) + Math.floor(Math.random() * 6)) * bonusOffensif);
        degats = multiplicateurType === 0 ? 0 : Math.max(1, Math.round(degatsBase * multiplicateurType));
        combat.pvAdversaire = Math.max(0, combat.pvAdversaire - degats);
    }
    combat.bloque = true;
    combat.animation = "joueur";
    combat.fx = {
        degats,
        miss: !attaque.effetCombat && multiplicateurType === 0,
        superEfficace: multiplicateurType > 1,
        peuEfficace: multiplicateurType > 0 && multiplicateurType < 1,
        speciale: attaque.categorie === "speciale",
        couleurType: TYPES[attaque.type || combat.carte.type]?.couleur || "#7dd3fc",
        soin: attaque.effetCombat === "soin" ? (messageEffet.match(/\d+/) ? Number(messageEffet.match(/\d+/)[0]) : 0) : 0,
        effet: Boolean(attaque.effetCombat && attaque.effetCombat !== "soin")
    };
    const texteEfficacite = multiplicateurType === 0 ? " L’attaque n’a aucun effet !"
        : (multiplicateurType > 1 ? " C’est super efficace !" : (multiplicateurType < 1 ? " Ce n’est pas très efficace…" : ""));
    combat.action = combat.carte.nom + " lance " + attaque.nom
        + (degats ? " et inflige " + degats + " dégâts !" + texteEfficacite : (attaque.effetCombat ? messageEffet + " !" : texteEfficacite));
    dessinerAreneCombatAventure();

    const motionReduite = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delaiJoueur = motionReduite ? 400 : 2300;
    const delaiAdversaire = motionReduite ? 320 : 1750;
    window.setTimeout(() => {
        if (combatAventureActif !== combat || combat.termine) return;
        if (combat.pvAdversaire <= 0) {
            terminerCombatAventure(true, false);
            return;
        }

        if (combat.degatsPoison) {
            combat.pvAdversaire = Math.max(0, combat.pvAdversaire - combat.degatsPoison);
        }
        if (combat.pvAdversaire <= 0) {
            terminerCombatAventure(true, false);
            return;
        }
        const reductionDefense = bonusStatPokemon(combat.carte.id, "defense") / 100;
        const reductionVitesse = bonusStatPokemon(combat.carte.id, "vitesse") / 400;
        const reductionBouclier = combat.reductionProchaineRiposte || 0;
        const affaiblissement = combat.reductionAdversaireTemporaire || 0;
        const degatsAdversaire = Math.max(1, Math.round((degatsBaseGardien(combat.zone) + Math.floor(Math.random() * 6))
            * (1 - reductionDefense - reductionVitesse) * (1 - reductionBouclier) * (1 - affaiblissement)));
        combat.reductionProchaineRiposte = 0;
        combat.reductionAdversaireTemporaire = 0;
        combat.pvJoueur = Math.max(0, combat.pvJoueur - degatsAdversaire);
        combat.tour += 1;
        combat.animation = "adversaire";
        combat.fx = { degats: degatsAdversaire };
        combat.action = combat.adversaire.nom + " riposte et inflige " + degatsAdversaire + " dégâts"
            + (combat.degatsPoison ? " · Le poison continue d’agir." : " !");
        dessinerAreneCombatAventure();

        window.setTimeout(() => {
            if (combatAventureActif !== combat || combat.termine) return;
            if (combat.pvJoueur <= 0) {
                terminerCombatAventure(false, false);
                return;
            }
            combat.bloque = false;
            combat.animation = "";
            combat.fx = null;
            combat.action = "À toi de jouer ! Choisis ta prochaine attaque.";
            dessinerAreneCombatAventure();
        }, delaiAdversaire);
    }, delaiJoueur);
}

function terminerCombatAventure(victoire, abandonne) {
    const combat = combatAventureActif;
    if (!combat || combat.termine) return;
    combat.termine = true;
    combat.bloque = true;

    let gainPieces = 0;
    let gainEnergie = 0;
    let gainExperience = 5;
    let premiereVictoire = false;
    if (victoire) {
        premiereVictoire = !etat.aventure.zonesTerminees.includes(combat.zone.id);
        if (premiereVictoire) etat.aventure.zonesTerminees.push(combat.zone.id);
        gainPieces = premiereVictoire ? combat.zone.pieces : Math.round(combat.zone.pieces / 2);
        gainEnergie = premiereVictoire ? combat.zone.energie : Math.max(1, Math.round(combat.zone.energie / 2));
        gainExperience = premiereVictoire ? 25 : 10;
        etat.pieces += gainPieces;
        etat.aventure.energie = Math.min(ENERGIE_MAX_AVENTURE, etat.aventure.energie + gainEnergie);
        etat.progression.victoiresMemoire += 1;
    }
    const gainExperienceJoueur = ajouterExperienceJoueur(gainExperience);
    const gainExperienceEquipe = etat.equipe.length ? gainExperience : 0;
    ajouterExperienceEquipe(gainExperienceEquipe);
    const gainEssences = victoire ? (combat.zone.force <= 4 ? 2 : (combat.zone.force <= 8 ? 4 : 7)) : (abandonne ? 0 : 1);
    etat.essences = Math.min(100000000, (etat.essences || 0) + gainEssences);
    sauver();
    renderEnergieAventure();
    renderProgressionZonesAventure();

    const resultat = el("section", "resultat-combat-aventure " + (victoire ? "victoire" : "defaite"));
    resultat.setAttribute("role", "status");
    resultat.setAttribute("aria-live", "polite");
    resultat.append(
        el("div", "symbole-resultat-combat", victoire ? "✦" : "×"),
        el("h3", "", victoire ? "Victoire !" : (abandonne ? "Retraite" : "Défaite")),
        el("p", "resume-resultat-combat", victoire
            ? combat.carte.nom + " a vaincu " + combat.adversaire.nom + "."
            : (abandonne ? "Tu as quitté le duel. L’énergie engagée n’est pas remboursée." : combat.carte.nom + " s’est incliné face à " + combat.adversaire.nom + "."))
    );
    const gains = el("dl", "gains-resultat-combat");
    [
        ["Énergie dépensée", "−" + combat.coutEnergie],
        ["Pièces gagnées", "+" + gainPieces],
        ["Énergie gagnée", "+" + gainEnergie],
        ["XP joueur gagnée", "+" + gainExperienceJoueur + " XP pour ta progression"],
        ["XP équipe gagnée", "+" + gainExperienceEquipe + " XP pour chaque Pokémon sélectionné"],
        ["Essences gagnées", "+" + gainEssences]
    ].forEach(([label, valeur]) => gains.append(el("dt", "", label), el("dd", "", valeur)));
    const solde = el("p", "solde-resultat-combat",
        "Solde : " + etat.pieces + " pièces · " + etat.essences + " Essences"
    );
    const indexZone = ZONES_AVENTURE.indexOf(combat.zone);
    const prochaineZone = ZONES_AVENTURE[indexZone + 1];
    const indication = el("p", "indication-resultat-combat", victoire
        ? (premiereVictoire
            ? (prochaineZone ? "Nouvelle zone débloquée : " + prochaineZone.nom + "." : "Toutes les zones ont été explorées.")
            : "Zone terminée. Cette victoire répétée rapporte moins de récompenses.")
        : "Rassemble une équipe plus puissante et retente ta chance.");
    const bouton = el("button", "bouton", "Retourner aux zones");
    bouton.type = "button";
    bouton.addEventListener("click", () => {
        const arene = document.querySelector(".combat-plein-ecran");
        if (arene) arene.remove();
        document.documentElement.classList.remove("combat-immersif-actif");
        combat.ambiancePrecedente.forEach((ambiance) => document.body.classList.add(ambiance));
        combatAventureActif = null;
        combatAventureEnCours = false;
        zoneAventureSelectionnee = null;
        render();
    });
    resultat.append(gains, solde, indication, bouton);
    const arene = document.querySelector(".combat-plein-ecran");
    if (arene) {
        arene.classList.add(victoire ? "combat-victoire" : "combat-defaite");
        arene.append(resultat);
    }
    if (victoire && arene) lancerConfettisAventure(arene);
    renderPieces();
    renderEssences();
    renderStats();
    renderProgression();
    renderEquipe();
}

function lancerConfettisAventure(arene) {
    const conteneur = el("div", "confettis-aventure");
    conteneur.setAttribute("aria-hidden", "true");
    const couleurs = ["#f5c16c", "#7dd3fc", "#4ade80", "#c084fc", "#fda4af"];

    for (let index = 0; index < 32; index += 1) {
        const confetti = el("span", "confetti-aventure");
        confetti.style.setProperty("--couleur", couleurs[index % couleurs.length]);
        confetti.style.setProperty("--x", (-180 + Math.random() * 360) + "px");
        confetti.style.setProperty("--y", (-80 + Math.random() * 260) + "px");
        confetti.style.setProperty("--rotation", (Math.random() * 720 - 360) + "deg");
        confetti.style.animationDelay = (Math.random() * 180) + "ms";
        conteneur.append(confetti);
    }

    arene.append(conteneur);
    window.setTimeout(() => conteneur.remove(), 1700);
}

function preparerMiniJeu() {
    const aujourdhui = dateLocale();
    let modifie = false;
    if (etat.miniJeu.date !== aujourdhui) {
        etat.miniJeu = { date: aujourdhui, partiesJouees: 0, piecesGagnees: 0, enCours: null };
        messageJeu.textContent = "";
        modifie = true;
    }

    if (etat.miniJeu.enCours && !partieMemoireValide(etat.miniJeu.enCours)) {
        etat.miniJeu.enCours = null;
        modifie = true;
    }
    if (etat.miniJeu.enCours && etat.miniJeu.enCours.selection.length > 1 && !transitionJeu) {
        etat.miniJeu.enCours.selection = [];
        modifie = true;
    }

    if (modifie) sauver();
}

function renderMiniJeu() {
    preparerAventure();
    if (minuterieJeu) {
        clearInterval(minuterieJeu);
        minuterieJeu = null;
    }
    contenuJeu.replaceChildren();
    renderProgressionZonesAventure();

    if (zoneAventureSelectionnee) {
        renderCombatAventure(zoneAventureSelectionnee);
    } else {
        renderCarteAventure();
    }
}

function actualiserChronoMemoire() {
    const partie = etat.miniJeu.enCours;
    if (!partie || partie.debut === null) {
        chronoJeu.textContent = "Le chrono démarre à la première carte.";
        return;
    }

    const tempsEcoule = Math.max(0, Date.now() - partie.debut);
    if (tempsEcoule >= DUREE_PARTIE_MEMOIRE * 1000) {
        terminerPartieMemoire();
        return;
    }

    const secondesRestantes = Math.ceil((DUREE_PARTIE_MEMOIRE * 1000 - tempsEcoule) / 1000);
    chronoJeu.textContent = "Temps restant : " + secondesRestantes + " s";
}

function arreterMinuterieMemoire() {
    if (minuterieJeu) {
        clearInterval(minuterieJeu);
        minuterieJeu = null;
    }
    if (temporisationJeu) {
        clearTimeout(temporisationJeu);
        temporisationJeu = null;
    }
    transitionJeu = false;
    cartesRetourneesTemporairement = [];
}

function terminerPartieMemoire() {
    const partie = etat.miniJeu.enCours;
    if (!partie) return;

    arreterMinuterieMemoire();
    const secondesEcoulees = partie.debut === null
        ? 0
        : Math.min(DUREE_PARTIE_MEMOIRE, Math.ceil(Math.max(0, Date.now() - partie.debut) / 1000));
    const bonusTemps = 0.25 + 0.75 * ((DUREE_PARTIE_MEMOIRE - secondesEcoulees) / DUREE_PARTIE_MEMOIRE);
    const score = Math.max(0, Math.min(
        PAIRES_MEMOIRE * RECOMPENSE_MAX_PAR_PAIRE,
        Math.round(RECOMPENSE_MAX_PAR_PAIRE * partie.pairesTrouvees.length * bonusTemps)
    ));
    const resultat = partie.pairesTrouvees.length === PAIRES_MEMOIRE
        ? "Bravo ! Toutes les paires en " + secondesEcoulees + " s. Score : " + score + " pièces."
        : "Temps écoulé ! " + partie.pairesTrouvees.length + "/" + PAIRES_MEMOIRE
            + " paires trouvées. Score : " + score + " pièces.";

    etat.miniJeu.partiesJouees += 1;
    etat.miniJeu.piecesGagnees += score;
    etat.progression.partiesTerminees += 1;
    const victoire = partie.pairesTrouvees.length === PAIRES_MEMOIRE;
    if (victoire) etat.progression.victoiresMemoire += 1;
    const xpMemoire = partie.pairesTrouvees.length * 5 + (victoire ? 20 : 0);
    ajouterExperience(xpMemoire);
    etat.miniJeu.enCours = null;
    etat.pieces += score;
    messageJeu.textContent = resultat;
    actualiserObjectifsProgression();
    sauver();
    renderPieces();
    renderStats();
    renderProgression();
    renderEquipe();
    renderGalerieCadres();
    renderBoosters();
    renderMiniJeu();
}

function lancerPartieMemoire() {
    preparerMiniJeu();
    if (
        etat.miniJeu.enCours
        || etat.miniJeu.partiesJouees >= PARTIES_JEU_PAR_JOUR
    ) return;

    const selection = [];
    while (selection.length < PAIRES_MEMOIRE) {
        const carte = CARTES[Math.floor(Math.random() * CARTES.length)];
        if (!selection.some((candidate) => candidate.id === carte.id)) selection.push(carte);
    }
    const cartes = selection.flatMap((carte) => [carte.id, carte.id]);
    for (let index = cartes.length - 1; index > 0; index -= 1) {
        const autreIndex = Math.floor(Math.random() * (index + 1));
        [cartes[index], cartes[autreIndex]] = [cartes[autreIndex], cartes[index]];
    }
    etat.miniJeu.enCours = { cartes, pairesTrouvees: [], selection: [], coups: 0, debut: null };
    messageJeu.textContent = "";
    sauver();
    renderMiniJeu();
}

function retournerCarteMemoire(index) {
    preparerMiniJeu();
    const partie = etat.miniJeu.enCours;
    if (
        !partie
        || transitionJeu
        || !Number.isInteger(index)
        || index < 0
        || index >= partie.cartes.length
    ) return;

    if (partie.debut !== null && Math.max(0, Date.now() - partie.debut) >= DUREE_PARTIE_MEMOIRE * 1000) {
        terminerPartieMemoire();
        return;
    }

    const id = partie.cartes[index];
    if (partie.pairesTrouvees.includes(id) || partie.selection.includes(index)) return;
    if (partie.debut === null) partie.debut = Date.now();

    if (!partie.selection.length) {
        partie.selection = [index];
        sauver();
        renderMiniJeu();
        return;
    }

    const premiere = partie.selection[0];
    partie.coups += 1;
    if (partie.cartes[premiere] === id) {
        partie.selection = [];
        partie.pairesTrouvees.push(id);
        if (partie.pairesTrouvees.length === PAIRES_MEMOIRE) {
            terminerPartieMemoire();
            return;
        }
        sauver();
        renderMiniJeu();
        return;
    }

    partie.selection = [premiere, index];
    transitionJeu = true;
    cartesRetourneesTemporairement = [premiere, index];
    renderMiniJeu();
    temporisationJeu = setTimeout(() => {
        if (etat.miniJeu.enCours !== partie) return;
        partie.selection = [];
        transitionJeu = false;
        cartesRetourneesTemporairement = [];
        temporisationJeu = null;
        sauver();
        renderMiniJeu();
    }, 750);
}

function render() {
    const y = window.scrollY;
    actualiserMissions();
    if (actualiserObjectifsProgression()) sauver();
    renderPieces();
    renderEssences();
    renderStats();
    renderProgression();
    renderEquipe();
    renderGalerieCadres();
    renderBoosters();
    renderRecompenseQuotidienne();
    renderMissions();
    renderMiniJeu();
    renderPokedex();
    renderEchange();
    window.scrollTo(0, y);
}

function ouvrirBooster(id, gratuit = false) {
    const booster = BOOSTERS.find((candidat) => candidat.id === id);
    if (!booster || (!gratuit && etat.pieces < booster.prix)) {
        messageBooster.textContent = "Pas assez de pièces pour ce booster.";
        return;
    }

    if (gratuit && (id !== "grotte" || etat.recompenseGrotteDate === dateLocale())) {
        messageBooster.textContent = "La récompense quotidienne a déjà été réclamée aujourd’hui.";
        return;
    }

    if (gratuit) {
        etat.recompenseGrotteDate = dateLocale();
    } else {
        etat.pieces -= booster.prix;
    }
    const tirage = [];
    for (let index = 0; index < 5; index += 1) {
        const carte = carteDeRarete(rareteAuHasard(booster.poids));
        const deja = etat.cartes[carte.id] || 0;
        const nouveau = deja === 0;
        etat.cartes[carte.id] = deja + 1;
        tirage.push({ carte, nouveau });
    }

    messageMissions.textContent = "";
    const piecesAvantMission = etat.pieces;
    enregistrerOuvertureMission(booster);
    const recompenseMission = etat.pieces - piecesAvantMission;
    fraiches = new Set(tirage.filter((carte) => carte.nouveau).map((carte) => carte.carte.id));
    etat.progression.boostersOuverts += 1;
    const xpBooster = 10 + tirage.filter((carte) => carte.nouveau).length * 5;
    ajouterExperience(xpBooster);
    sauver();
    messageBooster.textContent = "";
    montrerTirage(booster, tirage, recompenseMission);
    render();
}

function montrerTirage(booster, tirage, recompenseMission = 0) {
    annulerAnimationTirage();
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nouvelles = tirage.filter((carte) => carte.nouveau).length;
    const doublons = tirage.length - nouvelles;
    titreOuverture.textContent = booster.nom;
    resumeOuverture.textContent = nouvelles + " nouvelle" + (nouvelles > 1 ? "s" : "") + " · "
        + doublons + " doublon" + (doublons > 1 ? "s" : "") + " ajouté" + (doublons > 1 ? "s" : "")
        + " à Vendre / échanger."
        + (recompenseMission ? " Mission accomplie : +" + recompenseMission + " pièces !" : "")
        + " Clique la carte du dessus pour la retourner, puis la suivante. Tout révéler reste disponible.";
    tirageActif = tirage;
    indexTirageActif = 0;
    pileTirage = el("div", "pile-tirage");
    cartesRevelees = el("div", "cartes-revelees");
    cartesRevelees.setAttribute("aria-label", "Cartes révélées");
    cartesOuvertes.replaceChildren(pileTirage, cartesRevelees);
    progressionOuverture.textContent = mouvementReduit
        ? "0/" + tirageActif.length + " cartes révélées · clique sur la pile pour commencer."
        : "Le booster s’ouvre…";
    boutonToutReveler.disabled = !mouvementReduit;
    creerCartePile(tirageActif[0], 0);

    let emballage = null;
    if (!mouvementReduit) {
        emballage = el("div", "emballage-ouverture");
        emballage.setAttribute("aria-hidden", "true");
        emballage.style.setProperty("--fond", booster.fond);
        emballage.append(
            el("span", "", "CARTES."),
            el("strong", "", booster.nom),
            el("span", "", "5 CARTES")
        );
        pileTirage.append(emballage);
        if (carteActiveTirage) carteActiveTirage.bouton.disabled = true;
    }

    if (ouverture.open) ouverture.close();
    ouverture.showModal();

    if (emballage) {
        minuterieOuverturePaquet = window.setTimeout(() => {
            minuterieOuverturePaquet = null;
            if (!ouverture.open || !pileTirage) return;
            emballage.remove();
            if (carteActiveTirage) carteActiveTirage.bouton.disabled = false;
            boutonToutReveler.disabled = false;
            progressionOuverture.textContent = "0/" + tirageActif.length
                + " cartes révélées · clique sur la pile pour commencer.";
        }, 820);
    }
}

function reveler(bouton, carte) {
    if (bouton.classList.contains("revelee")) return;
    bouton.classList.add("revelee");
    bouton.setAttribute("aria-label", carte.nom + ", " + RARETES[carte.rarete].label);
}

function creerCartePile(resultat, index) {
    const bouton = el("button", "flip carte-active");
    bouton.classList.toggle("nouvelle", resultat.nouveau);
    bouton.type = "button";
    bouton.dataset.carteId = resultat.carte.id;
    bouton.dataset.rarete = resultat.carte.rarete;
    bouton.style.setProperty("--rarete", RARETES[resultat.carte.rarete].couleur);
    bouton.setAttribute("aria-label", "Révéler la carte " + (index + 1) + " sur " + tirageActif.length);
    bouton.disabled = toutRevelerActif;

    const inner = el("div", "inner");
    const dos = el("div", "dos", "CARTES");
    const face = el("div", "face");
    peindre(face, resultat.carte);

    const haut = el("div", "carte-haut");
    haut.append(el("span", "", numero(resultat.carte)), el("span", "", resultat.carte.type));
    face.append(
        haut,
        creerArtPokemon(resultat.carte),
        el("h3", "", resultat.carte.nom),
        el("span", "badge", RARETES[resultat.carte.rarete].label),
        el("p", "", resultat.carte.texte),
        el("p", "etat-carte", resultat.nouveau ? "Nouvelle" : "Doublon ajouté à Vendre / échanger")
    );

    inner.append(dos, face);
    bouton.append(inner);
    bouton.addEventListener("click", revelerCarteActive);
    const ancienneCarte = pileTirage.querySelector(".carte-active");
    if (ancienneCarte) ancienneCarte.remove();
    pileTirage.append(bouton);
    pileTirage.dataset.restantes = String(tirageActif.length - index);
    carteActiveTirage = { bouton, resultat };
}

function ajouterCarteRevelee(resultat) {
    const miniature = el("article", "carte-revelee-mini");
    miniature.classList.toggle("nouvelle", resultat.nouveau);
    miniature.dataset.rarete = resultat.carte.rarete;
    miniature.style.setProperty("--rarete", RARETES[resultat.carte.rarete].couleur);
    miniature.append(
        creerArtPokemon(resultat.carte),
        el("h3", "", resultat.carte.nom),
        el("span", "badge", RARETES[resultat.carte.rarete].label),
        el("span", "etat-miniature", resultat.nouveau ? "Nouvelle" : "Doublon")
    );
    cartesRevelees.append(miniature);
}

function lancerConfettis(rarete) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const couleurs = [
        RARETES[rarete].couleur,
        "#f5c16c",
        "#7dd3fc",
        "#c4b5fd",
        "#4ade80",
        "#fda4af"
    ];
    const indiceRarete = ORDRE_RARETES.indexOf(rarete);
    const confettis = el("div", "confettis");
    confettis.setAttribute("aria-hidden", "true");

    for (let index = 0; index < CONFETTIS_PAR_RARETE[rarete]; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 75 + indiceRarete * 18 + Math.random() * 85;
        const confetti = el("span", "confetti");
        confetti.style.setProperty("--x", Math.cos(angle) * distance + "px");
        confetti.style.setProperty("--y", Math.sin(angle) * distance + "px");
        confetti.style.setProperty("--rotation", Math.round(Math.random() * 720 - 360) + "deg");
        confetti.style.setProperty("--couleur", couleurs[index % couleurs.length]);
        confetti.style.animationDelay = Math.random() * 120 + "ms";
        confettis.append(confetti);
    }

    pileTirage.append(confettis);
    window.setTimeout(() => confettis.remove(), 1500);
}

function revelerCarteActive() {
    if (!carteActiveTirage || revelationEnCours || !ouverture.open) return;

    const { bouton, resultat } = carteActiveTirage;
    revelationEnCours = true;
    bouton.disabled = true;
    reveler(bouton, resultat.carte);
    lancerConfettis(resultat.carte.rarete);
    progressionOuverture.textContent = (indexTirageActif + 1) + "/" + tirageActif.length
        + " cartes révélées · " + RARETES[resultat.carte.rarete].label;

    const duree = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : DUREE_REVELATION_RARETE[resultat.carte.rarete];
    minuterieRevelation = window.setTimeout(() => {
        minuterieRevelation = null;
        if (!ouverture.open) {
            revelationEnCours = false;
            toutRevelerActif = false;
            return;
        }

        ajouterCarteRevelee(resultat);
        indexTirageActif += 1;
        revelationEnCours = false;
        if (indexTirageActif < tirageActif.length) {
            creerCartePile(tirageActif[indexTirageActif], indexTirageActif);
            if (toutRevelerActif) {
                minuterieRevelation = window.setTimeout(revelerCarteActive, 140);
            }
            return;
        }

        carteActiveTirage = null;
        pileTirage.dataset.restantes = "0";
        const derniereCarte = pileTirage.querySelector(".carte-active");
        if (derniereCarte) derniereCarte.remove();
        pileTirage.append(el("p", "tirage-termine", "Booster entièrement révélé !"));
        progressionOuverture.textContent = tirageActif.length + "/" + tirageActif.length + " cartes révélées";
        toutRevelerActif = false;
        boutonToutReveler.disabled = true;
    }, duree);
}

function annulerAnimationTirage() {
    if (minuterieRevelation) clearTimeout(minuterieRevelation);
    if (minuterieOuverturePaquet) clearTimeout(minuterieOuverturePaquet);
    minuterieRevelation = null;
    minuterieOuverturePaquet = null;
    tirageActif = [];
    indexTirageActif = 0;
    carteActiveTirage = null;
    pileTirage = null;
    cartesRevelees = null;
    revelationEnCours = false;
    toutRevelerActif = false;
}

function revelerToutes() {
    if (!tirageActif.length || indexTirageActif >= tirageActif.length) return;
    toutRevelerActif = true;
    boutonToutReveler.disabled = true;
    if (!revelationEnCours) revelerCarteActive();
}

function ameliorationsPokemon(id) {
    if (!etat.ameliorationsPokemon[id]) {
        etat.ameliorationsPokemon[id] = {
            stats: { pv: 0, attaque: 0, defense: 0, attaqueSpeciale: 0, vitesse: 0 },
            attaques: {}
        };
    }
    return etat.ameliorationsPokemon[id];
}

function bonusStatPokemon(id, stat) {
    const niveau = ameliorationsPokemon(id).stats[stat] || 0;
    return BONUS_STATS[niveau] || 0;
}

const TYPES_ATTAQUES_PAR_NOM = {
    "Fouet Lianes": "Plante", "Tranch’Herbe": "Plante", "Éco-Sphère": "Plante", "Lance-Soleil": "Plante", "Lame-Feuille": "Plante",
    "Flammèche": "Feu", "Roue de Feu": "Feu", "Lance-Flammes": "Feu", "Déflagration": "Feu", "Pied Brûleur": "Feu", "Feu Sacré": "Feu",
    "Pistolet à O": "Eau", "Vibraqua": "Eau", "Hydrocanon": "Eau", "Cascade": "Eau",
    "Piqûre": "Insecte", "Bourdon": "Insecte", "Plaie-Croix": "Insecte",
    "Voix Enjôleuse": "Fée", "Éclat Magique": "Fée", "Pouvoir Lunaire": "Fée",
    "Charge": "Normal", "Vive-Attaque": "Normal", "Ultralaser": "Normal", "Griffe": "Normal", "Tranche": "Normal", "Dernier Recours": "Normal", "Coup d’Boule": "Normal", "Giga Impact": "Normal",
    "Ombre Portée": "Spectre", "Ball’Ombre": "Spectre", "Revenant": "Spectre", "Léchouille": "Spectre",
    "Dard-Venin": "Poison", "Direct Toxik": "Poison", "Bomb-Beurk": "Poison",
    "Tir de Boue": "Sol", "Tomberoche": "Roche", "Séisme": "Sol",
    "Poing-Karaté": "Combat", "Double Pied": "Combat", "Close Combat": "Combat", "Onde Vide": "Combat", "Aurasphère": "Combat",
    "Éclair": "Électrik", "Poing-Éclair": "Électrik", "Tonnerre": "Électrik", "Fatal-Foudre": "Électrik",
    "Jet-Pierres": "Roche", "Éboulement": "Roche", "Lame de Roc": "Roche", "Pouvoir Antique": "Roche",
    "Draco-Souffle": "Dragon", "Draco-Griffe": "Dragon", "Draco-Météore": "Dragon", "Colère": "Dragon",
    "Morsure": "Ténèbres", "Tricherie": "Ténèbres", "Vibrobscur": "Ténèbres", "Tranche-Nuit": "Ténèbres", "Mâchouille": "Ténèbres",
    "Choc Mental": "Psy", "Psyko": "Psy", "Prescience": "Psy", "Coupe Psycho": "Psy",
    "Picpic": "Vol", "Tranch’Air": "Vol", "Rapace": "Vol",
    "Poudreuse": "Glace", "Laser Glace": "Glace", "Blizzard": "Glace", "Vent Glace": "Glace",
    "Griffe Acier": "Acier", "Tête de Fer": "Acier", "Luminocanon": "Acier", "Queue de Fer": "Acier",
    "Vitesse Extrême": "Normal", "Aurasphère": "Combat", "Pied Brûleur": "Feu"
};

function typeAttaquePokemon(attaque, carte) {
    return TYPES_ATTAQUES_PAR_NOM[attaque.nom] || carte.type;
}

function attaquesPokemon(carte) {
    const attaquesBase = ATTAQUES_PAR_ESPECE[carte.id] || attaquesGenereesPourEspece(carte);
    const soutien = ATTAQUES_SOUTIEN_PAR_TYPE[carte.type] || ATTAQUES_SOUTIEN_PAR_TYPE.Normal;
    const liste = attaquesBase.some((attaque) => attaque.id === soutien.id) ? attaquesBase : [...attaquesBase, soutien];
    return liste.map((attaque) => ({ ...attaque, type: attaque.effetCombat ? carte.type : (attaque.type || typeAttaquePokemon(attaque, carte)) }));
}

function niveauAttaquePokemon(id, attaqueId) {
    return ameliorationsPokemon(id).attaques[attaqueId] || 0;
}

function puissanceActuelleAttaque(id, attaque) {
    return Math.round(attaque.puissance * (1 + niveauAttaquePokemon(id, attaque.id) * 0.05));
}

function descriptionEffetAttaque(id, attaque) {
    if (!attaque.effetCombat) return attaque.effet;
    const valeur = Math.round(attaque.valeurEffet * (1 + niveauAttaquePokemon(id, attaque.id) * 0.05) * 100);
    const descriptions = {
        soin: attaque.effet + " Effet actuel : environ " + valeur + "% des PV max.",
        bouclier: attaque.effet + " Protection actuelle : " + valeur + "% sur la prochaine riposte.",
        boost: attaque.effet + " Bonus actuel : +" + valeur + "% d’attaque pour ce combat.",
        affaiblir: attaque.effet + " Réduction actuelle : " + valeur + "% sur la prochaine riposte.",
        poison: attaque.effet + " Dégâts actuels : environ " + valeur + "% des PV max adverses par tour."
    };
    return descriptions[attaque.effetCombat] || attaque.effet;
}

function coutAmeliorationAttaque(attaque, niveauActuel) {
    const palier = COUTS_ESSENCES_ATTAQUES.find((item) => attaque.puissance <= item.max);
    return palier ? palier.couts[niveauActuel] : 0;
}

function ajouterExperienceEquipe(points) {
    if (!Number.isSafeInteger(points) || points <= 0) return;
    (etat.equipe || []).forEach((id) => {
        etat.experiencePokemon[id] = Math.min(XP_MAX, experiencePokemon(id) + points);
    });
}

function acheterAmeliorationStat(id, stat, depuisEquipe = false) {
    const carte = CARTES.find((candidate) => candidate.id === id);
    const clefs = ["pv", "attaque", "defense", "attaqueSpeciale", "vitesse"];
    if (!carte || !estDansEquipe(id) || !clefs.includes(stat)) return;
    const progression = ameliorationsPokemon(id);
    const niveau = progression.stats[stat];
    if (niveau >= NIVEAUX_AMELIORATION_MAX) return;
    const cout = COUTS_STATS[niveau];
    if (etat.essences < cout) {
        messageJeu.textContent = "Il te manque " + (cout - etat.essences) + " Essence(s) pour cette amélioration.";
        return;
    }
    etat.essences -= cout;
    progression.stats[stat] = niveau + 1;
    sauver();
    renderEssences();
    if (depuisEquipe) renderEquipe();
    else ouvrirDetail(id);
}

function acheterAmeliorationAttaque(id, attaqueId) {
    const carte = CARTES.find((candidate) => candidate.id === id);
    if (!carte || !estDansEquipe(id)) return;
    const attaque = attaquesPokemon(carte).find((candidate) => candidate.id === attaqueId);
    if (!attaque) return;
    const progression = ameliorationsPokemon(id);
    const niveau = progression.attaques[attaqueId] || 0;
    if (niveau >= 2) return;
    const cout = coutAmeliorationAttaque(attaque, niveau);
    if (etat.essences < cout) {
        messageJeu.textContent = "Il te manque " + (cout - etat.essences) + " Essence(s) pour cette attaque.";
        return;
    }
    etat.essences -= cout;
    progression.attaques[attaqueId] = niveau + 1;
    sauver();
    renderEssences();
    ouvrirDetail(id);
}

function estDansEquipe(id) {
    return Array.isArray(etat.equipe) && etat.equipe.includes(id);
}

function basculerEquipe(id) {
    const carte = CARTES.find((candidate) => candidate.id === id);
    if (!carte || (etat.cartes[id] || 0) <= 0) return;
    if (estDansEquipe(id)) {
        etat.equipe = etat.equipe.filter((membre) => membre !== id);
    } else {
        if (etat.equipe.length >= 3) {
            messageJeu.textContent = "Ton équipe est complète (3 Pokémon). Retire d’abord un membre.";
            return;
        }
        etat.equipe.push(id);
    }
    sauver();
    renderEquipe();
    ouvrirDetail(id);
    renderMiniJeu();
}

function experiencePokemon(id) {
    return etat.experiencePokemon && Number.isSafeInteger(etat.experiencePokemon[id])
        ? etat.experiencePokemon[id]
        : 0;
}

function ouvrirDetail(id) {
    const carte = CARTES.find((candidat) => candidat.id === id);
    const quantite = etat.cartes[id] || 0;
    if (!carte || quantite === 0) return;

    detailContenu.replaceChildren();
    const bloc = el("div", "detail-carte");
    peindre(bloc, carte);
    const artDetail = creerArtPokemon(carte);
    artDetail.classList.add("art-detail");
    bloc.append(
        el("p", "", numero(carte) + " · " + RARETES[carte.rarete].label),
        artDetail,
        el("h3", "titre-detail", carte.nom),
        el("p", "", carte.type),
        el("p", "", carte.texte),
        el("p", "exemplaires", quantite > 1 ? quantite + " exemplaires dans la collection" : "1 exemplaire dans la collection")
    );
    const progression = experiencePokemon(id);
    const niveauPokemon = calculerNiveau(progression).niveau;
    bloc.append(el("p", "progression-pokemon-detail", "Niveau " + niveauPokemon + " · " + progression + " XP"));
    const boutonEquipe = el("button", "bouton " + (estDansEquipe(id) ? "secondaire" : ""), estDansEquipe(id) ? "Retirer de l’équipe" : (etat.equipe.length >= 3 ? "Équipe complète" : "Ajouter à l’équipe"));
    boutonEquipe.type = "button";
    boutonEquipe.disabled = !estDansEquipe(id) && etat.equipe.length >= 3;
    boutonEquipe.addEventListener("click", () => basculerEquipe(id));
    bloc.append(boutonEquipe);
    const ameliorations = ameliorationsPokemon(id);
    const dansEquipe = estDansEquipe(id);
    bloc.append(el("h4", "titre-ameliorations-pokemon", dansEquipe
        ? "Attaques · " + (etat.essences || 0) + " Essences"
        : "Attaques"));
    const listeAttaques = el("div", "ameliorations-attaques-pokemon");
    attaquesPokemon(carte).forEach((attaque) => {
        const niveau = ameliorations.attaques[attaque.id] || 0;
        const ligne = el("article", "ligne-attaque-amelioration");
        const infos = el("div", "infos-attaque-amelioration");
        infos.append(
            el("strong", "", attaque.nom + (attaque.effetCombat ? " · Effet amélioré" : " · " + puissanceActuelleAttaque(id, attaque) + " PUI")),
            el("span", "", descriptionEffetAttaque(id, attaque)),
            el("small", "", (attaque.effetCombat ? "Soutien" : (attaque.categorie === "speciale" ? "Spéciale" : "Physique")) + " · Niveau " + (niveau + 1) + "/3 · +" + (niveau * 5) + "%")
        );
        if (dansEquipe) {
            const cout = niveau < 2 ? coutAmeliorationAttaque(attaque, niveau) : 0;
            const bouton = el("button", "bouton secondaire", niveau >= 2 ? "Maximum" : "Améliorer · " + cout + " Essences");
            bouton.type = "button";
            bouton.disabled = niveau >= 2 || (etat.essences || 0) < cout;
            bouton.addEventListener("click", () => acheterAmeliorationAttaque(id, attaque.id));
            ligne.append(infos, bouton);
        } else {
            ligne.append(infos);
        }
        listeAttaques.append(ligne);
    });
    bloc.append(listeAttaques);
    detailContenu.append(bloc);
    if (detail.open) detail.close();
    detail.showModal();
}

function vendreDoublon(id) {
    const carte = CARTES.find((candidat) => candidat.id === id);
    if (!carte || (etat.cartes[id] || 0) <= 1) return;

    etat.cartes[id] -= 1;
    const gain = RARETES[carte.rarete].prixVente;
    etat.pieces += gain;
    sauver();
    messageEchange.textContent = "Un doublon de " + carte.nom + " vendu pour " + gain + " pièces.";
    render();
}

function ouvrirAnnonceEchange(rarete) {
    if (maximumEchangesAtteint(rarete)) {
        messageEchange.textContent = "Maximum atteint : tu ne peux plus effectuer d’échange " + RARETES[rarete].label.toLowerCase() + " aujourd’hui.";
        return;
    }
    const annonce = etat.annoncesEchange.parRarete[rarete];
    const carteCible = annonce && CARTES.find((carte) => carte.id === annonce.carteId);
    if (!annonce || annonce.terminee || !carteCible || etat.cartes[carteCible.id]) return;

    const cartesDisponibles = CARTES.filter((carte) => (
        carte.rarete === rarete && (etat.cartes[carte.id] || 0) > 1
    ));
    if (!cartesDisponibles.length) {
        messageEchange.textContent = "Il te faut un doublon " + RARETES[rarete].label.toLowerCase() + " pour accepter cette annonce.";
        return;
    }

    annonceEnCours = rarete;
    titreDialogueEchange.textContent = "Échanger contre " + carteCible.nom;
    cartesAOffrir.replaceChildren();
    cartesDisponibles.forEach((carte) => {
        const option = el("option", "", carte.nom + " · " + (etat.cartes[carte.id] - 1) + " doublon(s)");
        option.value = carte.id;
        cartesAOffrir.append(option);
    });

    if (dialogueEchange.open) dialogueEchange.close();
    dialogueEchange.showModal();
}

function confirmerEchange() {
    if (!annonceEnCours) return;
    if (maximumEchangesAtteint(annonceEnCours)) {
        messageEchange.textContent = "Maximum atteint : tu as effectué " + ECHANGES_PAR_RARETE_PAR_JOUR + " échanges " + RARETES[annonceEnCours].label.toLowerCase() + " aujourd’hui.";
        dialogueEchange.close();
        annonceEnCours = null;
        return;
    }
    const annonce = etat.annoncesEchange.parRarete[annonceEnCours];
    const carteCible = annonce && CARTES.find((carte) => carte.id === annonce.carteId);
    const carteOfferte = CARTES.find((carte) => carte.id === cartesAOffrir.value);
    if (
        !annonce || annonce.terminee || !carteCible || !carteOfferte
        || carteCible.rarete !== annonceEnCours
        || carteOfferte.rarete !== annonceEnCours
        || etat.cartes[carteCible.id]
        || (etat.cartes[carteOfferte.id] || 0) <= 1
    ) {
        messageEchange.textContent = "Cet échange n’est plus disponible. Actualise les annonces et réessaie.";
        dialogueEchange.close();
        annonceEnCours = null;
        return;
    }

    etat.cartes[carteOfferte.id] -= 1;
    etat.cartes[carteCible.id] = 1;
    const nombreActuel = nombreEchangesRarete(annonceEnCours);
    etat.echangesEchange.parRarete[annonceEnCours] = nombreActuel + 1;
    annonce.terminee = nombreActuel + 1 >= ECHANGES_PAR_RARETE_PAR_JOUR;
    etat.progression.echangesRealises += 1;
    ajouterExperience(15);
    sauver();
    dialogueEchange.close();
    const rareteEchange = annonceEnCours;
    annonceEnCours = null;
    const nombreApres = nombreEchangesRarete(rareteEchange);
    messageEchange.textContent = nombreApres >= ECHANGES_PAR_RARETE_PAR_JOUR
        ? "Échange effectué : " + carteOfferte.nom + " contre " + carteCible.nom + ". Maximum atteint pour les cartes " + RARETES[rareteEchange].label.toLowerCase() + " aujourd’hui."
        : "Échange effectué : " + carteOfferte.nom + " contre " + carteCible.nom + ". " + nombreApres + "/" + ECHANGES_PAR_RARETE_PAR_JOUR + " échanges " + RARETES[rareteEchange].label.toLowerCase() + " utilisés aujourd’hui.";
    render();
}

function remplirFiltres() {
    Object.keys(TYPES).forEach((type) => {
        if (CARTES.some((carte) => carte.type === type)) {
            filtreType.append(el("option", "", type));
        }
    });
    filtreType.querySelectorAll("option").forEach((option) => {
        if (option.value === "" && option.textContent) return;
        option.value = option.textContent === "Tous les types" ? "" : option.textContent;
    });

    ORDRE_RARETES.forEach((rarete) => {
        const option = el("option", "", RARETES[rarete].label);
        option.value = rarete;
        filtreRarete.append(option);
    });

    const legende = document.getElementById("legende");
    ORDRE_RARETES.forEach((rarete) => {
        const item = el("li", "", RARETES[rarete].label);
        item.style.setProperty("--rarete", RARETES[rarete].couleur);
        legende.append(item);
    });
}

function remplirValeursObjectif() {
    const valeurPrecedente = valeurObjectif.value;
    valeurObjectif.replaceChildren(el("option", "", "Choisis une rareté ou un type"));
    valeurObjectif.options[0].value = "";

    if (critereObjectif.value === "rarete") {
        ORDRE_RARETES.forEach((rarete) => {
            const option = el("option", "", RARETES[rarete].label);
            option.value = rarete;
            valeurObjectif.append(option);
        });
    } else {
        Object.keys(TYPES).forEach((type) => {
            if (!CARTES.some((carte) => carte.type === type)) return;
            const option = el("option", "", type);
            option.value = type;
            valeurObjectif.append(option);
        });
    }

    valeurObjectif.value = [...valeurObjectif.options].some((option) => option.value === valeurPrecedente)
        ? valeurPrecedente
        : "";
    if (actualiserOptionsValeurObjectif) actualiserOptionsValeurObjectif();
}

function initialiserSelectPersonnalise(select) {
    const conteneur = select.closest(".select-personnalise");
    const bouton = conteneur.querySelector(".select-personnalise-bouton");
    const libelle = conteneur.querySelector(".select-personnalise-libelle");
    const options = conteneur.querySelector(".select-personnalise-options");
    const nom = conteneur.dataset.nom;

    const mettreAJourSelection = () => {
        const optionSelectionnee = select.selectedOptions[0];
        libelle.textContent = optionSelectionnee.textContent;
        bouton.setAttribute("aria-label", nom + " : " + optionSelectionnee.textContent);
        options.querySelectorAll("[role='option']").forEach((choix) => {
            choix.setAttribute("aria-selected", String(choix.dataset.valeur === select.value));
        });
    };

    const rafraichirOptions = () => {
        options.replaceChildren();
        [...select.options].forEach((option) => {
            const choix = el("button", "select-personnalise-choix", option.textContent);
            choix.type = "button";
            choix.dataset.valeur = option.value;
            choix.setAttribute("role", "option");
            choix.setAttribute("aria-selected", String(option.selected));
            choix.tabIndex = -1;
            options.append(choix);
        });
        mettreAJourSelection();
    };

    const fermer = (rendreFocus = false) => {
        options.hidden = true;
        bouton.setAttribute("aria-expanded", "false");
        if (rendreFocus) bouton.focus();
    };

    const ouvrir = () => {
        options.hidden = false;
        bouton.setAttribute("aria-expanded", "true");
        const selection = options.querySelector("[aria-selected='true']");
        if (selection) selection.focus();
    };

    bouton.addEventListener("click", () => {
        if (options.hidden) ouvrir();
        else fermer();
    });
    bouton.addEventListener("keydown", (evenement) => {
        if (evenement.key !== "ArrowDown" && evenement.key !== "ArrowUp") return;
        evenement.preventDefault();
        ouvrir();
    });
    options.addEventListener("click", (evenement) => {
        const choix = evenement.target.closest("[role='option']");
        if (!choix) return;
        select.value = choix.dataset.valeur;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        fermer(true);
    });
    options.addEventListener("keydown", (evenement) => {
        const choix = [...options.querySelectorAll("[role='option']")];
        const index = choix.indexOf(document.activeElement);
        let prochainIndex = index;
        if (evenement.key === "ArrowDown") prochainIndex = (index + 1) % choix.length;
        else if (evenement.key === "ArrowUp") prochainIndex = (index - 1 + choix.length) % choix.length;
        else if (evenement.key === "Home") prochainIndex = 0;
        else if (evenement.key === "End") prochainIndex = choix.length - 1;
        else if (evenement.key === "Escape") {
            evenement.preventDefault();
            fermer(true);
            return;
        } else {
            return;
        }
        evenement.preventDefault();
        choix[prochainIndex].focus();
    });
    conteneur.addEventListener("focusout", () => {
        window.setTimeout(() => {
            if (!conteneur.contains(document.activeElement)) fermer();
        }, 0);
    });
    document.addEventListener("click", (evenement) => {
        if (!conteneur.contains(evenement.target)) fermer();
    });
    select.addEventListener("change", () => {
        mettreAJourSelection();
        renderPokedex();
    });
    rafraichirOptions();
    return rafraichirOptions;
}

document.getElementById("menu-toggle").addEventListener("click", () => {
    const liens = document.getElementById("nav-links");
    const ouvert = liens.classList.toggle("ouvert");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", String(ouvert));
});

document.getElementById("nav-links").addEventListener("click", (evenement) => {
    const lien = evenement.target.closest("a");
    if (lien) {
        actualiserVisibilitePages(lien.hash);
        evenement.currentTarget.classList.remove("ouvert");
        document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
    }
});

const navBas = document.getElementById("nav-bas");
if (navBas) {
    navBas.addEventListener("click", (evenement) => {
        const lien = evenement.target.closest("a");
        if (!lien) return;
        actualiserVisibilitePages(lien.dataset.hash || lien.hash);
        const liens = document.getElementById("nav-links");
        if (liens) liens.classList.remove("ouvert");
        const menuToggle = document.getElementById("menu-toggle");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    });
}

function actualiserVisibilitePages(hash = window.location.hash) {
    const hashActuel = hash || "#accueil";
    document.getElementById("progression").hidden = hashActuel !== "#progression";
    document.getElementById("equipe").hidden = hashActuel !== "#equipe";
    document.getElementById("cadres").hidden = hashActuel !== "#cadres";
    document.getElementById("boosters").hidden = hashActuel !== "#boosters";
    document.getElementById("pokedex").hidden = hashActuel !== "#pokedex";
    document.getElementById("echange").hidden = hashActuel !== "#echange";
    document.getElementById("jeu").hidden = hashActuel !== "#jeu";
    document.querySelectorAll(".nav-links a").forEach((lien) => {
        lien.classList.toggle("active", lien.hash === hashActuel || (!hash && lien.hash === "#accueil"));
    });
    document.querySelectorAll(".nav-bas .onglet-bas").forEach((lien) => {
        const cible = lien.dataset.hash || lien.hash;
        lien.classList.toggle("active", cible === hashActuel || (!hash && cible === "#accueil"));
    });
    document.querySelectorAll(".zone:not([hidden])").forEach((zone) => {
        zone.style.animation = "none";
        void zone.offsetHeight;
        zone.style.animation = "";
    });
    if (hashActuel === "#boosters") renderRecompenseQuotidienne();
    if (hashActuel === "#equipe") renderEquipe();
}

window.addEventListener("hashchange", () => actualiserVisibilitePages());

document.querySelector('.hero a[href="#boosters"]').addEventListener("click", () => {
    actualiserVisibilitePages("#boosters");
});

document.getElementById("lien-jeu").addEventListener("click", () => {
    actualiserVisibilitePages("#jeu");
});

boutonRecompenseGrotte.addEventListener("click", () => ouvrirBooster("grotte", true));

contenuJeu.addEventListener("click", (evenement) => {
    const retirerEquipe = evenement.target.closest("[data-retirer-equipe]");
    if (retirerEquipe) {
        etat.equipe = etat.equipe.filter((id) => id !== retirerEquipe.dataset.retirerEquipe);
        sauver();
        renderMiniJeu();
        return;
    }

    const retour = evenement.target.closest("[data-retour-aventure]");
    if (retour) {
        zoneAventureSelectionnee = null;
        renderMiniJeu();
        return;
    }

    const combat = evenement.target.closest("[data-combat-aventure]");
    if (combat) {
        affronterZoneAventure(combat.dataset.zoneAventure, combat.dataset.combatAventure);
        return;
    }

    const zone = evenement.target.closest("[data-zone-aventure]");
    if (zone) {
        zoneAventureSelectionnee = zone.dataset.zoneAventure;
        renderMiniJeu();
        return;
    }

    const bouton = evenement.target.closest("[data-jeu-action]");
    if (bouton) {
        lancerPartieMemoire();
        return;
    }

    const carte = evenement.target.closest("[data-carte-memoire]");
    if (carte) retournerCarteMemoire(Number(carte.dataset.carteMemoire));
});

listeBoosters.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest("[data-booster]");
    if (!bouton || bouton.disabled) return;
    ouvrirBooster(bouton.dataset.booster);
});

listeDoublons.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest("[data-vendre]");
    if (bouton) vendreDoublon(bouton.dataset.vendre);
});

annoncesEchangeEl.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest("[data-annonce]");
    if (bouton) ouvrirAnnonceEchange(bouton.dataset.annonce);
});

document.getElementById("confirmer-echange").addEventListener("click", confirmerEchange);
dialogueEchange.addEventListener("close", () => {
    annonceEnCours = null;
});

boutonToutReveler.addEventListener("click", revelerToutes);
recherche.addEventListener("input", renderPokedex);
grille.addEventListener("click", (evenement) => {
    const carte = evenement.target.closest("[data-id]");
    if (carte) ouvrirDetail(carte.dataset.id);
});

document.getElementById("reset").addEventListener("click", () => {
    const confirme = window.confirm(
        "Cette action est irréversible et effacera toute la collection de ce navigateur. Pense à exporter une sauvegarde avant de continuer. Effacer la collection ?"
    );
    if (!confirme) return;
    etat = etatInitial();
    fraiches = new Set();
    notificationsMissions = [];
    notificationsProgression = [];
    messageMissions.textContent = "";
    messageProgressionEl.textContent = "";
    messageJeu.textContent = "";
    sauver();
    messageBooster.textContent = "Collection réinitialisée. Tu repars avec " + PIECES_DEPART + " pièces.";
    render();
});

document.getElementById("exporter-sauvegarde").addEventListener("click", async () => {
    try {
        await exporterSauvegarde();
    } catch (erreur) {
        if (erreur.name === "AbortError") return;
        messageSauvegarde.textContent = "Export impossible : " + erreur.message;
    }
});

document.getElementById("choisir-sauvegarde").addEventListener("click", () => fichierSauvegarde.click());
fichierSauvegarde.addEventListener("change", async () => {
    await importerSauvegarde(fichierSauvegarde.files[0]);
    fichierSauvegarde.value = "";
});

document.getElementById("confirmer-import-sauvegarde").addEventListener("click", () => {
    if (!sauvegardeEnAttente) {
        erreurApercuSauvegarde.textContent = "Aucune sauvegarde valide n’est prête à être importée.";
        return;
    }

    try {
        localStorage.setItem(CLE_STOCKAGE, JSON.stringify(sauvegardeEnAttente));
    } catch (erreur) {
        erreurApercuSauvegarde.textContent = "Import impossible : " + erreur.message;
        return;
    }

    arreterMinuterieMemoire();
    etat = sauvegardeEnAttente;
    sauvegardeEnAttente = null;
    fraiches = new Set();
    notificationsMissions = [];
    notificationsProgression = [];
    annonceEnCours = null;
    apercuSauvegarde.close();
    render();
    messageSauvegarde.textContent = "Sauvegarde importée avec succès.";
});

apercuSauvegarde.addEventListener("close", () => {
    sauvegardeEnAttente = null;
});

actualiserVisibilitePages(window.location.hash);
remplirFiltres();
remplirValeursObjectif();
[filtreType, filtreRarete, filtreCollection, triCartes, critereObjectif].forEach(initialiserSelectPersonnalise);
actualiserOptionsValeurObjectif = initialiserSelectPersonnalise(valeurObjectif);
critereObjectif.addEventListener("change", () => {
    remplirValeursObjectif();
    renderObjectifCollection();
});
render();

if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
        // Nettoie les anciens SW/caches qui cassaient les images après installation mobile
        const nettoyage = (async () => {
            try {
                const regs = await navigator.serviceWorker.getRegistrations();
                for (const reg of regs) {
                    const scriptURL = reg.active && reg.active.scriptURL || "";
                    // On laisse en place uniquement le worker actuel après ré-enregistrement
                }
                if (window.caches && caches.keys) {
                    const keys = await caches.keys();
                    await Promise.all(
                        keys
                            .filter((k) => k.startsWith("pokedex-collection-") || k === "pokedex-app-v24" || k === "pokedex-images-v24")
                            .map((k) => caches.delete(k))
                    );
                }
            } catch (_) { /* ignore */ }
            return navigator.serviceWorker.register("./service-worker.js");
        })();
        nettoyage.then((reg) => {
            reg.update().catch(() => {});
        }).catch((erreur) => {
            console.error("Impossible d’enregistrer le mode hors ligne du Pokédex.", erreur);
        });
    });
}

const boutonInstallation = document.getElementById("bouton-installation");
let invitationInstallation = null;

window.addEventListener("beforeinstallprompt", (evenement) => {
    evenement.preventDefault();
    invitationInstallation = evenement;
    if (boutonInstallation) boutonInstallation.hidden = false;
});

if (boutonInstallation) {
    boutonInstallation.addEventListener("click", async () => {
        if (invitationInstallation) {
            invitationInstallation.prompt();
            await invitationInstallation.userChoice;
            invitationInstallation = null;
            boutonInstallation.hidden = true;
            return;
        }

        const estIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
        const dansSafari = /safari/i.test(navigator.userAgent) && !/chrome|crios|fxios/i.test(navigator.userAgent);
        if (estIOS && dansSafari) {
            window.alert("Pour installer : ouvre le menu Partager, puis « Sur l’écran d’accueil ».");
        } else {
            window.alert("Ouvre le menu du navigateur puis choisit « Installer l’application » ou « Ajouter à l’écran d’accueil ».");
        }
    });

    const navigateurMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    const afficheSurMobile = window.matchMedia("(display-mode: standalone)").matches
        || window.navigator.standalone === true;
    if (navigateurMobile && !afficheSurMobile) boutonInstallation.hidden = false;
}

window.addEventListener("appinstalled", () => {
    invitationInstallation = null;
    if (boutonInstallation) boutonInstallation.hidden = true;
});

function initialiserAmbiance() {
    const zone = document.getElementById("ambiance-particules");
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (zone && !mouvementReduit) {
        for (let index = 0; index < 16; index += 1) {
            const particule = document.createElement("span");
            particule.className = "particule-ambiance";
            particule.style.left = (Math.random() * 100) + "%";
            particule.style.setProperty("--taille", (3 + Math.random() * 5) + "px");
            particule.style.setProperty("--duree", (14 + Math.random() * 16) + "s");
            particule.style.setProperty("--delai", (-Math.random() * 20) + "s");
            particule.style.setProperty("--derive", (-70 + Math.random() * 140) + "px");
            zone.append(particule);
        }
    }

    const heure = new Date().getHours();
    const indicateur = document.getElementById("indicateur-ambiance");
    let ambiance = "ambiance-nuit";
    let texte = "Nuit étoilée";
    let symbole = "☾";

    if (heure >= 5 && heure < 11) {
        ambiance = "ambiance-matin";
        texte = "Aube douce";
        symbole = "☀";
    } else if (heure >= 11 && heure < 18) {
        ambiance = "ambiance-jour";
        texte = "Brise du jour";
        symbole = "✦";
    } else if (heure >= 18 && heure < 22) {
        ambiance = "ambiance-soir";
        texte = "Ciel crépusculaire";
        symbole = "◐";
    }

    document.body.classList.add(ambiance);
    if (indicateur) {
        indicateur.textContent = symbole;
        indicateur.title = texte;
        indicateur.setAttribute("aria-label", texte);
    }
}

const ETAPES_TUTORIEL = [
    {
        hash: "#accueil",
        cible: null,
        centree: true,
        icone: "✨",
        titre: "Bienvenue, dresseur",
        texte: "Ce guide te montre les points clés. La zone en lumière indique où regarder. Tu peux passer à tout moment."
    },
    {
        hash: "#accueil",
        cible: ".ressources-nav",
        icone: "💰",
        titre: "Tes ressources",
        texte: "Pièces, énergie et essences s’affichent ici. Elles servent à acheter des boosters, explorer et améliorer tes Pokémon."
    },
    {
        hash: "#accueil",
        // mobile: onglet central ; desktop: lien du menu
        cible: ".nav-bas a[data-hash='#boosters'], .nav-links a[href='#boosters']",
        icone: "📦",
        titre: "Les boosters",
        texte: "Utilise cet accès pour ouvrir des paquets de 5 cartes. Une récompense gratuite t’attend aussi chaque jour."
    },
    {
        hash: "#boosters",
        cible: ".recompense-quotidienne",
        icone: "🎁",
        titre: "Récompense du jour",
        texte: "Réclame le booster gratuit ici, ou choisis un autre paquet plus bas dans la liste."
    },
    {
        hash: "#pokedex",
        cible: "#pokedex > .entete-zone",
        icone: "📕",
        titre: "Ton Pokédex",
        texte: "Ta collection est ici. Filtre par type ou rareté, puis appuie sur une carte pour la voir ou l’ajouter à l’équipe."
    },
    {
        hash: "#equipe",
        cible: "#equipe > .entete-zone",
        icone: "⚡",
        titre: "Ton équipe",
        texte: "Jusqu’à 3 Pokémon t’accompagnent. Améliore leurs stats et attaques avec des essences."
    },
    {
        hash: "#jeu",
        cible: "#jeu > .entete-zone",
        icone: "🗺️",
        titre: "L’aventure",
        texte: "Explore les zones une par une. L’énergie se régénère avec le temps ; les combats rapportent pièces et expérience."
    },
    {
        hash: "#boosters",
        cible: null,
        centree: true,
        icone: "🎯",
        titre: "À toi de jouer",
        texte: "Ouvre un booster pour démarrer ta collection, forme une équipe, puis pars à l’aventure. Bonne chasse !"
    }
];

function initialiserBulleBienvenue() {
    const bulle = document.getElementById("bulle-bienvenue");
    const bouton = document.getElementById("fermer-bienvenue");
    if (!bulle || !bouton) return;
    bulle.hidden = true;
    bouton.addEventListener("click", () => {
        bulle.hidden = true;
        localStorage.setItem("pokedex-bulle-bienvenue", "1");
    });
}

function initialiserTutoriel() {
    const conteneur = document.getElementById("tutoriel");
    const carte = document.getElementById("tutoriel-carte");
    const spotlight = document.getElementById("tutoriel-spotlight");
    const voile = conteneur && conteneur.querySelector(".tutoriel-voile");
    const titre = document.getElementById("tutoriel-titre");
    const texte = document.getElementById("tutoriel-texte");
    const icone = document.getElementById("tutoriel-icone");
    const progression = document.getElementById("tutoriel-progression");
    const boutonSuivant = document.getElementById("tutoriel-suivant");
    const boutonPrecedent = document.getElementById("tutoriel-precedent");
    const boutonPasser = document.getElementById("tutoriel-passer");
    if (!conteneur || !carte || !spotlight || !voile || !titre || !texte || !boutonSuivant || !boutonPrecedent || !boutonPasser) return;

    const CLE_TUTORIEL = "pokedex-tutoriel-vu";
    if (localStorage.getItem(CLE_TUTORIEL) === "1") return;

    let etape = 0;
    let cibleActive = null;
    let timerFocus = 0;
    const marge = 8;

    const elementVisible = (el) => {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 2 && rect.height > 2;
    };

    const resoudreCible = (selecteur) => {
        if (!selecteur) return null;
        for (const sel of selecteur.split(",").map((s) => s.trim())) {
            const el = document.querySelector(sel);
            if (elementVisible(el)) return el;
        }
        return null;
    };

    const retirerPulse = () => {
        if (cibleActive) {
            cibleActive.classList.remove("tutoriel-cible-pulse");
            cibleActive = null;
        }
    };

    // Pendant le guide, body.style.filter est neutralisé pour que fixed = viewport.
    const fixerCarte = () => {
        carte.classList.add("tutoriel-carte-centree");
        carte.style.left = "50%";
        carte.style.right = "auto";
        carte.style.top = "50%";
        carte.style.bottom = "auto";
        carte.style.transform = "translate(-50%, -50%)";
        carte.style.maxHeight = "min(50vh, 340px)";
    };

    const positionnerSpotlight = (el) => {
        if (!el) {
            spotlight.hidden = true;
            voile.style.opacity = "1";
            return;
        }
        const rect = el.getBoundingClientRect();
        const maxH = Math.min(rect.height, window.innerHeight * 0.4);
        const maxW = Math.min(rect.width, window.innerWidth - 12);
        const left = Math.max(4, rect.left + (rect.width - maxW) / 2 - marge);
        const top = Math.max(4, rect.top - marge);
        spotlight.hidden = false;
        voile.style.opacity = "0";
        spotlight.style.top = `${Math.round(top)}px`;
        spotlight.style.left = `${Math.round(left)}px`;
        spotlight.style.width = `${Math.round(maxW + marge * 2)}px`;
        spotlight.style.height = `${Math.round(maxH + marge * 2)}px`;
        const rayon = window.getComputedStyle(el).borderRadius;
        spotlight.style.borderRadius = (rayon && rayon !== "0px") ? rayon : "14px";
    };

    const positionnerVoile = () => {
        voile.style.position = "absolute";
        voile.style.inset = "0";
        voile.style.top = "";
        voile.style.left = "";
        voile.style.width = "";
        voile.style.height = "";
    };

    const attendreFrame = () => new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    const scrollerCible = async (cible, hash) => {
        const hero = document.getElementById("accueil");
        // Pendant le guide, on masque l'accueil hors étape 1-3 pour éviter un long défilement
        if (hero) {
            const surAccueil = !hash || hash === "#accueil";
            hero.hidden = !surAccueil;
        }
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        await attendreFrame();

        if (!cible) return;
        // Recentrer légèrement si la cible n'est pas assez visible
        const rect = cible.getBoundingClientRect();
        const margeBas = Math.min(200, window.innerHeight * 0.35);
        if (rect.top < 48 || rect.bottom > window.innerHeight - margeBas) {
            const delta = rect.top - 80;
            window.scrollBy({ top: delta, left: 0, behavior: "auto" });
            await attendreFrame();
        }
    };

    const afficherEtape = async () => {
        const donnee = ETAPES_TUTORIEL[etape];
        if (!donnee) return;

        retirerPulse();
        progression.textContent = `${etape + 1} / ${ETAPES_TUTORIEL.length}`;
        icone.textContent = donnee.icone;
        titre.textContent = donnee.titre;
        texte.textContent = donnee.texte;
        boutonPrecedent.hidden = etape === 0;
        boutonPrecedent.style.display = etape === 0 ? "none" : "";
        boutonSuivant.textContent = etape === 0
            ? "Commencer"
            : (etape === ETAPES_TUTORIEL.length - 1 ? "Terminer" : "Suivant");

        // Navigation de page
        if (donnee.hash) {
            navigationInterne = true;
            if (window.location.hash !== donnee.hash) {
                window.location.hash = donnee.hash;
            }
            actualiserVisibilitePages(donnee.hash);
            navigationInterne = false;
        }
        await attendreFrame();

        const cible = resoudreCible(donnee.cible);
        await scrollerCible(cible, donnee.hash);
        await attendreFrame();

        positionnerVoile();
        fixerCarte();
        positionnerSpotlight(cible);
        if (cible) {
            cible.classList.add("tutoriel-cible-pulse");
            cibleActive = cible;
        }
    };

    const relancerFocus = () => {
        window.clearTimeout(timerFocus);
        timerFocus = window.setTimeout(() => {
            if (!conteneur.hidden) afficherEtape();
        }, 100);
    };

    const fermer = () => {
        retirerPulse();
        spotlight.hidden = true;
        conteneur.hidden = true;
        document.body.classList.remove("tutoriel-actif");
        document.body.style.filter = "";
        const hero = document.getElementById("accueil");
        if (hero) hero.hidden = false;
        localStorage.setItem(CLE_TUTORIEL, "1");
        localStorage.setItem("pokedex-bulle-bienvenue", "1");
        window.removeEventListener("resize", relancerFocus);
        window.removeEventListener("hashchange", bloquerHashPendantTutoriel);
        if (window.location.hash !== "#boosters") {
            window.location.hash = "#boosters";
        } else {
            actualiserVisibilitePages("#boosters");
        }
    };

    let navigationInterne = false;
    // Empêche la nav bas / liens de changer d’étape hors contrôles
    const bloquerHashPendantTutoriel = () => {
        if (conteneur.hidden || navigationInterne) return;
        const voulu = ETAPES_TUTORIEL[etape]?.hash || "#accueil";
        if (window.location.hash !== voulu) {
            navigationInterne = true;
            window.location.hash = voulu;
            actualiserVisibilitePages(voulu);
            navigationInterne = false;
        }
    };

    let enTransition = false;
    boutonSuivant.addEventListener("click", async () => {
        if (enTransition) return;
        if (etape >= ETAPES_TUTORIEL.length - 1) {
            fermer();
            return;
        }
        enTransition = true;
        etape += 1;
        try { await afficherEtape(); } finally { enTransition = false; }
    });

    boutonPrecedent.addEventListener("click", async () => {
        if (enTransition || etape <= 0) return;
        enTransition = true;
        etape -= 1;
        try { await afficherEtape(); } finally { enTransition = false; }
    });

    boutonPasser.addEventListener("click", fermer);
    window.addEventListener("resize", relancerFocus);
    window.addEventListener("hashchange", bloquerHashPendantTutoriel);

    window.setTimeout(() => {
        conteneur.hidden = false;
        document.body.classList.add("tutoriel-actif");
        // Le filter d'ambiance sur body casse position:fixed — on le neutralise pendant le guide
        document.body.style.filter = "none";
        afficherEtape();
        boutonSuivant.focus({ preventScroll: true });
    }, 500);
}

function initialiserSon() {
    const bouton = document.getElementById("son-toggle");
    if (!bouton) return;

    let contexte = null;
    let actif = localStorage.getItem("pokedex-son") === "1";
    const mettreAJour = () => {
        bouton.setAttribute("aria-pressed", String(actif));
        bouton.textContent = actif ? "🔊" : "🔇";
        bouton.setAttribute("aria-label", actif ? "Désactiver les sons" : "Activer les sons");
    };

    const bip = (frequence = 440, duree = 0.06, volume = 0.025) => {
        if (!actif) return;
        contexte ||= new (window.AudioContext || window.webkitAudioContext)();
        const oscillateur = contexte.createOscillator();
        const gain = contexte.createGain();
        oscillateur.type = "sine";
        oscillateur.frequency.value = frequence;
        gain.gain.setValueAtTime(volume, contexte.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, contexte.currentTime + duree);
        oscillateur.connect(gain);
        gain.connect(contexte.destination);
        oscillateur.start();
        oscillateur.stop(contexte.currentTime + duree);
    };

    bouton.addEventListener("click", () => {
        actif = !actif;
        localStorage.setItem("pokedex-son", actif ? "1" : "0");
        mettreAJour();
        if (actif) bip(660, 0.08);
    });

    document.addEventListener("pointerdown", (evenement) => {
        if (!actif) return;
        if (evenement.target.closest(".bouton, .son-toggle, .jeu-acces")) bip(420, 0.035);
    });

    mettreAJour();
}

function initialiserInclinaisonCartes() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.addEventListener("pointermove", (evenement) => {
        const carte = evenement.target.closest(".carte-poke.possedee");
        if (!carte) return;
        const boite = carte.getBoundingClientRect();
        const x = (evenement.clientX - boite.left) / boite.width - 0.5;
        const y = (evenement.clientY - boite.top) / boite.height - 0.5;
        carte.style.setProperty("--tilt-x", (-y * 7) + "deg");
        carte.style.setProperty("--tilt-y", (x * 9) + "deg");
    });

    document.addEventListener("pointerout", (evenement) => {
        const carte = evenement.target.closest(".carte-poke.possedee");
        if (carte && !carte.contains(evenement.relatedTarget)) {
            carte.style.setProperty("--tilt-x", "0deg");
            carte.style.setProperty("--tilt-y", "0deg");
        }
    });
}

function initialiserAnimationPieces() {
    const pieces = document.getElementById("pieces");
    if (!pieces) return;

    let valeurAffichee = null;
    const observer = new MutationObserver(() => {
        if (pieces.dataset.anime === "1") return;
        const cible = Number.parseInt(pieces.textContent, 10);
        if (!Number.isFinite(cible)) return;
        if (valeurAffichee === null) {
            valeurAffichee = cible;
            return;
        }

        const depart = valeurAffichee;
        const difference = cible - depart;
        if (difference === 0) return;
        pieces.dataset.anime = "1";
        const debut = performance.now();
        const duree = 420;

        const animer = (instant) => {
            const progression = Math.min((instant - debut) / duree, 1);
            const adoucie = 1 - Math.pow(1 - progression, 3);
            pieces.textContent = Math.round(depart + difference * adoucie) + " pièces";
            if (progression < 1) {
                requestAnimationFrame(animer);
            } else {
                pieces.textContent = cible + " pièces";
                valeurAffichee = cible;
                delete pieces.dataset.anime;
            }
        };

        requestAnimationFrame(animer);
    });

    observer.observe(pieces, { childList: true, characterData: true, subtree: true });
}

initialiserAmbiance();
initialiserBulleBienvenue();
initialiserTutoriel();
initialiserSon();
initialiserInclinaisonCartes();
initialiserAnimationPieces();
window.setInterval(preparerAventure, 60 * 1000);
window.addEventListener("focus", preparerAventure);
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) preparerAventure();
});
