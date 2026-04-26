// ================================
// FILTRER GALLERI
// ================================

// Funksjon som kjøres når brukeren klikker på en filterpille
function filterGallery(category, clickedButton) {
  // Henter alle filterpille-knapper på siden
  const allButtons = document.querySelectorAll(".filter-btn");

  // Løkke som fjerner "active"-klassen fra alle knapper
  allButtons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  // Legger til "active"-klassen på den klikkede knappen
  clickedButton.classList.add("active");

  // Henter alle galleri-elementer på siden
  const allItems = document.querySelectorAll(".gallery-item");

  // Teller hvor mange elementer som er synlige etter filtrering
  let visibleCount = 0;

  // Løkke som går gjennom alle galleri-elementer
  allItems.forEach(function (item) {
    // Henter kategoriverdien fra data-attributtet på elementet
    const itemCategory = item.getAttribute("data-category");

    // Betingelse: viser elementet hvis kategori matcher eller "alle" er valgt
    if (category === "alle" || itemCategory === category) {
      // Fjerner "hidden"-klassen så elementet blir synlig
      item.classList.remove("hidden");
      visibleCount++; // Øker telleren for synlige elementer
    } else {
      // Legger til "hidden"-klassen så elementet skjules
      item.classList.add("hidden");
    }
  });

  // Henter "ingen resultater"-meldingen
  const noResults = document.getElementById("noResults");

  // Betingelse: viser melding hvis ingen elementer er synlige
  if (visibleCount === 0) {
    noResults.style.display = "block"; // Viser meldingen
  } else {
    noResults.style.display = "none"; // Skjuler meldingen
  }
}
