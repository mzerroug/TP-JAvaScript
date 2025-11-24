
// calcule le prix TTC à partir du prix hors-taxe
// et de la TVA
// affiche une alerte avec un message d'erreur si les
// valeurs fournies ne sont pas des nombres
function prixTTC() {
    
    let pht=Number(document.querySelector("#pht").value);
    let tva=Number(document.querySelector("#tva").value);

    let ttc=pht+(pht*tva/100);
    if(isNaN(ttc)){
        alert("veuillez saisir des nombres valides!");
        document.querySelector("#resultat").style.visibility='hidden';
    }else{
        document.querySelector("#pttc").innerHTML=ttc;
        document.querySelector("#resultat").style.visibility='visible';
    }
    console.log(ttc);
}

function effacer(){
    document.querySelector("#pht").value="";
    document.querySelector("#tva").value="";
    document.querySelector("#resultat").style.visibility='hidden';
}