
// PORTFOLIO BTS SIO SISR

// ANIMATION DES SECTIONS

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});

console.log("Bienvenue sur mon portfolio BTS SIO SISR !");


// ANNÉE AUTOMATIQUE

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `Portfolio BTS SIO SISR - ${new Date().getFullYear()}`;
}


// PAILLETTES BLANCHES - ACCUEIL

const accueil = document.querySelector("#accueil");

function createSparkle() {
    if (!accueil) return;

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");

    const size = Math.random() * 3 + 2;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.backgroundColor = "#FFFFFF";
    sparkle.style.color = "#FFFFFF";

    accueil.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

if (accueil) {
    setInterval(() => {
        for (let i = 0; i < 5; i++) {
            createSparkle();
        }
    }, 200);
}


// FLOCONS BLEU GLACIER - À PROPOS

const apropos = document.querySelector("#apropos");

function createSnowflake() {
    if (!apropos) return;

    const snowflake = document.createElement("span");

    const formes = ["❄", "❅", "❆"];

    snowflake.classList.add("snowflake");

    snowflake.textContent =
        formes[Math.floor(Math.random() * formes.length)];

    snowflake.style.left = Math.random() * 100 + "%";

    snowflake.style.fontSize =
        (Math.random() * 25 + 25) + "px";

    snowflake.style.animationDuration =
        (Math.random() * 6 + 6) + "s";

    apropos.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 13000);
}

if (apropos) {
    setInterval(createSnowflake, 250);
}


// GOUTTES DE GLACE - COMPÉTENCES

const zoneCompetences = document.querySelector("#competences");

const calqueGouttes = document.querySelector(".calque-gouttes");

if (zoneCompetences && calqueGouttes) {

    function creerGoutteGlace() {

        const goutte = document.createElement("span");

        goutte.classList.add("goutte-glace");

        goutte.style.left = Math.random() * 98 + "%";

        const duree = Math.random() * 3 + 3;

        goutte.style.animationDuration = duree + "s";

        const taille = Math.random() * 8 + 14;

        goutte.style.width = taille + "px";
        goutte.style.height = taille * 2.2 + "px";

        calqueGouttes.appendChild(goutte);

        setTimeout(() => {
            goutte.remove();
        }, duree * 1000);
    }

    setInterval(creerGoutteGlace, 300);
}
// Création des paillettes magiques dans la section contact
const contact = document.querySelector("#contact");

if (contact) {
    const calquePaillettes = document.createElement("div");
    calquePaillettes.classList.add("paillettes-magiques");
    contact.prepend(calquePaillettes);

    function creerPaillette() {
        const paillette = document.createElement("span");
        paillette.classList.add("paillette");

        const hauteur = contact.offsetHeight;
        const position = Math.random();

        // Les paillettes apparaissent davantage vers le bas
        const zone = position * position;

        paillette.style.left = Math.random() * 100 + "%";
        paillette.style.top = zone * hauteur + "px";

        const taille = Math.random() * 3 + 2;
        paillette.style.width = taille + "px";
        paillette.style.height = taille + "px";

        paillette.style.animationDuration =
            Math.random() * 4 + 5 + "s";

        calquePaillettes.appendChild(paillette);

        setTimeout(() => {
            paillette.remove();
        }, 9000);
    }

    setInterval(creerPaillette, 100);
}

/* OUVERTURE DU GRAND PORTAIL */

(() => {
    const bouton = document.getElementById("ouvrirPorte");
    const intro = document.getElementById("porte-intro");

    if (!bouton || !intro) return;

    bouton.addEventListener("click", () => {
        if (intro.classList.contains("ouverte")) return;

        intro.classList.add("ouverte");
        bouton.disabled = true;

        setTimeout(() => {
            intro.classList.add("fermeture");
        }, 1900);

        setTimeout(() => {
            intro.remove();
        }, 3400);
    });
})();

