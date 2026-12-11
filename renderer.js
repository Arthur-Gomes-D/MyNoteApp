const notesArea = document.getElementById("notesArea")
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
