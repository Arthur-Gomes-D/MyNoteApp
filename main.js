const {app, BrowserWindow, ipcMain} = require('electron')
const path = require('path')
const fs = require('fs/promises')
const notePath = path.join(app.getPath('documents'), ".myNotes")

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation:true,
            preload: path.join(__dirname, 'preload.js')
        }
    });
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
};

async function fileExists(path) {
    try {
        await fs.access(path)
        return true
    } catch (err) {
        if (err.code === 'ENOENT') {
            return false
        } else {
            throw err
        }
    }
}

async function initNotesFolder() {
    try {
        const pathNotesExists = await fileExists(notePath)
        if (!pathNotesExists) {
            await fs.mkdir(notePath)
        }
    } catch (error) {
        console.log(error);
    }
}
initNotesFolder()

async function readNotesDir() {
    try {
        const files = await fs.readdir(notePath, {withFileTypes:true})
        return files.filter((file) => file.isFile() && (path.extname(file.name) == '.txt'))
    } catch (error) {
        throw error
    }
}

app.whenReady().then(createWindow)

ipcMain.handle('notesAPI:loadNotes', async () => {
    const notes = await readNotesDir()
    return notes
})