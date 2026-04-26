// Variabel for å lagre valgt stjernevurdering (0 = ingen valgt)
let selectedRating = 0;

// ================================
// STJERNEVURDERING
// ================================

// Funksjon som kjøres når brukeren klikker på en stjerne
function selectStar(value) {
  // Lagrer den valgte vurderingen
  selectedRating = value;

  // Henter alle stjerne-elementer på siden
  const stars = document.querySelectorAll(".star");

  // Løkke som oppdaterer fargen på alle stjerner
  stars.forEach(function (star) {
    // Henter stjerneverdien fra data-attributtet
    const starValue = parseInt(star.getAttribute("data-value"));

    // Betingelse: fyller stjerner opp til og med den valgte
    if (starValue <= value) {
      star.classList.add("active"); // Gjør stjernen oransje
    } else {
      star.classList.remove("active"); // Gjør stjernen grå
    }
  });
}

// ================================
// HOVER-EFFEKT PÅ STJERNER
// ================================

// Henter alle stjerne-elementer
const stars = document.querySelectorAll(".star");

// Løkke som legger til hover-lyttere på hver stjerne
stars.forEach(function (star) {
  // Lytter etter musepeker over en stjerne
  star.addEventListener("mouseover", function () {
    // Henter verdien til den hovrede stjernen
    const hoverValue = parseInt(star.getAttribute("data-value"));

    // Løkke som oppdaterer fargen på alle stjerner under hover
    stars.forEach(function (s) {
      const sValue = parseInt(s.getAttribute("data-value"));

      // Betingelse: fyller stjerner opp til den hovrede
      if (sValue <= hoverValue) {
        s.style.color = "#d4856a"; // Oransje
      } else {
        s.style.color = "#d3c8be"; // Grå
      }
    });
  });

  // Lytter etter at musepekeren forlater stjerneområdet
  star.addEventListener("mouseleave", function () {
    // Tilbakestiller stjernene til den lagrede vurderingen
    stars.forEach(function (s) {
      const sValue = parseInt(s.getAttribute("data-value"));

      // Betingelse: beholder oransje farge for valgte stjerner
      if (sValue <= selectedRating) {
        s.style.color = "#d4856a"; // Oransje
      } else {
        s.style.color = "#d3c8be"; // Grå
      }
    });
  });
});

// ================================
// SEND INN TILBAKEMELDING
// ================================

// Funksjon som kjøres når brukeren klikker "Send tilbakemelding"
function submitReview() {
  // Henter verdiene fra alle skjemafelt
  const name = document.getElementById("reviewName").value.trim();
  const art = document.getElementById("reviewArt").value;
  const group = document.getElementById("reviewGroup").value;
  const text = document.getElementById("reviewText").value.trim();

  // Validering: sjekker at alle felt er fylt ut

  // Betingelse: sjekker om navn er skrevet inn
  if (!name) {
    alert("Vennligst skriv inn navnet ditt.");
    return;
  }

  // Betingelse: sjekker om kunstform er valgt
  if (!art) {
    alert("Vennligst velg en kunstform.");
    return;
  }

  // Betingelse: sjekker om gruppe er valgt
  if (!group) {
    alert("Vennligst velg hvem du kom med.");
    return;
  }

  // Betingelse: sjekker om stjernevurdering er gitt
  if (selectedRating === 0) {
    alert("Vennligst gi en vurdering.");
    return;
  }

  // Betingelse: sjekker om tilbakemeldingstekst er skrevet inn
  if (!text) {
    alert("Vennligst skriv en tilbakemelding.");
    return;
  }

  // --------------------------------
  // Bygger stjernestrengen basert på vurderingen
  // --------------------------------
  let starsHTML = "";

  // Løkke som bygger opp en streng med fylte og tomme stjerner
  for (let i = 1; i <= 5; i++) {
    if (i <= selectedRating) {
      starsHTML += "★"; // Fylt stjerne
    } else {
      starsHTML += "☆"; // Tom stjerne
    }
  }

  // Henter første bokstav i navnet for avatar-sirkelen
  const avatarLetter = name.charAt(0).toUpperCase();

  // Oppretter et nytt div-element for anmeldelseskortet
  const newReview = document.createElement("div");
  newReview.classList.add("review-card");

  // Bygger HTML-innholdet for det nye anmeldelseskortet
  newReview.innerHTML =
    '<div class="review-header">' +
    '<div class="review-avatar">' +
    avatarLetter +
    "</div>" +
    "<div>" +
    '<p class="review-name">' +
    name +
    "</p>" +
    '<p class="review-meta">' +
    art +
    " · Kom med " +
    group.toLowerCase() +
    "</p>" +
    "</div>" +
    "</div>" +
    '<div class="review-stars">' +
    starsHTML +
    "</div>" +
    '<p class="review-text">"' +
    text +
    '"</p>';

  // Henter anmeldelsesnettet og setter inn det nye kortet øverst
  const reviewsGrid = document.getElementById("reviewsGrid");
  reviewsGrid.insertBefore(newReview, reviewsGrid.firstChild);

  // Tømmer alle skjemafelt etter innsending
  document.getElementById("reviewName").value = "";
  document.getElementById("reviewArt").value = "";
  document.getElementById("reviewGroup").value = "";
  document.getElementById("reviewText").value = "";
  selectedRating = 0;

  // Tilbakestiller alle stjerner til grå
  stars.forEach(function (s) {
    s.classList.remove("active");
    s.style.color = "#d3c8be";
  });

  // Scroller siden opp til den nye anmeldelsen
  newReview.scrollIntoView({ behavior: "smooth" });
}
