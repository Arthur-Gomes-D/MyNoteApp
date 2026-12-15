const notesArea = document.getElementById("notesArea")
const newNotebtn = document.getElementById("newNotebtn")
const newFileNameForm = document.getElementById("newFileNameForm")
const cancelCreateFilebtn = document.getElementById("cancelCreateFilebtn")
const filenameInput = document.getElementById("filenameInput")
const saveNameNewbtn = document.getElementById("saveNameNewbtn")
const notesScreen = document.getElementById("notesScreen")
const noteContentScreen = document.getElementById("noteContentScreen")
const noteTextArea = document.getElementById("noteTextArea")
const noteNameSpan = document.getElementById("noteNameSpan")

let beingEddited = ""
let loadedText = ""
function changeScreen() {
    if (notesScreen.style.display == "block") {
        notesScreen.style.display = "none"
        noteContentScreen.style.display = "block"
    } else {
        notesScreen.style.display = "block"
        noteContentScreen.style.display = "none"
    }
}

async function loadNotes() {
    const notes = await window.notesAPI.loadNotes()
    notesArea.replaceChildren()
    for (const note of notes) {
        let divNote = document.createElement('div')
        divNote.classList.add("divNote")
        let noteText = document.createElement('div')
        noteText.classList.add("noteText")
        let divNoteName = document.createElement('p')
        divNoteName.classList.add("divNoteName")
        divNoteName.textContent = note.name
        let deletebtn = document.createElement('button')
        deletebtn.textContent = "Delete"

        noteText.addEventListener('click', async () => {
            let content = await window.notesAPI.openFile(note.name)
            document.title = `Editing ${note.name}`
            noteTextArea.value = content
            loadedText = content
            beingEddited = note.name
            changeScreen()
            noteTextArea.focus()
        })
        deletebtn.addEventListener('click', async () => {
            await window.notesAPI.deleteNote(note.name)
            divNote.remove()
        })

        notesArea.appendChild(divNote)
        divNote.appendChild(noteText)
        noteText.appendChild(divNoteName)
        divNote.appendChild(deletebtn)
    }
}
loadNotes()

newNotebtn.addEventListener('click', () => {
    newFileNameForm.style.display = "inline"
    newNotebtn.style.display = "none"
    filenameInput.focus()
})
cancelCreateFilebtn.addEventListener('click', () => {
    newFileNameForm.style.display = "none"
    newNotebtn.style.display = "inline"
    filenameInput.value = ""
})
newFileNameForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    await window.notesAPI.createFile(filenameInput.value)
    loadNotes()
    newFileNameForm.style.display = "none"
    newNotebtn.style.display = "inline"
    filenameInput.value = ""
})

document.getElementById("returnbtn").addEventListener('click', async () => {
    let differ = await window.notesAPI.returnMainScreen(beingEddited, noteTextArea.value)
    if (!differ) {
        changeScreen()
        noteTextArea.value = ""
        document.title = "My notes"
    } else {
        window.notesAPI.saveNote(beingEddited, noteTextArea.value)
        changeScreen()
        noteTextArea.value = ""
        document.title = "My notes"
    }
})
document.getElementById("savebtn").addEventListener('click', () => {
    window.notesAPI.saveNote(beingEddited, noteTextArea.value)
    changeScreen()
    noteTextArea.value = ""
    document.title = "My notes"
})
noteTextArea.addEventListener('input', () => {
    if (noteTextArea.value != loadedText) {
        document.title = `Editing ${beingEddited}*`
    } else {
        document.title = `Editing ${beingEddited}`
    }
})
noteTextArea.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === 's') {
        window.notesAPI.saveNote(beingEddited, noteTextArea.value)
        loadedText = noteTextArea.value
        document.title = `Editing ${beingEddited}`
    }
})
window.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === 't') {
        newFileNameForm.style.display = "inline"
        newNotebtn.style.display = "none"
        filenameInput.focus()
    }
})