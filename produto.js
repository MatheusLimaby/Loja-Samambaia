document.addEventListener("DOMContentLoaded", () => {
  const productData = JSON.parse(localStorage.getItem("selectedProduct"));
  const productDetailContainer = document.getElementById("product-detail");

  if (productData && productDetailContainer) {
    // Renderiza a estrutura com o novo layout de abas
    productDetailContainer.innerHTML = `
            <div class="product-detail-image">
                <img src="${productData.image}" alt="${productData.name}">
            </div>
            <div class="product-detail-info">
                <h1>${productData.name}</h1>
                <p class="description">${productData.description}</p>
                
                <div class="product-options-container">
                    <div class="tabs-nav">
                        <div class="tab-link active" data-tab="1">Personalização Básica</div>
                        <div class="tab-link" data-tab="2">Monte sua Festa Completa</div>
                    </div>
                    
                    <div id="tab-1" class="tab-content active">
                        <div class="personalization-options">
                            <div class="form-group">
                                <label for="personalization-name">Nome para o Painel (opcional):</label>
                                <input type="text" id="personalization-name" placeholder="Ex: Aniversário do João">
                            </div>
                            <div class="form-group">
                                <label for="personalization-age">Idade (opcional):</label>
                                <input type="number" id="personalization-age" min="0" placeholder="Ex: 5">
                            </div>
                        </div>
                    </div>

                    <div id="tab-2" class="tab-content">
                        <div class="advanced-options">
                            <div class="option-category"><h4>Bolo (aprox. 1.5kg)</h4></div>
                            <div class="option-category"><h4>Salgados (Fritos)</h4></div>
                            <div class="option-category"><h4>Bebidas</h4></div>
                        </div>
                    </div>
                </div>

                <div class="final-price-container">
                    <p>Preço Final do Kit Personalizado:</p>
                    <span id="final-price">R$ ${productData.price
                      .toFixed(2)
                      .replace(".", ",")}</span>
                </div>

                <button class="add-to-cart-btn-detail">Adicionar ao Carrinho</button>
            </div>
        `;
    // Preenche as opções avançadas (para não poluir o HTML acima)
    document.querySelector("#tab-2 .advanced-options").innerHTML = `
            <div class="option-category">
                <h4>Bolo (aprox. 1.5kg)</h4>
                <div class="option-item">
                    <label for="cake-flavor">Sabor:</label>
                    <select id="cake-flavor">
                        <option value="0" data-name="Chocolate">Chocolate (+ R$ 0,00)</option>
                        <option value="15" data-name="Ninho com Morango">Ninho com Morango (+ R$ 15,00)</option>
                        <option value="20" data-name="Doce de Leite com Nozes">Doce de Leite com Nozes (+ R$ 20,00)</option>
                    </select>
                </div>
            </div>
            <div class="option-category">
                <h4>Salgados (Fritos)</h4>
                <div class="option-item"><label for="salgado-coxinha">Coxinha <span class="price-tag">(R$ 1,20/un)</span></label><input type="number" id="salgado-coxinha" min="0" value="0" step="10" data-price="1.20"></div>
                <div class="option-item"><label for="salgado-kibe">Kibe <span class="price-tag">(R$ 1,20/un)</span></label><input type="number" id="salgado-kibe" min="0" value="0" step="10" data-price="1.20"></div>
                <div class="option-item"><label for="salgado-bolinha">Bolinha de Queijo <span class="price-tag">(R$ 1,20/un)</span></label><input type="number" id="salgado-bolinha" min="0" value="0" step="10" data-price="1.20"></div>
            </div>
            <div class="option-category">
                <h4>Bebidas</h4>
                <div class="option-item"><label for="bebida-coca">Coca-Cola 2L <span class="price-tag">(R$ 12,00/un)</span></label><input type="number" id="bebida-coca" min="0" value="0" data-price="12.00"></div>
                <div class="option-item"><label for="bebida-guarana">Guaraná Antarctica 2L <span class="price-tag">(R$ 10,00/un)</span></label><input type="number" id="bebida-guarana" min="0" value="0" data-price="10.00"></div>
            </div>
        `;

    // --- LÓGICA DAS ABAS ---
    const tabLinks = document.querySelectorAll(".tab-link");
    const tabContents = document.querySelectorAll(".tab-content");

    tabLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const tabNumber = link.dataset.tab;

        tabLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");

        tabContents.forEach((content) => {
          content.classList.remove("active");
          if (content.id === `tab-${tabNumber}`) {
            content.classList.add("active");
          }
        });
      });
    });

    // --- LÓGICA DE CÁLCULO DE PREÇO E ADIÇÃO AO CARRINHO (permanece a mesma) ---
    const optionInputs = productDetailContainer.querySelectorAll(
      'select, input[type="number"]'
    );
    function updateFinalPrice() {
      /* ... (código de cálculo sem alterações) ... */
      let finalPrice = productData.price;
      finalPrice += parseFloat(document.getElementById("cake-flavor").value);
      finalPrice +=
        (parseInt(document.getElementById("salgado-coxinha").value) || 0) *
        parseFloat(document.getElementById("salgado-coxinha").dataset.price);
      finalPrice +=
        (parseInt(document.getElementById("salgado-kibe").value) || 0) *
        parseFloat(document.getElementById("salgado-kibe").dataset.price);
      finalPrice +=
        (parseInt(document.getElementById("salgado-bolinha").value) || 0) *
        parseFloat(document.getElementById("salgado-bolinha").dataset.price);
      finalPrice +=
        (parseInt(document.getElementById("bebida-coca").value) || 0) *
        parseFloat(document.getElementById("bebida-coca").dataset.price);
      finalPrice +=
        (parseInt(document.getElementById("bebida-guarana").value) || 0) *
        parseFloat(document.getElementById("bebida-guarana").dataset.price);
      document.getElementById("final-price").textContent = `R$ ${finalPrice
        .toFixed(2)
        .replace(".", ",")}`;
    }
    optionInputs.forEach((input) => {
      input.addEventListener("change", updateFinalPrice);
      input.addEventListener("keyup", updateFinalPrice);
    });

    const addButton = productDetailContainer.querySelector(
      ".add-to-cart-btn-detail"
    );
    addButton.addEventListener("click", () => {
      /* ... (código de adição ao carrinho sem alterações) ... */
      const personalizedName = document.getElementById(
        "personalization-name"
      ).value;
      const personalizedAge = document.getElementById(
        "personalization-age"
      ).value;
      const cakeSelect = document.getElementById("cake-flavor");
      const cakeFlavorName =
        cakeSelect.options[cakeSelect.selectedIndex].dataset.name;
      const salgados = {
        coxinha: document.getElementById("salgado-coxinha").value,
        kibe: document.getElementById("salgado-kibe").value,
        bolinha: document.getElementById("salgado-bolinha").value,
      };
      const bebidas = {
        coca: document.getElementById("bebida-coca").value,
        guarana: document.getElementById("bebida-guarana").value,
      };
      const finalPriceText = document.getElementById("final-price").textContent;
      const finalPrice = parseFloat(
        finalPriceText.replace("R$", "").replace(",", ".").trim()
      );

      const productToAdd = {
        ...productData,
        price: finalPrice,
        uniqueId: productData.id + "-" + Date.now(),
        personalization: {
          name: personalizedName,
          age: personalizedAge,
          cake: cakeFlavorName,
          salgados: salgados,
          bebidas: bebidas,
        },
      };
      addToCart(productToAdd);
    });
  } else if (productDetailContainer) {
    productDetailContainer.innerHTML =
      "<h2>Produto não encontrado! Volte para a página inicial e selecione um kit.</h2>";
  }
});
