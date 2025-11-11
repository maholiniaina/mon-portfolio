// Simple alerte à l’envoi du formulaire
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Merci pour votre message ! Je vous répondrai dès que possible.");
  this.reset();
});