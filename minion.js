
let vocMinion = [" banana "," bello "," papaguena "];


//recupere le texte taper par l'utilisateur
function tapeUnTexte(texte) {
    let texteTape = prompt(`Ecrit un texte`);
    return texteTape
}

let texteAmodifier = tapeUnTexte(`Ecrit un texte`)

//recuperer un mot aleatoiremnet das le tableau vocMinion
function piocheVocMinionAleatoirement(tableau){
   let nbrChoisie= Math.floor(Math.random()*3);
//il transforme le nombre une reponse
let reponseTransf= tableau[nbrChoisie];

return reponseTransf;
}

let motminion = piocheVocMinionAleatoirement(vocMinion)

function afficheReponse(trucAafficher){
    document.querySelector("p").innerHTML = trucAafficher
}

//Injecter a la place des espace

texteAmodifier.replaceAll(" ",motminion)


//fonction scenario minion
function scenarioMinion(tableau) {
    let texteAmodifier = tapeUnTexte(`Ecrit un texte`)
    let motminion = piocheVocMinionAleatoirement(vocMinion)
    //remplacer des espace par des mot
    let phareFinal = texteAmodifier.replaceAll(" ",motminion)
    afficheReponse(phareFinal)
}


scenarioMinion(vocMinion)