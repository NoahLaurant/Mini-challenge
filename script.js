//chat JSP

let tabReponse = ["","","","","",""];

//role : 
//parametre :
//return :




//poser une question

//role : poser une question
//parametre : la question
//return : la reponse qui est une question

function poserQuestion(questionBase) {
    let question = prompt(`pose moi une qustion`);
    return question
}





//l'ordinateur va nous repondre une reponse aléatoire
//il pioche un nombre aleatoire


//role : pioche une reponse aleatoirement dans le tableau
//parametre : le tableau
//return : le nombre choisi


function piocheReponseAleatoire(tableau){
   let nbrChoisie= Math.floor(Math.random()*tableau.length);
//il transforme une reponse
let reponseTransf= tableau[nbrChoisie];

return reponseTransf;
}

//il affiche la reponse dans le body

//role : afficher quelque chose la reponse dans le body
//parametre : truc a afficher
//return : rien

function afficheReponse(trucAafficher){
    document.querySelector(".reponse").innerHTML = trucAafficher
}

function afficheQuestion(trucAafficher){
    document.querySelector(".question").innerHTML = trucAafficher
}


//role :faire un scenario
//parametre : tableau
//return : rien
function scenarioChatJSP(tableau) {
    let reponse = poserQuestion();
    let reponseChoisi = piocheReponseAleatoire(tableau);
    afficheQuestion(reponse);
    afficheReponse(reponseChoisi);
}
