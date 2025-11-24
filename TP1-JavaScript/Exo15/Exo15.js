let timer = null;
let reste = 0;

function lancer() {
    if (timer !== null) {
        // déjà en cours
        return;
    }

    reste = Number(document.getElementById("sec").value);

    if (isNaN(reste) || reste <= 0) {
        document.getElementById("affichage").innerHTML =
            "Veuillez saisir un nombre de secondes > 0.";
        return;
    }

    document.getElementById("affichage").innerHTML =
        "Il reste " + reste + " seconde(s).";

    timer = setInterval(tick, 1000);
}

function tick() {
    reste--;
    if (reste > 0) {
        document.getElementById("affichage").innerHTML =
            "Il reste " + reste + " seconde(s).";
    } else {
        document.getElementById("affichage").innerHTML = "Terminé !";
        clearInterval(timer);
        timer = null;
    }
}
