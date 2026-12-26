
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

/* =================================
   SECTION MON STAGE
================================= */

.section-stage {
    position: relative;
    padding: 100px 8%;
    overflow: hidden;
    text-align: center;
    background:
        radial-gradient(circle at top, #f8efff, transparent 55%),
        linear-gradient(135deg, #eee1fa, #faf5ff, #e5d5f4);
    color: #49315f;
}

.section-stage h2 {
    font-size: 2.6rem;
    color: #68458b;
    margin-bottom: 25px;
    text-shadow: 0 2px 8px #ffffff;
}

.stage-decoration,
.stage-decoration-bas {
    color: #c49a50;
    font-size: 2rem;
    letter-spacing: 12px;
    margin: 15px 0 30px;
}

.stage-introduction {
    max-width: 750px;
    margin: 0 auto 45px;
    line-height: 1.8;
    font-size: 1.08rem;
}

.stage-carte {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    max-width: 1050px;
    margin: auto;
    background: linear-gradient(145deg, #ffffff, #f1e5fa);
    border: 2px solid #d5b66e;
    border-radius: 24px;
    overflow: hidden;
    box-shadow:
        0 12px 35px #76559435,
        inset 0 0 20px #ffffff;
    text-align: left;
}

.stage-image {
    min-height: 430px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    background:
        radial-gradient(circle, #c8a9e3, #765594 75%);
    color: white;
    padding: 30px;
    text-align: center;
}

.stage-icone {
    font-size: 6rem;
    filter: drop-shadow(0 5px 10px #38204e);
}

.stage-image span {
    font-size: 1.1rem;
    letter-spacing: 1px;
}

.stage-informations {
    padding: 40px;
}

.stage-informations h3 {
    color: #765294;
    font-size: 2rem;
    margin-bottom: 12px;
}

.stage-lieu {
    color: #a17b39;
    font-weight: bold;
}

.stage-separateur {
    height: 2px;
    background: linear-gradient(90deg, #c49a50, transparent);
    margin: 25px 0;
}

.stage-informations h4 {
    color: #765294;
    margin: 22px 0 10px;
}

.stage-informations p,
.stage-informations li {
    line-height: 1.8;
}

.stage-informations ul {
    padding-left: 22px;
}

.stage-informations li::marker {
    color: #c49a50;
}

.stage-statut {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: 25px;
    padding: 10px 18px;
    border: 1px solid #d5b66e;
    border-radius: 30px;
    color: #765294;
    font-weight: bold;
    background: #fffaf0;
}

.statut-point {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #c49a50;
    box-shadow: 0 0 8px #c49a50;
}

.stage-decoration-bas {
    margin-top: 45px;
}

/* Adaptation téléphone */
@media (max-width: 750px) {
    .section-stage {
        padding: 65px 5%;
    }

    .stage-carte {
        grid-template-columns: 1fr;
    }

    .stage-image {
        min-height: 220px;
    }

    .stage-icone {
        font-size: 4rem;
    }

    .stage-informations {
        padding: 25px;
    }

    .section-stage h2 {
        font-size: 2rem;
    }
}
