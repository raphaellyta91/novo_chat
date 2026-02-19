import fs from "fs";

const caminho = "./dados.txt";

export function salvarArquivo(dados) {
  const jsonString = JSON.stringify(dados, null, 2);
  fs.writeFileSync(caminho, jsonString, "utf-8");
}

export function lerArquivo() {
  if (!fs.existsSync(caminho)) {
    console.log("Arquivo não existe.");
    return [];
  }

  const conteudo = fs.readFileSync(caminho, "utf-8");
  const mensagens = JSON.parse(conteudo);
  return mensagens;
}

export function excluirArquivo() {
  const jsonString = JSON.stringify([], null, 2);
  fs.writeFileSync(caminho, jsonString, "utf-8");
}
