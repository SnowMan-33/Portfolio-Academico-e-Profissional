const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("mensagem-form");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");
    let valido = true;

    if (nome.value.trim().length < 3) {
        nome.classList.add("erro");
        valido = false;
    } else {
        nome.classList.remove("erro");
        nome.classList.add("sucesso");
    }
    if (!email.value.includes("@")) {
        email.classList.add("erro");
        valido = false;
    } else {
        email.classList.remove("erro");
        email.classList.add("sucesso");
    }
    if (mensagem.value.trim().length < 11) {
        mensagem.classList.add("erro");
        valido = false;
    } else {
        mensagem.classList.remove("erro");
        mensagem.classList.add("sucesso");
    }
    if (!valido) {
        msg.textContent = "Verifique os campos destacados.";
        msg.style.color = "red";
        return;
    }

    try {
        const dados = new URLSearchParams(new FormData(form));
        const resposta = await fetch(
            "https://portfolio-backend-6bj3.onrender.com/contato",
            {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded"}, body: dados}
        );
        const resultado = await resposta.json();
        if (resultado.sucesso) {
            msg.textContent = "Mensagem enviada com sucesso! ✅";
            msg.style.color = "green";
            form.reset();
        } else {

            msg.textContent =
                "Erro: " + resultado.erros.join(", ");
            msg.style.color = "red";
        }
    } catch (erro) {
        msg.textContent ="Erro de conexão. Tente novamente.";
        msg.style.color = "red";
        console.error(erro);
    }
});
const botoes = document.querySelectorAll(".btn-habilidade");
const contador = document.getElementById("contador-habilidades");
let totalSelecionadas = 0;

function atualizarContador(valor) {
    totalSelecionadas += valor;
    contador.textContent = totalSelecionadas;
}

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.classList.contains("adicionado")) {return}
        atualizarContador(1);
        const card = botao.parentElement;
        card.classList.add("selecionado");
        botao.classList.add("adicionado");
        botao.innerHTML = "✓ Selecionado";
        botao.disabled = true;
    });
});

async function carregarGithub() {
    const area =
        document.getElementById("github-info");
    try {
        const resposta =
            await fetch(
                "https://api.github.com/users/SnowMan-33"
            );

        const dados =
            await resposta.json();

        area.innerHTML = `
            <img src="${dados.avatar_url}" width="120" alt="Avatar GitHub">

            <p><strong>Usuário:</strong> ${dados.login}</p>

            <p><strong>Repositórios Públicos:</strong> ${dados.public_repos}</p>

            <p><strong>Seguidores:</strong> ${dados.followers}</p>

            <p>
                <a href="${dados.html_url}" target="_blank">
                    Visitar Perfil
                </a>
            </p>
        `;

    } catch (erro) {
        area.innerHTML =
            "<p>Não foi possível carregar os dados do GitHub.</p>";
        console.error(erro);
    }
}
carregarGithub();