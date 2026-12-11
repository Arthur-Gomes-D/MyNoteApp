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
        let liNote = document.createElement('li')
        liNote.textContent = note.name
        liNote.addEventListener('click', async () => {
            let content = await window.notesAPI.openFile(note.name)
            document.title = `Editing ${note.name}`
            noteTextArea.value = content
            changeScreen()
        })
        notesArea.appendChild(liNote)
    }
}
loadNotes()

newNotebtn.addEventListener('click', () => {
    newFileNameForm.style.display = "inline"
    newNotebtn.style.display = "none"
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

document.getElementById("returnbtn").addEventListener('click', () => {
    changeScreen()
    noteTextArea.value = ""
    document.title = "My notes"
})