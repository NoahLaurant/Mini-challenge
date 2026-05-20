 
 let cases = document.querySelectorAll(".casepixel")

    //je parcours mon tableau de div
    cases.forEach(casep => {
        casep.addEventListener("click",function(){

        
            //j'ai la boite sur laquelle j'ai cliqué
            console.log(casep)
            casep.classList.toggle("remplir")
        })
    });
    
    function effacer(){
    let boites = document.querySelectorAll("button")
    boites.forEach(boite=>{
        boite.classList.toggle("bouton:hover")
    })
}
    let boutonChoisir = document.querySelector("#btnEffacer")
 
boutonChoisir.addEventListener("click",function(){effacer()})








    
    //role : reset(enleve la class border a toutes les div qui ont la classe boite)
    //parametre : non
    //return : non


    /*
    function reset() {
       let boites =  document.querySelectorAll(".border")
       boites.forEach(boite => {
        carre.classList.remove("remplir")
       })
    }
    */