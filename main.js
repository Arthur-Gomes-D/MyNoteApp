const {app, BrowserWindow, ipcMain} = require('electron')
const path = require('path')
const fs = require('fs/promises')

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 500,
        height: 400,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation:true,
            preload: path.join(__dirname, 'preload.js')
        }
    });
    mainWindow.title = "My note app"
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
};

app.whenReady().then(createWindow)