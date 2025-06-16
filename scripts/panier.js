// Récupérer le panier stocké et afficher les items
const cartData = JSON.parse(localStorage.getItem('cart')) || [];
const cartListDiv = document.getElementById('cart-list');
let totalPrice = 0;

cartData.forEach(item => {
  const itemDiv = document.createElement('div');
  itemDiv.className = "cart-item";
  itemDiv.innerHTML = `
    <span class="item-name">${item.name} (${item.lens})</span>
    <span class="item-price">${item.price.toFixed(2)} €</span>
  `;
  cartListDiv.appendChild(itemDiv);
  totalPrice += item.price;
});

// Afficher le total
document.getElementById('cart-total').textContent = `Total : ${totalPrice.toFixed(2)} €`;

// Fonction de validation des champs du formulaire
function validateInput() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const address   = document.getElementById('address').value.trim();
  const city      = document.getElementById('city').value.trim();
  const email     = document.getElementById('email').value.trim();
  const errorMsg  = document.getElementById('form-error');

  const nameRegex = /^[a-zA-Zàâéèëêïîôùüç\s-]{1,60}$/;
  if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
    errorMsg.textContent = "Prénom/Nom invalide (lettres seulement).";
    return false;
  }
  if (address.length < 5) {
    errorMsg.textContent = "Adresse invalide.";
    return false;
  }
  if (!nameRegex.test(city)) {
    errorMsg.textContent = "Ville invalide (lettres seulement).";
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errorMsg.textContent = "Email invalide.";
    return false;
  }

  errorMsg.textContent = "";
  return true;
}

// Soumission du formulaire de commande
document.getElementById('order-form').addEventListener('submit', function(e) {
  e.preventDefault();
  if (!validateInput()) return;

  const orderDetails = {
    contact: {
      firstName: document.getElementById('firstName').value.trim(),
      lastName:  document.getElementById('lastName').value.trim(),
      address:   document.getElementById('address').value.trim(),
      city:      document.getElementById('city').value.trim(),
      email:     document.getElementById('email').value.trim()
    },
    products: cartData.map(item => item.id)
  };

  fetch("http://localhost:3000/api/cameras/order", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderDetails)
  })
    .then(response => response.json())
    .then(data => {
      localStorage.setItem('orderId', data.orderId);
      localStorage.setItem('orderTotal', totalPrice.toFixed(2));
      localStorage.removeItem('cart');
      window.location.href = "confirmation.html";
    })
    .catch(err => {
      console.error("Erreur lors de la commande :", err);
      document.getElementById('form-error').textContent = "Une erreur est survenue. Veuillez réessayer plus tard.";
    });
});
