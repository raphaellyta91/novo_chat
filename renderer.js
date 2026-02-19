let nome = '';

document.getElementById('btnNome').addEventListener('click', () => {
    const nomeInput = document.getElementById('nomeInput');
    const nomeValor = nomeInput.value.trim();

    if(!nomeValor) {
        alert('Digite seu nome');
        return;
    }
    nome = nomeValor;
    nomeInput.disabled = true;
    document.getElementById('chatArea').style.display = 'block';
})

document.getElementById('btnEnviarMsg').addEventListener('click', () =>{
    const msgInput = document.getElementById('msgInput');
    const texto = msgInput.value.trim();

    if(!texto) return;

    const dataAtual = new Date(); // Criando um objeto de Data

    const mensagem = {
        name: nome,
        text: texto,
        time: dataAtual.toLocaleDateString('pt-BR') + ' - ' + 
              dataAtual.toLocaleTimeString('pt-BR')
    }

    msgInput.value = "";
    
    window.parseInt.salvarMensagem(mensagem);
    //FUNÇÃO PARA SALVAR ESSA MENSAGEM

})

document.getElementById('apagarHistorico').addEventListener('click', () => {
    //FUNÇÃO PARA APAGAR TUDO    
})

function ajustarMensagem(mensagem, EhMinha) {
    const caixa = document.createElement('div');

    caixa.classList.add('message');
    caixa.classList.add(EhMinha ? 'sou_eu' : 'outro');
    caixa.innerHTML = `<strong> ${mensagem.name} 
        (${mensagem.time}):</strong> 
         ${mensagem.text}`;

    return caixa;
}

function carregarHistorico() {
    //FUNÇÃO PARA CARREGAR O HISTORICO

    const mensagens = [
        {name: 'Daniel', text: 'Oi, como vc ta?', time: '01:28'},
        {name: 'Rafaela', text: 'Estou bem e vc?', time: '01:29'},
    ];

    const listaMsgs = document.getElementById('listaMsgs');
    listaMsgs.innerHTML = ''; //Limpa todas as mensagens do elemento

    mensagens.forEach(msg => { //Pecorrer o array
        listaMsgs.appendChild( // Aqui vai adicionar o elemento dentro dele
            ajustarMensagem(msg, msg.name == nome) // me retorna o elemento
        )
    });

    setTimeout(carregarHistorico, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
    // Chama para carregar a mensagem assim que inicia
    carregarHistorico()
})