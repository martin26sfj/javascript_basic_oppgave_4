// Variabler for å lagre brukerens valg
let selectedArt = ""; // Lagrer valgt kunstform
let selectedTime = ""; // Lagrer valgt tidspunkt

// ================================
// STEG 1: VELG KUNSTFORM
// ================================

// Funksjon som kjøres når brukeren klikker på et kunst-kort
function selectArt(card) {
  // Henter alle kunst-kort på siden
  const allCards = document.querySelectorAll(".booking-card");

  // Løkke som fjerner "selected"-klassen fra alle kort
  allCards.forEach(function (c) {
    c.classList.remove("selected");
  });

  // Legger til "selected"-klassen på det klikkede kortet
  card.classList.add("selected");

  // Henter kunstform-verdien fra data-attributtet på kortet
  selectedArt = card.getAttribute("data-art");

  // Objekt som kobler kunstform-nøkler til lesbare navn
  const artNames = {
    mosaikk: "Mosaikksett (400 kr)",
    akvarell: "Akvarellsett (200 kr)",
    lerret: "Lerretssett (300 kr)",
  };

  // Viser tilbakemelding til brukeren om hva som er valgt
  document.getElementById("artFeedback").textContent =
    "Valgt: " + artNames[selectedArt];

  // Oppdaterer oppsummeringsboksen med valgt kunstform
  document.getElementById("summaryArt").textContent = artNames[selectedArt];
}

// ================================
// STEG 2: VELG TIDSPUNKT
// ================================

// Funksjon som kjøres når brukeren klikker på et tidspunkt
function selectTime(button) {
  // Henter alle tidspunkt-knapper på siden
  const allSlots = document.querySelectorAll(".time-slot");

  // Løkke som fjerner "selected"-klassen fra alle tidspunkt-knapper
  allSlots.forEach(function (slot) {
    slot.classList.remove("selected");
  });

  // Legger til "selected"-klassen på den klikkede knappen
  button.classList.add("selected");

  // Lagrer det valgte tidspunktet fra knappens tekst
  selectedTime = button.textContent;

  // Viser tilbakemelding til brukeren om valgt tidspunkt
  document.getElementById("timeFeedback").textContent =
    "Valgt tidspunkt: " + selectedTime;

  // Oppdaterer oppsummeringsboksen med valgt tidspunkt
  document.getElementById("summaryTime").textContent = selectedTime;
}

// ================================
// OPPDATER DATO I OPPSUMMERING
// ================================

// Funksjon som kjøres når brukeren velger en dato
function updateTimeSlots() {
  // Henter dato-inputfeltet og dets verdi
  const dateInput = document.getElementById("bookingDate");
  const selectedDate = dateInput.value;

  // Formaterer datoen fra YYYY-MM-DD til DD.MM.YYYY
  if (selectedDate) {
    const parts = selectedDate.split("-");
    const formatted = parts[2] + "." + parts[1] + "." + parts[0];

    // Oppdaterer oppsummeringsboksen med formatert dato
    document.getElementById("summaryDate").textContent = formatted;
  }
}

// ================================
// OPPDATER ANTALL DELTAKERE
// ================================

// Henter input-feltet for antall deltakere
const guestInput = document.getElementById("guestCount");

// Lytter etter endringer i antall-feltet
guestInput.addEventListener("input", function () {
  const count = guestInput.value;

  // Betingelse: oppdaterer oppsummering hvis et tall er skrevet inn
  if (count) {
    document.getElementById("summaryGuests").textContent = count + " personer";
  } else {
    // Viser tankestrek hvis feltet er tomt
    document.getElementById("summaryGuests").textContent = "—";
  }
});

// ================================
// STEG 3: BEKREFT BOOKING
// ================================

// Funksjon som kjøres når brukeren klikker "Bekreft booking"
function confirmBooking() {
  // Henter verdiene fra dato- og gjestefeltet
  const date = document.getElementById("bookingDate").value;
  const guests = document.getElementById("guestCount").value;

  // Validering: sjekker at alle felt er fylt ut før bekreftelse

  // Betingelse: sjekker om kunstform er valgt
  if (!selectedArt) {
    alert("Vennligst velg en kunstform.");
    return;
  }

  // Betingelse: sjekker om dato er valgt
  if (!date) {
    alert("Vennligst velg en dato.");
    return;
  }

  // Betingelse: sjekker om tidspunkt er valgt
  if (!selectedTime) {
    alert("Vennligst velg et tidspunkt.");
    return;
  }

  // Betingelse: sjekker om antall deltakere er oppgitt
  if (!guests || guests < 1) {
    alert("Vennligst oppgi antall deltakere.");
    return;
  }

  // Viser bekreftelsesbeskjeden ved å endre display fra none til block
  const confirmMessage = document.getElementById("confirmMessage");
  confirmMessage.style.display = "block";

  // Scroller siden ned til bekreftelsesbeskjeden
  confirmMessage.scrollIntoView({ behavior: "smooth" });
}
