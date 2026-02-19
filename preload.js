import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
    salvarMensagens: (dados) => ipcRenderer.invoke("salvar-mensagens", dados),
    listarMensagens: () => ipcRenderer.invoke("listar-mensagens"),
    excluirMensagens: () => ipcRenderer.invoke("excluir-mensagens")
})