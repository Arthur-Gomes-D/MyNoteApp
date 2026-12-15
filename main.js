const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const fs = require('fs/promises')
const notePath = path.join(app.getPath('documents'), ".myNotes")

let mainWindow
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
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
        const files = await fs.readdir(notePath, { withFileTypes: true })
        return files.filter((file) => file.isFile() && (path.extname(file.name) == '.txt'))
    } catch (error) {
        throw error
    }
}

app.whenReady().then(createWindow)

function validateFileName(fileName) {
    if (process.platform == "win32") {
        const windowsProhibitedChars = ["<", ">", ":", "\"", "/", "\\", "|", "?", "*"]
        fileName = fileName.trim()
        if (fileName.length > 255) {
            console.log(fileName.length);
            fileName = fileName.slice(0, 250)
            console.log(fileName.length);
        }
        for (let i = 0; i < windowsProhibitedChars.length; i++) {
            if (fileName.includes(windowsProhibitedChars[i])) {
                fileName = fileName.replaceAll(windowsProhibitedChars[i], "_")
            }
        }
    } else {
        const LinuxProhibitedChar = "/"
        fileName = fileName.trim()
        if (fileName.length > 255) {
            console.log(fileName.length);
            fileName = fileName.slice(0, 250)
            console.log(fileName.length);
        }
        for (let i = 0; i < LinuxProhibitedChar.length; i++) {
            if (fileName.includes(LinuxProhibitedChar[i])) {
                fileName = fileName.replaceAll(LinuxProhibitedChar[i], "_")
            }
        }
    }
    return fileName
}

ipcMain.handle('notesAPI:loadNotes', async () => {
    const notes = await readNotesDir()
    return notes
})
ipcMain.handle('notesAPI:createFile', async (event, fileName) => {
    try {
        const fileAreadyExists = await fileExists(path.join(notePath, `${validateFileName(fileName)}.txt`))
        if (fileAreadyExists) {
            const resp = await dialog.showMessageBox(mainWindow, {
                title: `${fileName}.txt already exists`,
                type: "warning",
                message: "do you want to replace it?",
                buttons: ['yes', 'no'],
                defaultId: 1,
                cancelId: 1
            })
            if (resp.response == 0) {
                await fs.writeFile(`${path.join(notePath, validateFileName(fileName))}.txt`, "")
            }
        } else {
            await fs.writeFile(`${path.join(notePath, validateFileName(fileName))}.txt`, "")
        }
    } catch (error) {
        throw error
    }
})
ipcMain.handle('notesAPI:openFile', async (event, noteName) => {
    try {
        const content = await fs.readFile(path.join(notePath, noteName), 'utf-8')
        return content
    } catch (error) {
        throw error
    }
})
ipcMain.on('notesAPI:saveNote', async (event, noteName, textContent) => {
    try {
        await fs.writeFile(path.join(notePath, noteName), textContent)
    } catch (error) {
        throw (error)
    }
})
ipcMain.on('notesAPI:noteName', async (event, noteName) => {
    try {
        await fs.rm(path.join(notePath, noteName))
    } catch (error) {
        throw error
    }
})
ipcMain.handle('notesAPI:returnMainScreen', async (event, noteName, textContent) => {
    try {
        const noteContents = await fs.readFile(path.join(notePath, noteName), 'utf-8')
        if (noteContents != textContent) {
            const resp = await dialog.showMessageBox(mainWindow, {
                title: "note not saved",
                type: "warning",
                message: "do you want to save it?",
                buttons: ["yes", "no"],
                defaultId: 1,
                cancelId: 1
            })
            if (resp.response == 0) {
                return true
            } else {
                return false
            }
        } else {
            return false
        }
    } catch (error) {
        throw error
    }
})