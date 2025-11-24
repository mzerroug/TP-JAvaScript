let secret = Math.floor(Math.random() * 100) + 1;
let essaisRestants = 10;

function verifier() {
    let p = Number(document.getElementById("prop").value);

    if (isNaN(p)) {
        document.getElementById("message").innerHTML =
            "Veuillez saisir un nombre.";
        return;
    }

    if (essaisRestants <= 0) {
        document.getElementById("message").innerHTML =
            "Plus d'essais. Le nombre était : " + secret;
        return;
    }

    essaisRestants--;

    if (p < secret) {
        document.getElementById("message").innerHTML =
            "Trop petit. Il vous reste " + essaisRestants + " essais.";
    } else if (p > secret) {
        document.getElementById("message").innerHTML =
            "Trop grand. Il vous reste " + essaisRestants + " essais.";
    } else {
        document.getElementById("message").innerHTML =
            "Bravo ! Vous avez trouvé en " + (10 - essaisRestants) + " essais.";
    }

    if (essaisRestants === 0 && p !== secret) {
        document.getElementById("message").innerHTML +=
            "<br>Partie terminée, le nombre était : " + secret;
    }
}
