// Récupérer la liste des caméras depuis l'API et afficher chaque produit
fetch("http://localhost:3000/api/cameras")
  .then(response => response.json())
  .then(cameras => {
    const listElement = document.getElementById('product-list');
    cameras.forEach(camera => {
      const card = document.createElement('article');
      card.className = "product-card";
      card.innerHTML = `
        <img src="${camera.imageUrl}" alt="${camera.name}" class="product-img" />
        <h3 class="product-name">${camera.name}</h3>
        <p class="product-price">${(camera.price / 100).toFixed(2)} €</p>
        <a href="produit.html?id=${camera._id}" class="product-link">Voir ce produit</a>
      `;
      listElement.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Erreur lors de la récupération des produits :", error);
    // Optionnel : afficher un message d'erreur à l'utilisateur
  });
