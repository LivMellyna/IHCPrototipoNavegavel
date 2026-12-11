const campoTelefone = document.getElementById("telefone");


campoTelefone.addEventListener("input", function (evento) {
    
    // Passo 1: Remove tudo o que NÃO for número.
    // A expressão /\D/g significa "procure letras, espaços e símbolos e apague"
    let valor = evento.target.value.replace(/\D/g, "");
    
    // Passo 2: Começa a montar o formato visual
    // Se o usuário já digitou o DDD (mais de 2 números), coloca os parênteses
    if (valor.length > 2) {
        valor = "(" + valor.substring(0, 2) + ") " + valor.substring(2);
    }
    
    // Se o usuário chegou na parte final do número, insere o traço
    if (valor.length > 9) {
        valor = valor.substring(0, 10) + "-" + valor.substring(10, 14);
    }
    
    // Devolve o texto perfeitamente formatado para a tela
    evento.target.value = valor;
});

// 1. O JavaScript encontra o botão no ecrã através do ID
const botaoConfirmar = document.getElementById('btnConfirmar');

// 2. Fica "à escuta" (addEventListener) para o momento exato do clique
botaoConfirmar.addEventListener('click', function() {
    
    // Aqui você poderia colocar lógicas antes, como verificar se ele preencheu o formulário todo.
    
    
    // 3. O comando que abre a nova aba!
    // O primeiro texto é o link. O segundo texto ('_blank') é a instrução para abrir numa aba/janela nova.
    window.open('dashboardDis.html', '_blank');

});