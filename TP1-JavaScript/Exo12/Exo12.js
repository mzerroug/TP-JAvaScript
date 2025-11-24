let nbClics = 0;

function incrementer() {
    nbClics++;
    let sp = document.getElementById("compteur");
    sp.innerHTML = nbClics;

    if (nbClics >= 10) {
        sp.style.color = "red";
        sp.style.fontWeight = "bold";
    }
}
