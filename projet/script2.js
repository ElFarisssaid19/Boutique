//kan3ayto Ela ga3 les produits
const cards = document.querySelectorAll(".card");

// declaration de total du panier
const totalBox = document.querySelector(".total");

// prix du produit 
const PRIX = 35;
let total = 0;

cards.forEach(function(card){

    const btnPlus = card.querySelector(".btn1");
    const btnMinus = card.querySelector(".btn2");
    const afficher = card.querySelector(".afficher");

    let qte = 0;

    // hada bouton (+)
    btnPlus.addEventListener("click", function(){
        qte++;
        afficher.textContent = qte;

        total += PRIX;
        totalBox.textContent = "Total du panier : " + total + " $";
    });

    // o hada bouton (-)
    btnMinus.addEventListener("click", function(){
        if(qte > 0){
            qte--;
            afficher.textContent = qte;

            total -= PRIX;
            totalBox.textContent = "Total du panier : " + total + " $";
        }
    });

});
