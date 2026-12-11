const notesArea = document.getElementById("notesArea")
const newNotebtn = document.getElementById("newNotebtn")
const newFileNameForm = document.getElementById("newFileNameForm")
const cancelCreateFilebtn = document.getElementById("cancelCreateFilebtn")
const filenameInput = document.getElementById("filenameInput")
const saveNameNewbtn = document.getElementById("saveNameNewbtn")
async function loadNotes() {
    const notes = await window.notesAPI.loadNotes()
    notesArea.replaceChildren()
    for (const note of notes) {
        let liNote = document.createElement('li')
        liNote.textContent = note.name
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