function verifierMotDePasse() {
    let pwd = document.getElementById("pwd").value;
    let msg;

    if (pwd.length < 4) {
        msg = "Très faible";
    } else if (pwd.length <= 6) {
        msg = "Moyen";
    } else {
        // test présence d’au moins un chiffre
        if (pwd.match(/[0-9]/)) {
            msg = "Fort";
        } else {
            msg = "Assez long mais sans chiffre (plutôt moyen).";
        }
    }

    document.getElementById("resultat").innerHTML =
        "Force du mot de passe : " + msg;
}
