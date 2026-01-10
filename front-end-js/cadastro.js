document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("cadastroForm");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        if (senha.length < 6) {
            alert("A senha deve conter no mínimo 6 caracteres.");
            return;
        }

        fetch("/api/auth/registrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, senha })
        })
        .then(res => {
            if (!res.ok) throw new Error("Erro ao cadastrar");
            return res.json();
        })
        .then(() => {
            alert("Cadastro realizado com sucesso! Faça login.");
            window.location.href = "/login.html";
        })
        .catch(() => {
            alert("Erro ao realizar cadastro. Email pode já estar cadastrado.");
        });
    });
});
