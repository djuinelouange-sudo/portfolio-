alert("Bienvenue sur le portfolio de MOUAFO LOUANGE 🌸");

/* =====================
   TITRE ANIME
===================== */

const titre = document.getElementById("titre");

if(titre){

    const texte = "🌸 MOUAFO LOUANGE 🌸";

    let i = 0;

    titre.innerHTML = "";

    function ecrire(){

        if(i < texte.length){

            titre.innerHTML += texte.charAt(i);

            i++;

            setTimeout(ecrire,100);
        }

    }

    ecrire();

    titre.addEventListener("click", function(){

        titre.style.color = "#CDB4DB";

    });

}

/* =====================
   PROJETS
===================== */

const projets = document.querySelectorAll("details");

projets.forEach(function(projet){

    projet.addEventListener("toggle", function(){

        if(projet.open){

            console.log("Projet consulté");

        }

    });

});

/* =====================
   BOUTON CONTACT
===================== */

const bouton = document.getElementById("contactBtn");

if(bouton){

    bouton.addEventListener("click", function(){

        alert("Merci pour votre visite 🌸");

    });

}

/* =====================
   MODE SOMBRE
===================== */

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

    });

}

/* =====================
   PLUIE DE FLEURS
===================== */

document.addEventListener("click", function(e){

    const fleur = document.createElement("div");

    fleur.innerHTML = "🌸";

    fleur.style.position = "absolute";
    fleur.style.left = e.pageX + "px";
    fleur.style.top = e.pageY + "px";
    fleur.style.fontSize = "30px";

    document.body.appendChild(fleur);

    setTimeout(() => {

        fleur.remove();

    },2000);

});