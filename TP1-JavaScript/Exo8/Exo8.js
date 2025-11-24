function plusGrand() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let c = Number(document.getElementById("c").value);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        document.getElementById("resultat").innerHTML =
            "Veuillez saisir trois nombres corrects.";
        return;
    }

    let max = a;

    if (b > max) max = b;
    if (c > max) max = c;

    document.getElementById("resultat").innerHTML =
        "Le plus grand nombre est : " + max;
}
