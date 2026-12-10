const notesArea = document.getElementById("notesArea")
async function loadNotes() {
    const notes = await window.loadNotes()
    console.log(notes);
}
loadNotes()