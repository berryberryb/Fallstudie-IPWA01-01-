// Postleitzahl, Adresse
const OFFICE_ZIP = "80332";
const OFFICE_ZIP_PREFIX = OFFICE_ZIP.substring(0, 2);
const OFFICE_ADDRESS = "Kleiderspenden München e.V., Musterstraße 1, 80332 München";

document.addEventListener("DOMContentLoaded", function () {
  const donationForm = document.getElementById("donationForm");
  const formErrors = document.getElementById("formErrors");
  const pickupFields = document.getElementById("pickupFields");
  const typeOffice = document.getElementById("typeOffice");
  const typePickup = document.getElementById("typePickup");

  const clothingType = document.getElementById("clothingType");
  const crisisRegion = document.getElementById("crisisRegion");
  const notes = document.getElementById("notes");

  const street = document.getElementById("street");
  const zip = document.getElementById("zip");
  const city = document.getElementById("city");

  const confirmationSection = document.getElementById("confirmationSection");
  const newRegistrationBtn = document.getElementById("newRegistrationBtn");

  // Bestätigung
  const confClothing = document.getElementById("confClothing");
  const confRegion = document.getElementById("confRegion");
  const confType = document.getElementById("confType");
  const confLocation = document.getElementById("confLocation");
  const confDate = document.getElementById("confDate");
  const confTime = document.getElementById("confTime");
  const confNotes = document.getElementById("confNotes");

  // Adresse anzeigen/ausblenden
  function updatePickupVisibility() {
    if (typePickup.checked) {
      pickupFields.style.display = "block";
    } else {
      pickupFields.style.display = "none";
    }
  }

  typeOffice.addEventListener("change", updatePickupVisibility);
  typePickup.addEventListener("change", updatePickupVisibility);
  updatePickupVisibility();

  // Formularvalidierung
  donationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formErrors.classList.add("d-none");
    formErrors.textContent = "";

    const donationType = typeOffice.checked ? "office" : (typePickup.checked ? "pickup" : "");

    const errors = [];

    // 1. Art der Übergabe
    if (!donationType) {
      errors.push("Bitte wählen Sie eine Art der Übergabe (Geschäftsstelle oder Abholung).");
    }

    // 2. Auswahl bei jeder Übergabe
    if (!clothingType.value) {
      errors.push("Bitte wählen Sie eine Art der Kleidung aus.");
    }

    if (!crisisRegion.value) {
      errors.push("Bitte wählen Sie ein Krisengebiet aus.");
    }

    // 3. Auswahl für die Abholung
    if (donationType === "pickup") {
      if (!street.value.trim()) {
        errors.push("Bitte geben Sie Straße und Hausnummer für die Abholung an.");
      }

      const zipValue = zip.value.trim();
      if (!zipValue) {
        errors.push("Bitte geben Sie eine Postleitzahl für die Abholung an.");
      } else if (zipValue.length < 2) {
        errors.push("Die Postleitzahl muss mindestens zwei Ziffern enthalten.");
      } else if (zipValue.substring(0, 2) !== OFFICE_ZIP_PREFIX) {
        errors.push(
          "Abholung ist nur möglich, wenn die ersten beiden Ziffern Ihrer Postleitzahl " +
          OFFICE_ZIP_PREFIX +
          " entsprechen."
        );
      }

      if (!city.value.trim()) {
        errors.push("Bitte geben Sie einen Ort für die Abholung an.");
      }
    }

    // Fehler
    if (errors.length > 0) {
      formErrors.textContent = errors.join(" ");
      formErrors.classList.remove("d-none");
      return;
    }

    // 4. Registration erfolgreich - Bestätigung

    // Zeit und Datum
    const now = new Date();
    const dateStr = now.toLocaleDateString("de-DE");
    const timeStr = now.toLocaleTimeString("de-DE", {
      hour: "2-digit",
      minute: "2-digit"
    });

    // Adresse
    let locationStr;
    if (donationType === "office") {
      locationStr = OFFICE_ADDRESS;
    } else {
      locationStr = street.value.trim() + ", " + zip.value.trim() + " " + city.value.trim();
    }

    // Erstellung der Bestätigung
    confClothing.textContent = clothingType.value;
    confRegion.textContent = crisisRegion.value;
    confType.textContent =
      donationType === "office"
        ? "Übergabe an der Geschäftsstelle"
        : "Abholung durch Sammelfahrzeug";
    confLocation.textContent = locationStr;
    confDate.textContent = dateStr;
    confTime.textContent = timeStr;
    confNotes.textContent = notes.value.trim() || "Keine Bemerkungen";

    // abschließende Seite
    document.getElementById("registration").classList.add("d-none");
    confirmationSection.classList.remove("d-none");
    confirmationSection.scrollIntoView({ behavior: "smooth" });

    // Daten entfernen
    donationForm.reset();
    typeOffice.checked = true;
    updatePickupVisibility();
  });

  // Neue Registration
  newRegistrationBtn.addEventListener("click", function () {
    confirmationSection.classList.add("d-none");
    document.getElementById("registration").classList.remove("d-none");
  });
});
