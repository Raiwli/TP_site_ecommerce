const orderId    = localStorage.getItem('orderId');
const orderTotal = localStorage.getItem('orderTotal');
const msgElement = document.getElementById('confirm-msg');

if (orderId && orderTotal) {
  msgElement.innerHTML = `
    Votre commande <strong>${orderId}</strong> d'un montant de <strong>${orderTotal} €</strong>
    a bien été prise en compte. Nous vous remercions pour votre achat !
  `;
  // Nettoyage après affichage
  localStorage.removeItem('orderId');
  localStorage.removeItem('orderTotal');
} else {
  msgElement.textContent = "Aucune commande trouvée. 🙁";
}
