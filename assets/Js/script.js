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

// tableau qui permet de savoir qui bat quoi 
const bat = {
    pierre: 'ciseaux',
    feuille: 'pierre',
    ciseaux: 'feuille'
};

const manchesMax = 10;
let avatarChoisi = null;
let manches = 0;
let scoreJoueur = 0;
let scoreAdversaire = 0;

function afficherEcran(nom) {
    const enJeu = nom === 'jeu';

    inscription.classList.toggle('hidden', enJeu);
    jeu.classList.toggle('hidden', !enJeu);
    footer.classList.toggle('hidden', !enJeu);
}