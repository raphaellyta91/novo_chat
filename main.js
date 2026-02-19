import { app, BrowserWindow, ipcMain }  from "electron";
import path from "path";
import { fileURLToPath } from "url";
import { salvarArquivo, lerArquivo, excluirArquivo } from "./banco_dados.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function criarJanela () {
    const largura = 600;
    const altura = 400;

    const janela_1 = new BrowserWindow({
        width: largura,
        height: altura,
        x: 100,
        y: 100,
        webPreferences: {
           preload: path.join(__dirname, "preload.js")
        }
    })
    janela_1.loadFile('index.html')


    const janela_2 = new BrowserWindow({
        width: largura,
        height: altura,
        x: 100 + largura + 20,
        y: 100,
        webPreferences: {
           preload: path.join(__dirname, "preload.js")
        }
    })
    janela_2.loadFile('index.html')
}

// Expondo as funções do banco_dados para o preload
ipcMain.handle("listar-mensagens", () => {
    return lerArquivo()
})

ipcMain.handle("excluir-mensagens", () => {
    return excluirArquivo()
})

ipcMain.handle("salvar-mensagens", (event, payload) => {
    return salvarArquivo(payload)
})


app.whenReady().then(criarJanela)