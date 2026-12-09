const inscription = document.querySelector('.inscription');
const jeu = document.querySelector('.game');
const footer = document.querySelector('footer');
const formulaire = document.querySelector('.inscription form');
const champPseudo = document.querySelector('#pseudo');
const boutonsAvatar = document.querySelectorAll('.avatar button');
const pseudoAffiche = document.querySelector('.pseudo-avatar p');
const avatarAffiche = document.querySelector('.pseudo-avatar img');
const compteurs = document.querySelectorAll('.compteur p');
const choixPossibles = ['pierre', 'feuille', 'ciseaux'];
const resultat = document.querySelector('.victoire-defaite');
const blocVictoire = document.querySelector('.victoire');
const blocDefaite = document.querySelector('.defaite');


const manchesMax = 10;
let avatarChoisi = null;
let manches = 0;
let scoreJoueur = 0;
let scoreAdversaire = 0;

function afficherEcran(nom) {
    inscription.classList.add('hidden');
    jeu.style.display = 'none';
    resultat.style.display = 'none';
    footer.classList.remove('hidden');
    if (nom === 'inscription') {
        inscription.classList.remove('hidden');
        footer.classList.add('hidden');
    } else if (nom === 'jeu') {
        jeu.style.display = '';
    } else {
        resultat.style.display = '';
    }
}

function afficherFin() {
    if (scoreJoueur > scoreAdversaire) {
        blocVictoire.style.display = '';
        blocDefaite.style.display = 'none';
        afficherEcran('fin');
    } else if (scoreJoueur < scoreAdversaire) {
        blocVictoire.style.display = 'none';
        blocDefaite.style.display = '';
        afficherEcran('fin');
    } else if (scoreJoueur = scoreAdversaire) {
        blocVictoire.style.display = 'none';
        blocDefaite.style.display = '';
        afficherEcran(`fin`);
    }
}

function afficherMain(choix, suffixe) {
    choixPossibles.forEach(function (nom) {
        const image = document.querySelector('.img-choice-' + nom + suffixe);

        if (nom === choix) {
            image.style.display = 'block';
        } else {
            image.style.display = 'none';
        }
    });
}


function afficherScores() {
    compteurs[0].textContent = scoreJoueur;
    compteurs[1].textContent = scoreAdversaire;
}

function activerChoix(actif) {
    document.querySelector('.button-choice .pierre').disabled = !actif;
    document.querySelector('.button-choice .feuille').disabled = !actif;
    document.querySelector('.button-choice .ciseaux').disabled = !actif;
}

function nouvellePartie() {
    manches = 0;
    scoreJoueur = 0;
    scoreAdversaire = 0;

    afficherScores();
    afficherMain(null, '');
    afficherMain(null, '-adv');
    activerChoix(true);
    afficherEcran('jeu');
}

function jouerManche(choixJoueur) {
    if (manches >= manchesMax) {
        return;
    }

    const hasard = Math.floor(Math.random() * choixPossibles.length);
    const choixAdversaire = choixPossibles[hasard];

    afficherMain(choixJoueur, '');
    afficherMain(choixAdversaire, '-adv');

    if (choixJoueur === choixAdversaire) {
    } else if (choixJoueur === 'pierre' && choixAdversaire === 'ciseaux') {
        scoreJoueur++;
    } else if (choixJoueur === 'feuille' && choixAdversaire === 'pierre') {
        scoreJoueur++;
    } else if (choixJoueur === 'ciseaux' && choixAdversaire === 'feuille') {
        scoreJoueur++;
    } else {
        scoreAdversaire++;
    }
    manches++;
    afficherScores();

    if (manches === manchesMax) {
        activerChoix(false);
        afficherFin();
    }
}

function commencer() {
    const pseudo = champPseudo.value.trim();

    if (pseudo.length < 2 || pseudo.length > 10) {
        return;
    }

    if (avatarChoisi === null) {
        return;
    }

    pseudoAffiche.textContent = pseudo;
    avatarAffiche.src = avatarChoisi;

    nouvellePartie();
    afficherEcran('jeu');
}

function viderInscription() {
    champPseudo.value = '';
    avatarChoisi = null;

    boutonsAvatar.forEach(function (bouton) {
        bouton.classList.remove('selected');
    });
}

boutonsAvatar.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
        boutonsAvatar.forEach(function (autre) {
            autre.classList.remove('selected');
        });

        bouton.classList.add('selected');
        avatarChoisi = bouton.querySelector('img').src;
    });
});

formulaire.addEventListener('submit', function (event) {
    event.preventDefault();
    commencer();
});

document.querySelector('.jouer').addEventListener('click', commencer);
document.querySelector('.abandonner').addEventListener('click', viderInscription);

choixPossibles.forEach(function (nom) {
    document.querySelector('.button-choice .' + nom).addEventListener('click', function () {
        jouerManche(nom);
    });
});

document.querySelector('.rejouer').addEventListener('click', nouvellePartie);

document.querySelector('.conceder').addEventListener('click', function () {
    afficherEcran('inscription');
});

champPseudo.maxLength = 10;
afficherEcran('inscription');