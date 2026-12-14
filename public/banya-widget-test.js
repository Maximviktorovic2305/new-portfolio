// Temporary integration for comparing the same company and SDK with the WordPress site.
// Keep this script until the owner requests its removal.
(function () {
  "use strict";

  if (window.location.pathname !== "/" || typeof window.BanyaBookingWidget !== "function") {
    return;
  }

  new window.BanyaBookingWidget({
    companyId: 41,
    button: "Забронировать время",
    position: "bottom-right",
  });
})();
