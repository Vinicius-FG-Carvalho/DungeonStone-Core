/**
 * DungeonStone - Sistema de E-commerce Geek
 * Gerenciamento de produtos, carrinho e autenticação
 */

// ============================================
// CONFIGURAÇÃO E CONSTANTES
// ============================================

const STORAGE_KEYS = {
    CART: 'dungeonstone_cart',
    USER: 'dungeonstone_user',
};

const PRODUCTS = [
    {
        id: 1,
        name: 'Dado RPG D20 Premium',
        category: 'dados',
        price: 45.00,
        description: 'Dado de 20 faces em resina de alta qualidade com acabamento brilhante',
        emoji: '🎲',
    },
    {
        id: 2,
        name: 'Kit Completo de Dados',
        category: 'dados',
        price: 120.00,
        description: 'Set completo com 7 dados poliédricos para RPG',
        emoji: '🎲',
    },
    {
        id: 3,
        name: 'Livro: O Hobbit',
        category: 'livros',
        price: 65.00,
        description: 'Clássico da literatura fantástica de J.R.R. Tolkien',
        emoji: '📖',
    },
    {
        id: 4,
        name: 'Livro: Dungeons & Dragons Manual',
        category: 'livros',
        price: 150.00,
        description: 'Manual oficial do jogo de RPG mais famoso do mundo',
        emoji: '📖',
    },
    {
        id: 5,
        name: 'Miniatura Dragão Vermelho',
        category: 'miniaturas',
        price: 85.00,
        description: 'Miniatura pintada à mão de um dragão vermelho épico',
        emoji: '🐉',
    },
    {
        id: 6,
        name: 'Miniatura Cavaleiro Medieval',
        category: 'miniaturas',
        price: 55.00,
        description: 'Guerreiro medieval com armadura completa',
        emoji: '⚔️',
    },
    {
        id: 7,
        name: 'Mochila Geek Temática',
        category: 'acessorios',
        price: 95.00,
        description: 'Mochila com design geek e compartimentos especiais',
        emoji: '🎒',
    },
    {
        id: 8,
        name: 'Mousepad RPG',
        category: 'acessorios',
        price: 35.00,
        description: 'Mousepad com mapa de dungeon impresso',
        emoji: '🖱️',
    },
    {
        id: 9,
        name: 'Caneta Temática D&D',
        category: 'acessorios',
        price: 25.00,
        description: 'Caneta com design inspirado em Dungeons & Dragons',
        emoji: '✏️',
    },
];

// ============================================
// ESTADO DA APLICAÇÃO
// ============================================

let cart = [];
let currentFilter = 'todos';

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    initializeEventListeners();
    renderProducts();
});

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
    // Carrinho
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCart);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    // Fechar modal ao clicar fora
    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                closeCart();
            }
        });
    }

    // Filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderProducts();
        });
    });

    // Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// ============================================
// GERENCIAMENTO DE PRODUTOS
// ============================================

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    const filteredProducts =
        currentFilter === 'todos'
            ? PRODUCTS
            : PRODUCTS.filter((p) => p.category === currentFilter);

    productsGrid.innerHTML = filteredProducts
        .map(
            (product) => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-content">
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">R$ ${product.price.toFixed(2)}</span>
                    <button 
                        class="btn btn-primary btn-small" 
                        onclick="addToCart(${product.id})"
                    >
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    `
        )
        .join('');
}

function getCategoryLabel(category) {
    const labels = {
        dados: 'Dados RPG',
        livros: 'Livros',
        miniaturas: 'Miniaturas',
        acessorios: 'Acessórios',
    };
    return labels[category] || category;
}

// ============================================
// GERENCIAMENTO DE CARRINHO
// ============================================

function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find((item) => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');

    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart"><p>Seu carrinho está vazio</p></div>';
        } else {
            cartItems.innerHTML = cart
                .map(
                    (item) => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>R$ ${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remover</button>
                    </div>
                </div>
            `
                )
                .join('');
        }
    }

    updateCartTotal();
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    if (!cartTotal) return;

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = total.toFixed(2);
}

function openCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.add('active');
        updateCartUI();
    }
}

function closeCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('active');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!', 'warning');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    showNotification(
        `Compra realizada com sucesso! ${itemCount} item(ns) - Total: R$ ${total.toFixed(2)}`,
        'success'
    );

    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
}

// ============================================
// GERENCIAMENTO DE AUTENTICAÇÃO
// ============================================

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const remember = document.querySelector('input[name="remember"]').checked;

    // Validação básica
    if (!email || !password) {
        showNotification('Por favor, preencha todos os campos', 'warning');
        return;
    }

    if (!isValidEmail(email)) {
        showNotification('Por favor, insira um email válido', 'warning');
        return;
    }

    if (password.length < 6) {
        showNotification('A senha deve ter no mínimo 6 caracteres', 'warning');
        return;
    }

    // Simular login bem-sucedido
    const user = {
        email: email,
        loginTime: new Date().toISOString(),
    };

    if (remember) {
        saveUser(user);
    }

    showNotification('Login realizado com sucesso!', 'success');

    // Redirecionar após 1.5s
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// ARMAZENAMENTO LOCAL
// ============================================

function saveCart() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    cart = saved ? JSON.parse(saved) : [];
    updateCartUI();
}

function saveUser(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function loadUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : null;
}

// ============================================
// UTILITÁRIOS
// ============================================

function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;

    // Cores baseadas no tipo
    const colors = {
        info: { bg: '#1e293b', text: '#a78bfa', border: '#7c3aed' },
        success: { bg: '#064e3b', text: '#10b981', border: '#059669' },
        warning: { bg: '#7c2d12', text: '#f59e0b', border: '#d97706' },
        error: { bg: '#7f1d1d', text: '#ef4444', border: '#dc2626' },
    };

    const color = colors[type] || colors.info;
    notification.style.backgroundColor = color.bg;
    notification.style.color = color.text;
    notification.style.border = `1px solid ${color.border}`;

    document.body.appendChild(notification);

    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar estilos de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// FUNÇÕES AUXILIARES GLOBAIS
// ============================================

// Expor funções globais necessárias para onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.openCart = openCart;
window.closeCart = closeCart;
window.handleLogin = handleLogin;
