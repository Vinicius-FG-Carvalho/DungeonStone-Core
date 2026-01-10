// ============================
// INDEX.JS - CATÁLOGO + CARRINHO + FILTRO
// ============================

let produtosCache = [];
let carrinho = []; 
// carrinho = [{ produto, quantidade }]

let categoriaAtual = "todos";

// ============================
// INIT
// ============================
document.addEventListener("DOMContentLoaded", () => {
    carregarProdutos();

    // ✅ Eventos de filtro
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            // remove active de todos
            document.querySelectorAll(".filter-btn")
                .forEach(b => b.classList.remove("active"));

            // ativa o clicado
            btn.classList.add("active");

            // pega categoria escolhida
            categoriaAtual = btn.getAttribute("data-filter");

            // renderiza novamente
            renderizarProdutos();
        });
    });

    // Delegação do botão comprar
    document.getElementById("productsGrid").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-comprar")) {
            const id = Number(e.target.dataset.id);
            adicionarAoCarrinho(id);
        }
    });

    // Abrir carrinho
    document.getElementById("cartBtn").addEventListener("click", () => {
        document.getElementById("cartModal").classList.add("active");
        atualizarCarrinho();
    });

    // Fechar carrinho
    document.getElementById("closeCart").addEventListener("click", () => {
        document.getElementById("cartModal").classList.remove("active");
    });

    // Delegação dentro do carrinho (botões)
    document.getElementById("cartItems").addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;

        const id = Number(btn.dataset.id);

        if (btn.classList.contains("btn-remover")) removerItemDoCarrinho(id);
        if (btn.classList.contains("btn-menos")) diminuirQuantidade(id);
        if (btn.classList.contains("btn-mais")) aumentarQuantidade(id);
    });

    // ✅ Modal Pagamento
    const paymentModal = document.getElementById("paymentModal");
    const closePaymentModal = document.getElementById("closePaymentModal");
    const confirmPaymentBtn = document.getElementById("confirmPaymentBtn");

    document.getElementById("checkoutBtn").addEventListener("click", () => {
        if (!carrinho || carrinho.length === 0) {
            mostrarModalMensagem("Seu carrinho está vazio.");
            return;
        }

        document.getElementById("cartModal").classList.remove("active");
        paymentModal.classList.add("active");
    });

    closePaymentModal.addEventListener("click", () => {
        paymentModal.classList.remove("active");
    });

    confirmPaymentBtn.addEventListener("click", () => {
        paymentModal.classList.remove("active");

        // simula compra finalizada
        carrinho = [];
        atualizarCarrinho();

        mostrarModalMensagem("Pedido finalizado com sucesso (modo demonstração).");
    });

    paymentModal.addEventListener("click", (e) => {
        if (e.target === paymentModal) {
            paymentModal.classList.remove("active");
        }
    });
});

// ============================
// CARREGAR PRODUTOS
// ============================
function carregarProdutos() {
    fetch("/api/produtos")
        .then(response => {
            if (!response.ok) throw new Error("Erro ao buscar produtos");
            return response.json();
        })
        .then(produtos => {
            produtosCache = produtos || [];
            renderizarProdutos();
        })
        .catch(error => {
            console.error("Erro ao carregar produtos:", error);
            document.getElementById("productsGrid").innerHTML =
                "<p>Erro ao carregar produtos.</p>";
        });
}

// ============================
// RENDERIZAR PRODUTOS (COM FILTRO)
// ============================
function renderizarProdutos() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";

    if (!produtosCache || produtosCache.length === 0) {
        grid.innerHTML = "<p>Nenhum produto disponível.</p>";
        return;
    }

    // aplica filtro
    let produtosFiltrados = produtosCache;

    if (categoriaAtual !== "todos") {
        produtosFiltrados = produtosCache.filter(p => p.categoria === categoriaAtual);
    }

    if (produtosFiltrados.length === 0) {
        grid.innerHTML = "<p>Nenhum produto encontrado nessa categoria.</p>";
        return;
    }

    produtosFiltrados.forEach(produto => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${produto.emoji || "🧙"}</div>

            <div class="product-content">
                <span class="product-category">${produto.categoria}</span>
                <h3 class="product-name">${produto.nome}</h3>
                <p class="product-description">
                    ${produto.descricao ?? "Produto exclusivo DungeonStone"}
                </p>

                <div class="product-footer">
                    <span class="product-price">
                        R$ ${Number(produto.preco).toFixed(2)}
                    </span>

                    <button 
                        class="btn btn-primary btn-small btn-comprar"
                        data-id="${produto.id}">
                        Comprar
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ============================
// CARRINHO - ADICIONAR
// ============================
function adicionarAoCarrinho(idProduto) {
    const produto = produtosCache.find(p => Number(p.id) === Number(idProduto));
    if (!produto) return;

    const itemExistente = carrinho.find(i => Number(i.produto.id) === Number(idProduto));

    if (itemExistente) itemExistente.quantidade += 1;
    else carrinho.push({ produto, quantidade: 1 });

    atualizarCarrinho();
}

// ============================
// CARRINHO - REMOVER ITEM
// ============================
function removerItemDoCarrinho(idProduto) {
    carrinho = carrinho.filter(item => Number(item.produto.id) !== Number(idProduto));
    atualizarCarrinho();
}

// ============================
// DIMINUIR QUANTIDADE
// ============================
function diminuirQuantidade(idProduto) {
    const item = carrinho.find(i => Number(i.produto.id) === Number(idProduto));
    if (!item) return;

    item.quantidade -= 1;
    if (item.quantidade <= 0) {
        removerItemDoCarrinho(idProduto);
        return;
    }

    atualizarCarrinho();
}

// ============================
// AUMENTAR QUANTIDADE
// ============================
function aumentarQuantidade(idProduto) {
    const item = carrinho.find(i => Number(i.produto.id) === Number(idProduto));
    if (!item) return;

    item.quantidade += 1;
    atualizarCarrinho();
}

// ============================
// ATUALIZAR UI CARRINHO
// ============================
function atualizarCarrinho() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let totalItens = 0;

    if (!carrinho || carrinho.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Seu carrinho está vazio.</p>
            </div>
        `;
        cartCount.textContent = "0";
        cartTotal.textContent = "0.00";
        return;
    }

    carrinho.forEach(item => {
        const p = item.produto;

        const subtotal = Number(p.preco) * item.quantidade;
        total += subtotal;
        totalItens += item.quantidade;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${p.emoji ? p.emoji + " " : ""}${p.nome}</h4>
                <p>R$ ${Number(p.preco).toFixed(2)}</p>
                <p style="color: var(--text-muted);">Subtotal: R$ ${subtotal.toFixed(2)}</p>
            </div>

            <div class="cart-item-actions">
                <div class="cart-item-quantity">
                    <button class="quantity-btn btn-menos" data-id="${p.id}">-</button>
                    <span>${item.quantidade}</span>
                    <button class="quantity-btn btn-mais" data-id="${p.id}">+</button>
                </div>

                <button class="remove-btn btn-remover" data-id="${p.id}">
                    Excluir
                </button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = totalItens;
    cartTotal.textContent = total.toFixed(2);
}

// ============================
// MODAL ESTILIZADO DE MENSAGEM
// ============================
function mostrarModalMensagem(texto) {
    const msg = document.createElement("div");
    msg.className = "modal active";
    msg.innerHTML = `
        <div class="modal-content payment-modal-content">
            <div class="modal-header">
                <h2>📢 DungeonStone</h2>
                <button class="close-btn">&times;</button>
            </div>

            <div class="modal-body">
                <p class="payment-message">${texto}</p>
            </div>

            <div class="modal-footer" style="justify-content: flex-end;">
                <button class="btn btn-primary">Ok</button>
            </div>
        </div>
    `;

    document.body.appendChild(msg);

    const fechar = () => msg.remove();

    msg.querySelector(".close-btn").addEventListener("click", fechar);
    msg.querySelector(".btn").addEventListener("click", fechar);
    msg.addEventListener("click", (e) => {
        if (e.target === msg) fechar();
    });
}
