// ===============================
// ADMIN.JS - PAINEL ADMINISTRATIVO
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("produtoForm");
    const logoutBtn = document.getElementById("logoutBtn");

    // ✅ LOGOUT
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            logout();
        });
    }

    if (!form) {
        console.error("❌ Formulário produtoForm NÃO encontrado");
        return;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        cadastrarProduto();
    });

    // carregar lista ao abrir a página
    carregarListaProdutos();
});

// ===============================
// LOGOUT
// ===============================
function logout() {
    // 🔥 Remove dados de login salvos no navegador
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("token");
    sessionStorage.clear();

    alert("Você saiu do painel administrativo.");
    window.location.href = "login.html";
}

// ===============================
// CADASTRAR PRODUTO
// ===============================
function cadastrarProduto() {
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value;
    const preco = document.getElementById("preco").value;
    const descricao = document.getElementById("descricao").value.trim();
    const emoji = document.getElementById("emoji").value;

    if (!nome || !categoria || !preco || !emoji) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    const produto = {
        nome,
        categoria,
        preco: parseFloat(preco),
        descricao,
        emoji
    };

    fetch("/api/produtos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produto)
    })
        .then(res => {
            if (!res.ok) throw new Error("Erro ao cadastrar produto");
            return res.json();
        })
        .then(() => {
            alert("✅ Produto cadastrado com sucesso!");
            document.getElementById("produtoForm").reset();
            carregarListaProdutos(); // atualiza lista
        })
        .catch(err => {
            console.error(err);
            alert("❌ Erro ao cadastrar produto.");
        });
}

// ===============================
// LISTAR PRODUTOS
// ===============================
function carregarListaProdutos() {
    fetch("/api/produtos")
        .then(res => res.json())
        .then(produtos => {
            const lista = document.getElementById("listaProdutos");

            if (!produtos || produtos.length === 0) {
                lista.innerHTML = "<p style='color: var(--text-muted);'>Nenhum produto cadastrado.</p>";
                return;
            }

            lista.innerHTML = "";

            produtos.forEach(p => {
                const item = document.createElement("div");
                item.className = "cart-item";

                item.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${p.emoji ? p.emoji + " " : ""}${p.nome}</h4>
                        <p>Categoria: ${p.categoria} | Preço: R$ ${Number(p.preco).toFixed(2)}</p>
                        <p style="color: var(--text-muted);">${p.descricao ?? ""}</p>
                    </div>

                    <div class="cart-item-actions">
                        <button class="remove-btn" data-id="${p.id}">
                            Excluir
                        </button>
                    </div>
                `;

                lista.appendChild(item);
            });

            // Eventos excluir
            document.querySelectorAll(".remove-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    const id = btn.getAttribute("data-id");
                    excluirProduto(id);
                });
            });
        })
        .catch(err => {
            console.error(err);
            document.getElementById("listaProdutos").innerHTML =
                "<p>Erro ao carregar lista de produtos.</p>";
        });
}

// ===============================
// EXCLUIR PRODUTO
// ===============================
function excluirProduto(id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;

    fetch(`/api/produtos/${id}`, {
        method: "DELETE"
    })
        .then(res => {
            if (!res.ok) throw new Error("Erro ao excluir");
            return res.text();
        })
        .then(() => {
            alert("🗑️ Produto excluído com sucesso!");
            carregarListaProdutos();
        })
        .catch(err => {
            console.error(err);
            alert("❌ Erro ao excluir produto.");
        });
}
