"use strict";
const nombreDeBilles = 10;
let nombreJoueur = 0;
let couleurBille = "rouge";
let nombreDeBilleParPersonne = 1;
let nomDuJeu = "rond";
let nombreDeBilleAmiSer = 0;
let nombreDeBilleGagneParJoueur = 0;
let nombreDeBilleGagneParUnJoueur = 0;
//let formedesbilles:any=null;
let formeDesBilles = ["rond", "carré", "triangle"];
function ecrireMessage(message) {
    console.log(message);
}
function afficherNommbredebillequejai(nombre) {
    ecrireMessage("Nombre de billes que j'ai : " + nombre);
}
function afficherlenombredebillequejai2() {
    ecrireMessage("le nombre est:" + nombreDeBilles);
}
function afficherNommbredebillequejaiautrement() {
    ecrireMessage("Nombre de billes que j'ai : " + nombreDeBilles);
}
/**
 * Affiche la liste des formes des billes.
 *
 * @example
 * afficheFormedesbilles();
 */
function afficheFormedesbilles() {
    ecrireMessage("Forme des billes :");
    const premeierforme = formeDesBilles[0];
    const deuxiemeforme = formeDesBilles[1];
    const troisiemeforme = formeDesBilles[2];
    ecrireMessage("1. " + premeierforme);
    ecrireMessage("2. " + deuxiemeforme);
    ecrireMessage("3. " + troisiemeforme);
}
function nombreDeformesdebilles() {
    return formeDesBilles.length;
}
function afficheNombreDeformesdebilles() {
    const nombredeformesdebilles = nombreDeformesdebilles();
    ecrireMessage("Nombre de formes de billes : " + nombredeformesdebilles);
}
console.log("JEUX DE BILLES");
ecrireMessage("Bienvenue dans le jeux de billes");
ecrireMessage("Le but du jeux est de gagner le plus de billes possible");
ecrireMessage("Le joueur qui gagne le plus de billes gagne la partie");
ecrireMessage("Le joueur qui perd le plus de billes perd la partie");
ecrireMessage("Le joueur qui a le plus de billes à la fin de la partie gagne la partie");
afficheFormedesbilles();
afficherNommbredebillequejai(5);
afficherlenombredebillequejai2();
afficherNommbredebillequejaiautrement();
nombreDeformesdebilles();
afficheNombreDeformesdebilles();
