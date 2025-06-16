// Extraire l'ID du produit depuis l'URL (paramètre ?id=...)
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (productId) {
  // Récupérer les détails du produit depuis l'API
  fetch(`http://localhost:3000/api/cameras/${productId}`)
    .then(resp => resp.json())
    .then(product => {
      document.getElementById('product-name').textContent = product.name;
      document.getElementById('product-image').src = product.imageUrl;
      document.getElementById('product-image').alt = product.name;
      document.getElementById('product-desc').textContent = product.description;
      document.getElementById('product-price').textContent = (product.price / 100).toFixed(2) + " €";

      // Remplir le menu déroulant des lentilles
      const lensSelect = document.getElementById('lens-select');
      product.lenses.forEach(lens => {
        const option = document.createElement('option');
        option.value = lens;
        option.textContent = lens;
        lensSelect.appendChild(option);
      });
    })
    .catch(err => console.error("Produit non trouvé :", err));
}

// Gestion de l'ajout au panier
document.getElementById('add-to-cart').addEventListener('click', () => {
  const selectedLens = document.getElementById('lens-select').value;
  const productToAdd = {
    id: productId,
    name: document.getElementById('product-name').textContent,
    price: parseFloat(document.getElementById('product-price').textContent),
    lens: selectedLens
  };

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(productToAdd);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Produit ajouté au panier !");
});
