const {ipcRenderer, contextBridge} = require('electron')
contextBridge.exposeInMainWorld('notesAPI', {
    loadNotes: () => ipcRenderer.invoke('notesAPI:loadNotes'),
    createFile: (fileName) => ipcRenderer.invoke('notesAPI:createFile', fileName)
})