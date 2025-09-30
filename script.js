document.addEventListener("DOMContentLoaded", () => {
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  const cartCountElement = document.querySelector(".cart-count");
  const openCartBtn = document.getElementById("open-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartSidebar = document.getElementById("cart-sidebar");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalPriceElement = document.getElementById("cart-total-price");
  const emptyCartMessage = document.querySelector(".empty-cart-message");

  let cart = []; // Array para armazenar os itens no carrinho

  // Função para salvar o carrinho no localStorage (para não perder ao recarregar a página)
  function saveCart() {
    localStorage.setItem("samambaiaCart", JSON.stringify(cart));
  }

  // Função para carregar o carrinho do localStorage
  function loadCart() {
    const storedCart = localStorage.getItem("samambaiaCart");
    if (storedCart) {
      cart = JSON.parse(storedCart);
      updateCartDisplay();
    }
  }

  // Função para atualizar o display do carrinho (itens, total, contador)
  function updateCartDisplay() {
    if (!cartItemsContainer) return; // Checagem de segurança

    cartItemsContainer.innerHTML = ""; // Limpa os itens existentes
    let total = 0;

    if (cart.length === 0) {
      if (emptyCartMessage) emptyCartMessage.style.display = "block";
    } else {
      if (emptyCartMessage) emptyCartMessage.style.display = "none";
      cart.forEach((item) => {
        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("cart-item");
        cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <span class="item-price">R$ ${item.price
                          .toFixed(2)
                          .replace(".", ",")}</span>
                    </div>
                    <button class="remove-item-btn" data-product-id="${
                      item.id
                    }"><i class="fas fa-trash-alt"></i></button>
                `;
        cartItemsContainer.appendChild(cartItemElement);
        total += item.price;
      });
    }

    cartTotalPriceElement.textContent = `R$ ${total
      .toFixed(2)
      .replace(".", ",")}`;
    cartCountElement.textContent = cart.length;
    saveCart(); // Salva o carrinho toda vez que ele é atualizado
  }

  // Adicionar item ao carrinho
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const productCard = event.target.closest(".product-card");
      const productId = productCard.dataset.productId;
      const productName = productCard.dataset.productName;
      const productPrice = parseFloat(productCard.dataset.productPrice);
      const productImage = productCard.querySelector("img").src;

      const newItem = {
        id: productId,
        name: productName,
        price: productPrice,
        image: productImage,
      };

      cart.push(newItem);
      updateCartDisplay();
      if (cartSidebar) cartSidebar.classList.add("open"); // Abre o carrinho automaticamente

      // Efeito visual no contador
      if (cartCountElement) {
        cartCountElement.style.transform = "scale(1.2)";
        setTimeout(() => {
          cartCountElement.style.transform = "scale(1)";
        }, 200);
      }
    });
  });

  // Remover item do carrinho
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (event) => {
      if (event.target.closest(".remove-item-btn")) {
        const removeButton = event.target.closest(".remove-item-btn");
        const productIdToRemove = removeButton.dataset.productId;

        const indexToRemove = cart.findIndex(
          (item) => item.id === productIdToRemove
        );
        if (indexToRemove > -1) {
          cart.splice(indexToRemove, 1);
        }
        updateCartDisplay();
      }
    });
  }

  // Abrir e Fechar carrinho
  if (openCartBtn)
    openCartBtn.addEventListener("click", () =>
      cartSidebar.classList.add("open")
    );
  if (closeCartBtn)
    closeCartBtn.addEventListener("click", () =>
      cartSidebar.classList.remove("open")
    );

  // Lógica para o botão de finalizar compra
  const checkoutBtn = document.querySelector(".checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length > 0) {
        alert(
          "Avançando para o checkout! (Esta é uma funcionalidade a ser implementada pelo backend)"
        );
        cart = [];
        updateCartDisplay();
        if (cartSidebar) cartSidebar.classList.remove("open");
      } else {
        alert("Seu carrinho está vazio!");
      }
    });
  }

  // Carregar carrinho ao iniciar a página
  loadCart();
});
