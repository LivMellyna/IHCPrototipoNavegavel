document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formLogin");
    const selectPerfil = document.getElementById("perfil");

    formulario.addEventListener("submit", function (evento) {
        // Impede que a página recarregue ao clicar no botão
        evento.preventDefault();

        // Coleta o perfil que o usuário escolheu no 'select'
        const perfilEscolhido = selectPerfil.value;

        // Lógica de roteamento baseada no perfil
        if (perfilEscolhido === "estudante") {
            // Se for estudante, direciona para o Dashboard do Discente
            window.location.href = "dashboardDis.html";
        } else if (perfilEscolhido === "admin") {
            // Se for administrador, direciona para o Painel de Publicação de Vagas
            window.location.href = "admin.html";
        }
    });
});