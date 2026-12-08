
let scoreJoueur = 0;
let scoreOrdi = 0;
let parties = 0; 

function jouer(joueur) {

    if (parties === 10) {
        return;
    }
    parties = parties + 1;

    const options = ["pierre", "feuille", "ciseaux"];
    const nombre = Math.floor(Math.random() * 3); 
    const ordi = options[nombre];

    let resultat;

    if (joueur === ordi) {
        resultat = "Égalité !";
    } else if (
        (joueur === "pierre" && ordi === "ciseaux") ||
        (joueur === "feuille" && ordi === "pierre") ||
        (joueur === "ciseaux" && ordi === "feuille")
    ) {
        resultat = "Tu as gagné !";
        scoreJoueur = scoreJoueur + 1;
    } else {
        resultat = "Tu as perdu !";
        scoreOrdi = scoreOrdi + 1;
    }

    document.querySelector("choix").textContent =
        "Toi : " + joueur + " | Ordinateur : " + ordi;
    document.querySelector("resultat").textContent = resultat;
    document.querySelector("score").textContent =
        "Toi : " + scoreJoueur + " - Ordinateur : " + scoreOrdi +
        " (partie " + parties + "/10)";

    if (parties === 10) {
        document.querySelector("resultat").textContent =
            resultat + " Partie terminée !";
    }
}


function rejouer() {
    scoreJoueur = 0;
    scoreOrdi = 0;
    parties = 0;

    document.querySelector("choix").textContent = "";
    document.querySelector("resultat").textContent = "À toi de jouer !";
    document.querySelector("score").textContent = "Toi : 0 - Ordinateur : 0";
}

document.querySelector(".pierre").addEventListener("click", function () {
    jouer("pierre");
});
document.querySelector(".feuille").addEventListener("click", function () {
    jouer("feuille");
});
document.querySelector(".ciseaux").addEventListener("click", function () {
    jouer("ciseaux");
});
document.querySelector("rejouer").addEventListener("click", rejouer);