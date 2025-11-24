function lireValeur() {
    let v = Number(document.getElementById("valeur").value);
    if (isNaN(v)) {
        document.getElementById("resultat").innerHTML =
            "Veuillez saisir un nombre correct.";
        return null;
    }
    return v;
}

function versF() {
    let c = lireValeur();
    if (c === null) return;
    let f = c * 9 / 5 + 32;
    document.getElementById("resultat").innerHTML =
        c + " °C = " + f.toFixed(2) + " °F";
}

function versC() {
    let f = lireValeur();
    if (f === null) return;
    let c = (f - 32) * 5 / 9;
    document.getElementById("resultat").innerHTML =
        f + " °F = " + c.toFixed(2) + " °C";
}
