let timer = null;
let largeur = 0;

function demarrer() {
    if (timer !== null) return; // éviter plusieurs timers
    largeur = 0;
    document.getElementById("barre").style.width = "0%";

    timer = setInterval(function() {
        largeur += 2;
        document.getElementById("barre").style.width = largeur + "%";
        if (largeur >= 100) {
            clearInterval(timer);
            timer = null;
        }
    }, 100);
}
