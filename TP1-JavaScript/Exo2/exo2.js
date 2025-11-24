
// étant donnée la moyenne 'm'
// retourne l'appréciation correspondante
// (une chaîne de caractères)
function appreciation( m ) {
    if(m<6)return "Très Faible";
    if(m<10)return "Faible";
    if(m<13)return "Moyen";
    if(m<16)return "Bien";
    if(m<19)return "Très Bien";
    return "Excellemnt";
}

// calcule la moyenne à partir des trois notes
// et affiche la mmoyenne et l'appréciation correspondante
function calculer() {
    let n1=parseFloat(document.querySelector('#note1').value);
    let n2=parseFloat(document.querySelector('#note2').value);
    let n3=parseFloat(document.querySelector('#note3').value);
    if(isNaN(n1)||isNaN(n2)||isNaN(n3)){
        alert("Veuillez saisir des nombres uniquement!");
        return;
    }
    if(n1<0||n1>20||n2<0||n2>20||n3<0||n3>20){
        alert("Veuillez saisir des notes entre 0 et 20!");
        return;
    }
    let moy=(n1+n2+n3)/3;
    document.querySelector("#moyenne").innerHTML=moy.toFixed(2);
    document.querySelector("#appreciation").innerHTML=appreciation(moy);
    document.querySelector("#resultat").style.visibility="";
}
