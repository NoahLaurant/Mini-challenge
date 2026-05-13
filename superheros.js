let nom = ["Tortue","Python","Licorne"]
let adjectif = ["Incroyable","Mystérieux","Rapide"]
 
// Creer fonction qui genere aleatoirement un nom et un adjectif
 
function piocheAleatoirement(tableau){
 
let nombreChoisi = Math.floor(Math.random()*tableau.length)
 
//il transforme en une reponse
 
let reponseTransf = tableau[nombreChoisi]
 
return reponseTransf
}
 
 
let nomsuperhero = `${piocheAleatoirement(nom)}+" "+${piocheAleatoirement(adjectif)}`
 
 
// Afficher le resultat dans une div quand on clic qur un bouton
 
/**
 * role : Afficher le resultat dans la div
 * param : un truc a afficher
 * retour : rien car elle affiche
 */
 
function AfficherDansDiv(trucAafficher){
 
 document.querySelector("div").innerHTML = trucAafficher
 
}
 
 
 
let boutonChoisir = document.querySelector("#btnChoisir")
 
boutonChoisir.addEventListener("click",function(){AfficherDansDiv(`${piocheAleatoirement(nom)} ${piocheAleatoirement(adjectif)}`)})