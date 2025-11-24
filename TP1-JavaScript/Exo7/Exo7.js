function calculer() {
    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);
    let op = document.getElementById("op").value;

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("resultat").innerHTML =
            "Veuillez saisir deux nombres corrects.";
        return;
    }

    let res;

    if (op === "+") {
        res = a + b;
    } else if (op === "-") {
        res = a - b;
    } else if (op === "*") {
        res = a * b;
    } else if (op === "/") {
        if (b === 0) {
            document.getElementById("resultat").innerHTML =
                "Division par zéro impossible !";
            return;
        }
        res = a / b;
    }

    document.getElementById("resultat").innerHTML =
        "Résultat : " + res;
}
