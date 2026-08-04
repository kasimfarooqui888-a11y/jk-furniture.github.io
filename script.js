function sendWhatsApp() {
  const number = "918452981187";
  const input = document.getElementById("message");
  const message = input.value.trim() || "Hello JK Furniture, I would like to enquire about your furniture.";
  window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank");
}
