import fs from "fs";

const caminho = "./dados.txt";

export function salvarArquivo(mensagem) {

  let mensagens = lerArquivo();
  mensagens.push(mensagem);

  const jsonString = JSON.stringify(mensagens, null, 2);
  fs.writeFileSync(caminho, jsonString, "utf-8");
}

export function lerArquivo() {
  if (!fs.existsSync(caminho)) {
    return [];
  }

  const conteudo = fs.readFileSync(caminho, "utf-8");

  if (!conteudo.trim()) {
    return [];
  }

  return JSON.parse(conteudo);
}

export function excluirArquivo() {
  const jsonString = JSON.stringify([], null, 2);
  fs.writeFileSync(caminho, jsonString, "utf-8");
}

