function verifierAge() {
    let a = Number(document.getElementById("age").value);

    if (isNaN(a) || a < 0) {
        document.getElementById("resultat").innerHTML =
            "Veuillez saisir un âge positif.";
        return;
    }

    let msg;
    if (a < 18) {
        msg = "Mineur";
    } else if (a <= 60) {
        msg = "Adulte";
    } else {
        msg = "Senior";
    }

    document.getElementById("resultat").innerHTML = msg;
}
