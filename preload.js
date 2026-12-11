const {ipcRenderer, contextBridge} = require('electron')
contextBridge.exposeInMainWorld('notesAPI', {
    loadNotes: () => ipcRenderer.invoke('notesAPI:loadNotes'),
    createFile: (fileName) => ipcRenderer.invoke('notesAPI:createFile', fileName),
    openFile: (noteName) => ipcRenderer.invoke('notesAPI:openFile', noteName),
    saveNote: (noteName, textContent) => ipcRenderer.send('notesAPI:saveNote', noteName, textContent),
    deleteNote: (noteName) => ipcRenderer.send("notesAPI:noteName", noteName)
})