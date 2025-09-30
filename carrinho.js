document.addEventListener("DOMContentLoaded", () => {
  const cartPageContainer = document.querySelector(
    ".cart-page-main .container"
  );

  const renderCheckoutForm = () => {
    cartPageContainer.innerHTML = `
            <div class="checkout-form-container">
                <h2>Finalizar Pedido</h2>
                <div class="checkout-grid">
                    <div class="form-section">
                        <h3>1. Seus Dados</h3>
                        <div class="form-group">
                            <label for="name">Nome Completo</label>
                            <input type="text" id="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">E-mail</label>
                            <input type="email" id="email" required>
                        </div>
                         <div class="form-group">
                            <label for="phone">Telefone / WhatsApp</label>
                            <input type="tel" id="phone" required>
                        </div>
                    </div>
                    <div class="form-section">
                        <h3>2. Endereço de Entrega</h3>
                        <div class="form-group">
                            <label for="cep">CEP</label>
                            <input type="text" id="cep" required>
                        </div>
                        <div class="form-group">
                            <label for="address">Endereço (Rua, Nº)</label>
                            <input type="text" id="address" required>
                        </div>
                        <div class="form-group">
                            <label for="city">Cidade</label>
                            <input type="text" id="city" required>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button id="submit-order" class="submit-order-btn">Confirmar Pedido</button>
                </div>
            </div>
        `;

    document.getElementById("submit-order").addEventListener("click", () => {
      alert(
        "Pedido confirmado!\n\n(Atenção: Este é um protótipo. A funcionalidade de pagamento e backend ainda está em desenvolvimento.)"
      );
      // Limpa o carrinho e redireciona para a home
      saveCart([]);
      window.location.href = "index.html";
    });
  };

  const renderCartPage = () => {
    const cart = getCart();

    if (!cart || cart.length === 0) {
      cartPageContainer.innerHTML =
        "<h1>Meu Carrinho de Compras</h1><h2>Seu carrinho está vazio.</h2>";
      return;
    }

    // Monta a estrutura do carrinho + resumo
    cartPageContainer.innerHTML = `
            <h1>Meu Carrinho de Compras</h1>
            <div class="cart-page-container">
                <div class="cart-items-list" id="cart-page-items"></div>
                <div class="cart-summary" id="cart-page-summary"></div>
            </div>
        `;

    const cartItemsList = document.getElementById("cart-page-items");
    const cartSummary = document.getElementById("cart-page-summary");
    let subtotal = 0;

    cart.forEach((item) => {
      // Lógica para exibir cada item (sem alterações)
      const itemPrice = parseFloat(item.price) || 0;
      subtotal += itemPrice;
      let personalizationDetails = "";
      if (item.personalization) {
        if (item.personalization.name)
          personalizationDetails += `<p><strong>Nome:</strong> ${item.personalization.name}</p>`;
        if (item.personalization.age)
          personalizationDetails += `<p><strong>Idade:</strong> ${item.personalization.age}</p>`;
        if (
          item.personalization.cake &&
          item.personalization.cake !== "Chocolate"
        )
          personalizationDetails += `<p><strong>Bolo:</strong> ${item.personalization.cake}</p>`;
        if (item.personalization.salgados) {
          let salgadosHtml = "";
          if (item.personalization.salgados.coxinha > 0)
            salgadosHtml += `<li>${item.personalization.salgados.coxinha} coxinhas</li>`;
          if (item.personalization.salgados.kibe > 0)
            salgadosHtml += `<li>${item.personalization.salgados.kibe} kibes</li>`;
          if (item.personalization.salgados.bolinha > 0)
            salgadosHtml += `<li>${item.personalization.salgados.bolinha} bolinhas de queijo</li>`;
          if (salgadosHtml)
            personalizationDetails += `<p><strong>Salgados:</strong><ul>${salgadosHtml}</ul></p>`;
        }
        if (item.personalization.bebidas) {
          let bebidasHtml = "";
          if (item.personalization.bebidas.coca > 0)
            bebidasHtml += `<li>${item.personalization.bebidas.coca} Coca-Cola 2L</li>`;
          if (item.personalization.bebidas.guarana > 0)
            bebidasHtml += `<li>${item.personalization.bebidas.guarana} Guaraná 2L</li>`;
          if (bebidasHtml)
            personalizationDetails += `<p><strong>Bebidas:</strong><ul>${bebidasHtml}</ul></p>`;
        }
      }
      cartItemsList.innerHTML += `
                <div class="cart-item" data-unique-id="${item.uniqueId}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <div class="personalization-summary">${personalizationDetails}</div>
                        <span class="item-price">R$ ${itemPrice
                          .toFixed(2)
                          .replace(".", ",")}</span>
                    </div>
                    <button class="remove-item-btn" data-unique-id="${
                      item.uniqueId
                    }"><i class="fas fa-trash-alt"></i></button>
                </div>
            `;
    });

    cartSummary.innerHTML = `
            <h2>Resumo do Pedido</h2>
            <div class="summary-row"><span>Subtotal</span><span>R$ ${subtotal
              .toFixed(2)
              .replace(".", ",")}</span></div>
            <div class="summary-row"><span>Frete</span><span>Grátis</span></div>
            <hr>
            <div class="summary-total"><span>Total</span><span>R$ ${subtotal
              .toFixed(2)
              .replace(".", ",")}</span></div>
            <button class="checkout-btn-page">Finalizar Compra</button>
        `;

    document
      .querySelector(".checkout-btn-page")
      .addEventListener("click", renderCheckoutForm);

    document.querySelectorAll(".remove-item-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const uniqueIdToRemove = e.currentTarget.dataset.uniqueId;
        removeFromCart(uniqueIdToRemove);
        renderCartPage();
      });
    });
  };

  renderCartPage();
});
