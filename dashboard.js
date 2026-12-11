document.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = JSON.parse(localStorage.getItem("corelink_usuario"));
    let candidaturas = JSON.parse(localStorage.getItem("corelink_candidaturas")) || [];

    const cartoesVaga = document.querySelectorAll(".cartaoVaga");

    cartoesVaga.forEach((cartao) => {
        const tituloVaga = cartao.querySelector("h3").textContent.trim();
        const botaoCandidatar = cartao.querySelector(".btnPrimario");

        if (usuarioLogado && candidaturas.includes(tituloVaga)) {
            marcarComoCandidatado(botaoCandidatar);
        }

        botaoCandidatar.addEventListener("click", () => {
            const userAtual = JSON.parse(localStorage.getItem("corelink_usuario"));

            // CASO A: Sem login -> Mostra aviso amarelo e redireciona após 1.8s
            if (!userAtual) {
                mostrarNotificacao(
                    "Você precisa ter um cadastro para se candidatar. Redirecionando...",
                    "aviso"
                );
                setTimeout(() => {
                    window.location.href = "cadastro.html";
                }, 1800);
                return;
            }

            // CASO B: Já candidatado -> Mostra aviso informativo
            if (candidaturas.includes(tituloVaga)) {
                mostrarNotificacao("Você já se candidatou a essa vaga!", "aviso");
                return;
            }

            // CASO C: Primeira candidatura -> Salva e mostra aviso verde
            candidaturas.push(tituloVaga);
            localStorage.setItem("corelink_candidaturas", JSON.stringify(candidaturas));

            marcarComoCandidatado(botaoCandidatar);
            mostrarNotificacao(`Candidatura enviada para: ${tituloVaga}`, "sucesso");
        });
    });

    function marcarComoCandidatado(botao) {
        botao.textContent = "Você já se candidatou a essa vaga";
        botao.style.backgroundColor = "#4b5563";
        botao.style.cursor = "default";
    }
});

/* =========================================
   FUNÇÃO DA CAIXA DE NOTIFICAÇÃO FLUTUANTE
========================================= */
function mostrarNotificacao(mensagem, tipo = "sucesso") {
    // Remove qualquer notificação anterior que ainda esteja na tela
    const toastAntigo = document.querySelector(".toast-corelink");
    if (toastAntigo) {
        toastAntigo.remove();
    }

    // Define o ícone conforme o tipo
    const icones = {
        sucesso: "✔",
        aviso: "⚠",
        erro: "✖"
    };

    // Cria o elemento HTML da caixa
    const toast = document.createElement("div");
    toast.className = `toast-corelink ${tipo}`;
    toast.innerHTML = `
        <span class="toast-icone">${icones[tipo] || "✔"}</span>
        <span>${mensagem}</span>
        <button type="button" class="toast-fechar" aria-label="Fechar">&times;</button>
    `;

    document.body.appendChild(toast);

    // Ativa a animação de entrada logo após inserir na tela
    requestAnimationFrame(() => {
        toast.classList.add("visivel");
    });

    // Botão "X" para fechar manualmente
    toast.querySelector(".toast-fechar").addEventListener("click", () => {
        fecharToast(toast);
    });

    // Fecha automaticamente após 3,5 segundos
    setTimeout(() => {
        fecharToast(toast);
    }, 4500);
}

function fecharToast(toast) {
    toast.classList.remove("visivel");
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 300);
}