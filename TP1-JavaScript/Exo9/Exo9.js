let citations = [
    "Le savoir est une arme.",
    "Petit à petit, l’oiseau fait son nid.",
    "Apprendre, c’est progresser.",
    "La persévérance est la clé de la réussite.",
    "On ne perd jamais : soit on gagne, soit on apprend."
];

function nouvelleCitation() {
    let i = Math.floor(Math.random() * citations.length);
    document.getElementById("citation").innerHTML = citations[i];
}
