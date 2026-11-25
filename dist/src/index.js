"use strict";
const cartes = [
    2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "D", "K", "A",
];
// Mélange de Fisher-Yates (uniforme)
const melanger = (tableau) => {
    for (let i = tableau.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
    }
    return tableau;
};
function piocher() {
    const carte = cartes.pop();
    if (carte === undefined)
        throw new Error("Le paquet est vide");
    return carte;
}
function valeurCarte(carte) {
    if (typeof carte === "number")
        return carte;
    if (carte === "J" || carte === "D" || carte === "K")
        return 10;
    if (carte === "A")
        return 11;
    return 0;
}
function calculerPoints(main) {
    let total = 0;
    let as = 0;
    for (const carte of main) {
        total += valeurCarte(carte);
        if (carte === "A")
            as++;
    }
    while (total > 21 && as > 0) {
        total -= 10;
        as--;
    }
    return total;
}
// --- Début de la partie ---
melanger(cartes);
const croupier = [piocher()];
const joueur = [piocher(), piocher()];
console.log("Carte du croupier :", croupier);
// --- Tour du joueur ---
let pointsJoueur = calculerPoints(joueur);
while (pointsJoueur < 21) {
    console.log("Vos cartes :", joueur, "→", pointsJoueur, "points");
    const choix = prompt("Voulez-vous tirer une carte (H) ou rester (S) ?");
    if ((choix === null || choix === void 0 ? void 0 : choix.toUpperCase()) === "H") {
        joueur.push(piocher());
        pointsJoueur = calculerPoints(joueur);
    }
    else if ((choix === null || choix === void 0 ? void 0 : choix.toUpperCase()) === "S") {
        break;
    }
}
console.log("Vos cartes :", joueur, "→", pointsJoueur, "points");
// --- Résultat ---
if (pointsJoueur > 21) {
    console.log("Le joueur a perdu !");
}
else {
    // Tour du croupier : il tire jusqu'à 17 minimum
    while (calculerPoints(croupier) < 17) {
        croupier.push(piocher());
    }
    const pointsCroupier = calculerPoints(croupier);
    console.log("Cartes du croupier :", croupier, "→", pointsCroupier, "points");
    if (pointsCroupier > 21 || pointsJoueur > pointsCroupier) {
        console.log("Le joueur gagne !");
    }
    else if (pointsJoueur < pointsCroupier) {
        console.log("Le croupier gagne !");
    }
    else {
        console.log("Égalité !");
    }
}
