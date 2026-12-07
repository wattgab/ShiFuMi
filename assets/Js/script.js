const btnCiseaux = document.querySelector(".ciseaux");
const btnFeuille = document.querySelector(".feuille");
const btnPierre = document.querySelector(".pierre");
const button = document.querySelectorAll(".button").forEach((btn) => {
    btn.addEventListener("click", (event) => {
        const button = event.currentTarget;
        console.log(button.value)
    })
})


/*console.log(btnCiseaux)

function duel() {
    const button = document.querySelectorAll(".button")
    const choix = ["ciseaux", "feuille", "pierre"];
    const choixRandom = choix[Math.floor(Math.random() * choix.length)];
    if (btnCiseaux);
    choixOrdi = choixRandom;
    console.log(choixRandom)
}

duel();*/