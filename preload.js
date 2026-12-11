const {ipcRenderer, contextBridge} = require('electron')
contextBridge.exposeInMainWorld('notesAPI', {
    loadNotes: () => ipcRenderer.invoke('notesAPI:loadNotes')
})