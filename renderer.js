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

document.getElementById('btnEnviarMsg').addEventListener('click', async () =>{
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
    await window.api.salvarMensagens(mensagem);// Salvar mensagem no arquivo
})

document.getElementById('apagarHistorico').addEventListener('click', () => {
    window.api.excluirMensagens();  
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

async function carregarHistorico() {
    const mensagens = await window.api.listarMensagens();// espere retornar todas as mensagens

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