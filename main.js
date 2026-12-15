
/* ==================================================
   PHOTOLAB GUADELOUPE
   JAVASCRIPT PRINCIPAL
================================================== */


/* ==================================================
   1. BOUTONS EN SAVOIR PLUS
================================================== */

document.querySelectorAll(".etape__btn").forEach((bouton) => {

  bouton.addEventListener("click", () => {

    const id = bouton.getAttribute("aria-controls");
    const panneau = document.getElementById(id);

    if (!panneau) return;

    const ouvert = bouton.getAttribute("aria-expanded") === "true";

    bouton.setAttribute("aria-expanded", String(!ouvert));

    panneau.classList.toggle("est-ouvert", !ouvert);
    panneau.setAttribute("aria-hidden", String(ouvert));

    bouton.textContent = ouvert
      ? "En savoir plus"
      : "Voir moins";

  });

});


/* ==================================================
   2. CARROUSEL DE LA PAGE D'ACCUEIL
================================================== */

const slides = [
  "images/promotion-cadre-photo.jpg",
  "images/promotion-tirage-photo.jpg",
  "images/promotion-objets-personnalises.jpg"
];

let index = 0;

const image = document.getElementById("heroImage");

function afficherSlide(n) {

  if (!image) return;

  index = (n + slides.length) % slides.length;

  image.src = slides[index];

}

document.querySelector(".slide-control.prev")?.addEventListener("click", () => {
  afficherSlide(index - 1);
});

document.querySelector(".slide-control.next")?.addEventListener("click", () => {
  afficherSlide(index + 1);
});

afficherSlide(0);


/* ==================================================
   3. PANNEAU ACCESSIBILITÉ
================================================== */

const accessBtn = document.getElementById("accessBtn");
const accessPanel = document.getElementById("accessPanel");
const closeAccess = document.getElementById("closeAccess");


function ouvrirAccessibilite() {

  if (!accessPanel || !accessBtn) return;

  accessPanel.hidden = false;
  accessBtn.setAttribute("aria-expanded", "true");

  closeAccess?.focus();

}


function fermerAccessibilite() {

  if (!accessPanel || !accessBtn) return;

  accessPanel.hidden = true;
  accessBtn.setAttribute("aria-expanded", "false");

  accessBtn.focus();

}


if (accessBtn && accessPanel) {

  accessBtn.addEventListener("click", () => {

    if (accessPanel.hidden) {
      ouvrirAccessibilite();
    } else {
      fermerAccessibilite();
    }

  });

}


closeAccess?.addEventListener("click", fermerAccessibilite);


/* Fermeture avec la touche Échap */

document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    accessPanel &&
    !accessPanel.hidden
  ) {
    fermerAccessibilite();
  }

});


/* ==================================================
   4. RÉGLAGES ACCESSIBILITÉ
================================================== */

function applyAccessibility() {

  const contrast = document.querySelector(
    'input[name="contrast"]:checked'
  )?.value || "default";

  const font = document.querySelector(
    'input[name="font"]:checked'
  )?.value || "default";

  const spacing = document.querySelector(
    'input[name="spacing"]:checked'
  )?.value || "default";

  const justify = document.querySelector(
    'input[name="justify"]:checked'
  )?.value || "default";

  const images = document.querySelector(
    'input[name="images"]:checked'
  )?.value || "default";


  /* CONTRASTES */

  document.body.classList.remove(
    "access-contrast-strong",
    "access-contrast-inverse"
  );

  if (contrast === "strong") {
    document.body.classList.add("access-contrast-strong");
  }

  if (contrast === "inverse") {
    document.body.classList.add("access-contrast-inverse");
  }


  /* POLICE ADAPTÉE */

  document.body.classList.toggle(
    "access-font-adapted",
    font === "adapted"
  );


  /* INTERLIGNAGE */

  document.body.classList.toggle(
    "access-spacing-increased",
    spacing === "increased"
  );


  /* JUSTIFICATION */

  document.body.classList.toggle(
    "access-justify-removed",
    justify === "removed"
  );


  /* IMAGES */

  document.body.classList.toggle(
    "access-images-text",
    images === "text"
  );

}


/* Activation des réglages */

document.querySelectorAll(
  '#accessPanel input[type="radio"]'
).forEach((radio) => {

  radio.addEventListener("change", applyAccessibility);

});


/* ==================================================
   5. REMPLACEMENT DES IMAGES PAR LEUR DESCRIPTION
================================================== */

document.querySelectorAll("main img").forEach((img) => {

  // Évite de créer plusieurs descriptions pour une même image

  if (
    img.nextElementSibling &&
    img.nextElementSibling.classList.contains("image-alt-text")
  ) {
    return;
  }

  const description = document.createElement("span");

  description.className = "image-alt-text";

  description.textContent =
    img.alt || "Image sans description disponible";

  img.insertAdjacentElement("afterend", description);

});


/* ==================================================
   6. TRADUCTION FRANÇAIS / ANGLAIS
================================================== */

const languageSelect = document.getElementById("languageSelect");


function translatePage(language) {

  if (language !== "fr" && language !== "en") {
    language = "fr";
  }


  /* TRADUCTION DES TEXTES */

  document.querySelectorAll("[data-fr][data-en]").forEach((element) => {

    element.textContent = element.getAttribute("data-" + language);

  });


  /* TRADUCTION DES ATTRIBUTS ARIA */

  document.querySelectorAll(
    "[data-fr-aria-label][data-en-aria-label]"
  ).forEach((element) => {

    element.setAttribute(
      "aria-label",
      element.getAttribute("data-" + language + "-aria-label")
    );

  });


  /* TRADUCTION DES IMAGES */

  document.querySelectorAll("img[data-fr-alt][data-en-alt]").forEach((img) => {

    img.alt = img.getAttribute("data-" + language + "-alt");

    const description = img.nextElementSibling;

    if (
      description &&
      description.classList.contains("image-alt-text")
    ) {
      description.textContent = img.alt;
    }

  });


  /* LANGUE DU DOCUMENT */

  document.documentElement.lang = language;


  /* TITRE DE LA PAGE */

  document.title = language === "en"
    ? "Photolab Guadeloupe – Home"
    : "Photolab Guadeloupe – Accueil";

}


/* Activation de la traduction */

if (languageSelect) {

  languageSelect.addEventListener("change", () => {

    translatePage(languageSelect.value);

  });

}


/* ==================================================
   7. INITIALISATION
================================================== */

// Applique la langue sélectionnée au chargement

if (languageSelect) {
  translatePage(languageSelect.value || "fr");
}

// Applique les réglages d'accessibilité initiaux

applyAccessibility();
