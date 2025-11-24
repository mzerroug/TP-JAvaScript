
// teste si les champs du formulaire sont corrects et :
// - si ils le sont, retourne 'true'
// - sinon, affiche le message d'erreur adéquat dans
//   l'emplacement prévu à cet effet, et retourne 'false'
function checkform() {
   let log=document.getElementById("log").value;
   let pass1=document.getElementById("pass1").value;
   let pass2=document.getElementById("pass2").value;
   if(log.length<3){
       errormsg("Veuillez saisir un loging correct!");
       document.getElementById("log").focus();
       return false;
   }
   if(pass1.length<4 || pass1!=pass2){
       errormsg("Veuillez saisir un MdP correct!");
       document.getElementById("pass1").focus();
       return false;
   }
   return true;
}

// efface le contenu de l'élément où on affiche
// les messages d'erreur et cache cet élément
function resetform() {
    document.getElementById("erreur").style.visibility='hidden';
}

// écrit 'msg' dans l'élément où on affiche
// les messages d'erreur et montre cet élément
function errormsg(msg) {
    document.getElementById("erreur").innerHTML=msg;
    document.getElementById("erreur").style.visibility='visible';
}