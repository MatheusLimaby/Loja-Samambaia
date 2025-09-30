// Funções globais para manipulação do carrinho
const getCart = () => JSON.parse(localStorage.getItem("samambaiaCart")) || [];
const saveCart = (cart) =>
  localStorage.setItem("samambaiaCart", JSON.stringify(cart));

const addToCart = (product) => {
  let cart = getCart();
  cart.push(product);
  saveCart(cart);
  updateCartCount();
  alert(`"${product.name}" foi adicionado ao seu carrinho!`);
};

const removeFromCart = (uniqueId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.uniqueId !== uniqueId);
  saveCart(cart);
  updateCartCount();
};

const updateCartCount = () => {
  const cart = getCart();
  const cartCountElement = document.querySelector(".cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Lógica da Página Inicial
  if (document.querySelector(".hero")) {
    document.querySelectorAll(".product-card-link").forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        const productId = card.dataset.productId;
        const productCardDiv = card.querySelector(".product-card");
        const productDescription = productCardDiv.dataset.productDescription;

        const productData = {
          id: productId,
          name: productCardDiv.dataset.productName,
          price: parseFloat(productCardDiv.dataset.productPrice),
          image: productCardDiv.querySelector("img").src,
          description: productDescription,
        };

        localStorage.setItem("selectedProduct", JSON.stringify(productData));
        window.location.href = "produto.html";
      });
    });

    const calculateBtn = document.getElementById("calculate-btn");
    if (calculateBtn) {
      calculateBtn.addEventListener("click", () => {
        const guests = parseInt(document.getElementById("guests").value);
        const resultsDiv = document.getElementById("calculator-results");
        const salgados = guests * 7;
        const doces = guests * 5;
        const refriLitros = Math.ceil(guests * 0.5);

        resultsDiv.innerHTML = `
                    <h3>Sugestão para ${guests} convidados:</h3>
                    <ul>
                        <li><strong>Salgados:</strong> Aproximadamente ${salgados} unidades.</li>
                        <li><strong>Doces:</strong> Aproximadamente ${doces} unidades.</li>
                        <li><strong>Refrigerante:</strong> Aproximadamente ${refriLitros} litros.</li>
                    </ul>`;
        resultsDiv.style.display = "block";
      });
    }
  }

  updateCartCount(); // Atualiza a contagem em qualquer página que carregar
});
