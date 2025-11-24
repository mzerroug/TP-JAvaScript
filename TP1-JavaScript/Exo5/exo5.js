
// le nombre d'essais dans la partie courante
let  essais = 0;
// le nombre total d'essais de toutes les parties
let  nbEssais = 0;
// le nombre de paties jouées et terminées
let  nbParties = 0;
// indique si on est en train de jouer une partie
let  partieEnCours = true;
// le nombre à deviner
let  secret = generer();
// le nombre d'essais du meilleur jeu
// Number.MAX_SAFE_INTEGER est la plus grande valeur
// entière possible
let  meilleurJeu = Number.MAX_SAFE_INTEGER;

// vérifie la proposition de l'utilisateur et :
// - si la proposition est incorrecte, affiche la bonne
//   indication (trop petit ou trop grand)
// - sinon affiche le nombre d'essais qui ont été nécessaires
//   et mets à jour les statistiques
function verifier() {
    essais++;
    nbEssais++;
	let v=document.getElementById("proposition").value;
    if(v==secret){
        afficher("Fin de partie: "+essais+" tentatives","green");
        nbParties++;
        if(essais<meilleurJeu) meilleurJeu=essais;
        afficherStat();
        document.getElementById("question").style.visibility='visible';
    }else if(v>secret){
        afficher("Donnez plus petit","red");
    }else if(v<secret){
        afficher("Donnez plus grand","red");
    } 
}

// si 'encore' est vrai, démarre une nouvelle partie
// sinon termine le jeu en affichant le message adéquat
function jouerEncore( encore ) {
	if(encore==true){
        secret=generer();
        essais=0;
        afficher("C'est parti...","blue");
        document.getElementById("proposition").value="";
        document.getElementById("proposition").focus();
    }else{
        //document.querySelector("div#jeu p").style.visibility="hidden";
        document.getElementById("proposition").parentNode.style.visibility="hidden";
    }
    document.getElementById("question").style.visibility='hidden';
}

// affiche un message dans une couleur donnée
// dans l'élément prévu à cet effet
function afficher( message, couleur ) {
    document.getElementById("message").innerHTML=message;
    document.getElementById("message").style.color=couleur;
}

// met à jour les statistiques
function afficherStat() {
    document.getElementById("nbParties").innerHTML=nbParties;
    document.getElementById("nbMoyenEssais").innerHTML=(nbEssais/nbParties).toFixed(2);
    document.getElementById("meilleurJeu").innerHTML=meilleurJeu;
}

// retourne un nombre aléatoire dans l'intervalle [0, 100]
function generer() {
	let r= Math.round(Math.random()*100);
    console.log(r);
    return r;
}
