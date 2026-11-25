
const cartes: (number | string)[] = [
    2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'D', 'K', 'A'
];


console.log(cartes);
const melanger = (tableau: (number | string)[]) => {
    return tableau.sort(() => Math.random() - 0.5);
};


console.log(melanger(cartes));


// Mélanger les cartes
cartes.sort(() => Math.random() - 0.5);


// Le croupier tire 1 carte
const croupier = cartes.pop();


// Le joueur tire 2 cartes
const joueur1 = cartes.pop();
const joueur2 = cartes.pop();


console.log("Carte du croupier :", croupier);
console.log("Cartes du joueur :", joueur1, joueur2);


type Carte = {
    valeur: number;
    rang: string;
};


function creerSabot(): Carte[] {
    const sabot: Carte[] = [];


    const couleurs = ["Coeur", "Carreau", "Pique", "Trefle"];


    const rangs = [
        { rang: "2", valeur: 2 },
        { rang: "3", valeur: 3 },
        { rang: "4", valeur: 4 },
        { rang: "5", valeur: 5 },
        { rang: "6", valeur: 6 },
        { rang: "7", valeur: 7 },
        { rang: "8", valeur: 8 },
        { rang: "9", valeur: 9 },
        { rang: "10", valeur: 10 },
        { rang: "J", valeur: 10 },
        { rang: "Q", valeur: 10 },
        { rang: "K", valeur: 10 },
        { rang: "A", valeur: 11 }
    ];


    // 6 paquets de 52 cartes
    for (let paquet = 0; paquet < 6; paquet++) {
        for (const couleur of couleurs) {
            for (const carte of rangs) {
                sabot.push({
                    valeur: carte.valeur,
                    rang: carte.rang
                });
            }
        }
    }


    return melangerSabot(sabot);
}


function melangerSabot(sabot: Carte[]): Carte[] {
    for (let i = sabot.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));


        [sabot[i], sabot[j]] = [sabot[j], sabot[i]];
    }


    return sabot;
}


let sabot: Carte[] = creerSabot();
let cartesTirees = 0;




function tirerCarte(): Carte {


    if (sabot.length === 0) {
        throw new Error("Sabot vide");
    }


    cartesTirees++;


    return sabot.pop()!;
}


// Compter uniquement les cartes visibles
function tirerCarteVisible(): Carte {


    const carte = tirerCarte();


    compterCarte(carte);


    return carte;
}




console.log("Nombre de cartes :", sabot.length);


type Main = Carte[];


function calculerScore(main: Main): number {
    let total = 0;
    let nombreAs = 0;


    for (const carte of main) {
        total += carte.valeur;


        if (carte.rang === "A") {
            nombreAs++;
        }
    }


    // Transformer les As de 11 en 1 si nécessaire
    while (total > 21 && nombreAs > 0) {
        total -= 10;
        nombreAs--;
    }


    return total;
}


function estBlackjack(main: Main): boolean {
    return (
        main.length === 2 &&
        calculerScore(main) === 21
    );
}


function estPerdu(main: Main): boolean {
    return calculerScore(main) > 21;
}


type Action = "T" | "R" | "D" | "P" | "A";


const colonnes = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "A"];


// Totaux durs : lignes de 5 à 17+
const strategieDure: Record<string, Action[]> = {
    "5":  ["T","T","T","T","T","T","T","T","T","T"],
    "6":  ["T","T","T","T","T","T","T","T","T","T"],
    "7":  ["T","T","T","T","T","T","T","T","T","T"],
    "8":  ["T","T","T","T","T","T","T","T","T","T"],
    "9":  ["T","D","D","D","D","T","T","T","T","T"],
    "10": ["D","D","D","D","D","D","D","D","T","T"],
    "11": ["D","D","D","D","D","D","D","D","T","T"],
    "12": ["T","T","R","R","R","T","T","T","T","T"],
    "13": ["R","R","R","R","R","T","T","T","T","T"],
    "14": ["R","R","R","R","R","T","T","T","T","T"],
    "15": ["R","R","R","R","R","T","T","T","T","T"],
    "16": ["R","R","R","R","R","T","T","T","T","T"],
    "17": ["R","R","R","R","R","R","R","R","R","R"]
};


// Paires
const strategiePaires: Record<string, Action[]> = {
    "A-A":  ["P","P","P","P","P","P","P","P","P","P"],
    "10-10":["R","R","R","R","R","R","R","R","R","R"],
    "9-9":  ["P","P","P","P","P","R","P","P","R","R"],
    "8-8":  ["P","P","P","P","P","P","P","P","P","P"],
    "7-7":  ["P","P","P","P","P","P","T","T","T","T"],
    "6-6":  ["P","P","P","P","P","T","T","T","T","T"],
    "5-5":  ["D","D","D","D","D","D","D","D","T","T"],
    "4-4":  ["T","T","T","P","P","T","T","T","T","T"],
    "3-3":  ["P","P","P","P","P","P","T","T","T","T"],
    "2-2":  ["P","P","P","P","P","P","T","T","T","T"]
};


// Totaux souples
const strategieSouple: Record<string, Action[]> = {
    "A-10":["R","R","R","R","R","R","R","R","R","A"],
    "A-9": ["R","R","R","R","R","R","R","R","R","R"],
    "A-8": ["R","R","R","R","R","R","R","R","R","R"],
    "A-7": ["D","D","D","D","D","R","R","T","T","T"],
    "A-6": ["T","D","D","D","D","T","T","T","T","T"],
    "A-5": ["T","T","D","D","D","T","T","T","T","T"],
    "A-4": ["T","T","D","D","D","T","T","T","T","T"],
    "A-3": ["T","T","T","D","D","T","T","T","T","T"],
    "A-2": ["T","T","T","D","D","T","T","T","T","T"]
};


function choisirAction(
    main: Main,
    carteCroupier: Carte
): Action {


    const index = colonnes.indexOf(carteCroupier.rang);


    if (index === -1) {
        throw new Error("Carte du croupier inconnue");
    }


    const score = calculerScore(main);


    // Vérifier si la main contient un As compté comme 11
    const totalBrut = main.reduce(
        (somme, carte) => somme + carte.valeur, 0
    );


    const souple = main.some(carte => carte.rang === "A")
        && totalBrut === score;


    // Vérifier les paires
    if (main.length === 2) {
        const paire = main[0].valeur === main[1].valeur;


        if (paire) {
            const cle = main[0].valeur === 11
                ? "A-A"
                : main[0].valeur === 10
                    ? "10-10"
                    : `${main[0].valeur}-${main[0].valeur}`;


            if (strategiePaires[cle]) {
                return strategiePaires[cle][index];
            }
        }
    }


    // Vérifier les totaux souples
    if (souple && score >= 13 && score <= 21) {
        const valeurAs = score - (totalBrut - 11);
        const autreValeur = score - 11;
        const cle = `A-${autreValeur}`;


        if (strategieSouple[cle]) {
            return strategieSouple[cle][index];
        }
    }


    // Totaux durs
    const cle = score >= 17 ? "17" : String(score);


    return strategieDure[cle]?.[index] ?? "T";
}


function jouerCroupier(mainCroupier: Main): void {


    while (calculerScore(mainCroupier) < 17) {
        mainCroupier.push(tirerCarte());
    }
}


let seuilMelange = 290;
let melangeEnAttente = false;


function initialiserSeuil(): void {
    seuilMelange =
        Math.floor(Math.random() * 21) + 280;
}


function verifierSabot(): void {
    if (cartesTirees >= seuilMelange) {
        melangeEnAttente = true;
    }
}


function finDeMain(): void {


    verifierSabot();


    if (melangeEnAttente) {


        sabot = creerSabot();


        cartesTirees = 0;
        compteCartes = 0;


        melangeEnAttente = false;
        initialiserSeuil();


        console.log("Sabot mélangé");
        console.log("Compte remis à zéro");
    }
}


type MainJoueur = {
    cartes: Main;
    mise: number;
    terminee: boolean;
    blackjackNaturel: boolean;
};


function creerMainsPartagees(
    main: Main,
    mise: number
): MainJoueur[] {


    if (main.length !== 2 ||
        main[0].valeur !== main[1].valeur) {
        throw new Error("Partage impossible");
    }


    const main1: MainJoueur = {
        cartes: [main[0], tirerCarte()],
        mise,
        terminee: false,
        blackjackNaturel: false
    };


    const main2: MainJoueur = {
        cartes: [main[1], tirerCarte()],
        mise,
        terminee: false,
        blackjackNaturel: false
    };


    // Les As partagés reçoivent une seule carte
    if (main[0].rang === "A") {
        main1.terminee = true;
        main2.terminee = true;
    }


    return [main1, main2];
}


type BilanSimulation = {
    victoires: number;
    defaites: number;
    egalites: number;
    capitalFinal: number;
    objectifAtteint: boolean;
};


function simuler100Parties(): void {


    let totalVictoires = 0;
    let totalDefaites = 0;
    let totalEgalites = 0;


    let objectifsAtteints = 0;
    let arretsSansJetons = 0;


    let totalCapitalFinal = 0;


    for (let i = 1; i <= 100; i++) {


        // Lancer une nouvelle simulation indépendante


        function simulerPartie(): BilanSimulation {


            let capital = 1000;


            let victoires = 0;
            let defaites = 0;
            let egalites = 0;


            while (capital >= 10 && capital < 2000) {


                // Mise de départ
                const mise = 10;


                // Exemple temporaire de résultat
                const resultat = Math.random();


                if (resultat < 0.45) {
                    capital += mise;
                    victoires++;
                }
                else if (resultat < 0.85) {
                    capital -= mise;
                    defaites++;
                }
                else {
                    egalites++;
                }
            }


            return {
                victoires,
                defaites,
                egalites,
                capitalFinal: capital,
                objectifAtteint: capital >= 2000
            };
        }


        const resultat: BilanSimulation = simulerPartie();


        totalVictoires += resultat.victoires;
        totalDefaites += resultat.defaites;
        totalEgalites += resultat.egalites;


        totalCapitalFinal += resultat.capitalFinal;


        if (resultat.objectifAtteint) {
            objectifsAtteints++;
        } else {
            arretsSansJetons++;
        }
    }


    // Calcul du ratio victoires / défaites
    const ratio = totalDefaites === 0
        ? "Non calculable (aucune défaite)"
        : (totalVictoires / totalDefaites).toFixed(2);


    // Pourcentage de victoires parmi les mains non nulles
    const mainsDecisives = totalVictoires + totalDefaites;


    const pourcentageVictoires = mainsDecisives === 0
        ? 0
        : (totalVictoires / mainsDecisives) * 100;


    const moyenneCapital = totalCapitalFinal / 100;


    // Affichage du rapport
    console.log("===== RAPPORT BLACKJACK =====");


    console.log("Simulations réalisées : 100");


    console.log("Total victoires :", totalVictoires);
    console.log("Total défaites :", totalDefaites);
    console.log("Total égalités :", totalEgalites);


    console.log("Ratio victoires/défaites :", ratio);


    console.log(
        "Pourcentage de victoires :",
        pourcentageVictoires.toFixed(2), "%"
    );


    console.log(
        "Objectifs atteints :",
        objectifsAtteints
    );


    console.log(
        "Arrêts faute de jetons :",
        arretsSansJetons
    );


    console.log(
        "Capital final moyen :",
        moyenneCapital.toFixed(2),
        "jetons"
    );


    console.log("=============================");
}


// Lancement des 100 simulations
simuler100Parties();


let compteCartes = 0;


// Calcul du compte Hi-Lo
function compterCarte(carte: Carte): void {


    if (carte.valeur >= 2 && carte.valeur <= 6) {
        compteCartes++;
    }
    else if (carte.valeur >= 10) {
        compteCartes--;
    }
}


// Calcul du nombre de paquets restants
function calculerTrueCount(): number {


    const paquetsRestants = Math.max(
        sabot.length / 52,
        0.25
    );


    return compteCartes / paquetsRestants;
}


function calculerMise(capital: number): number {


    const trueCount = calculerTrueCount();


    let mise = 10;


    if (trueCount >= 4) {
        mise = 80;
    }
    else if (trueCount >= 3) {
        mise = 60;
    }
    else if (trueCount >= 2) {
        mise = 40;
    }
    else if (trueCount >= 1) {
        mise = 20;
    }


    // Ne jamais miser plus que le capital disponible
    return Math.min(mise, capital);
}
