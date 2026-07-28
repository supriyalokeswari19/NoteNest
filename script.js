let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

const title = document.getElementById("title");
const content = document.getElementById("content");
const category = document.getElementById("category");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const charCount = document.getElementById("charCount");

const totalNotes = document.getElementById("totalNotes");
const pinnedNotes = document.getElementById("pinnedNotes");
const totalCategories = document.getElementById("totalCategories");
const emptyState = document.getElementById("emptyState");

// Character Counter
content.addEventListener("input", () => {
    charCount.innerText = `${content.value.length} Characters`;
});

// Save Note
saveBtn.addEventListener("click", saveNote);

function saveNote() {

    if (title.value.trim() === "" || content.value.trim() === "") {
        alert("Please enter title and content.");
        return;
    }

    const note = {
        title: title.value,
        content: content.value,
        category: category.value,
        pinned: false,
        date: new Date().toLocaleString()
    };

    if (editIndex === -1) {
        notes.unshift(note);
    } else {
        note.pinned = notes[editIndex].pinned;
        notes[editIndex] = note;
        editIndex = -1;
        saveBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Note';
    }

    saveLocal();
    clearForm();
    displayNotes();
}

// Display Notes
function displayNotes(filtered = notes) {

    notesContainer.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    filtered.sort((a, b) => b.pinned - a.pinned);

    filtered.forEach((note, index) => {

        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `

            <h3>${note.title}</h3>

            <p>${note.content}</p>

            <div class="note-footer">

                <span class="category">
                    ${note.category}
                </span>

                <div class="actions">

                    <i class="fa-solid fa-thumbtack"
                       onclick="togglePin(${index})"></i>

                    <i class="fa-solid fa-pen"
                       onclick="editNote(${index})"></i>

                    <i class="fa-solid fa-trash"
                       onclick="deleteNote(${index})"></i>

                </div>

            </div>

            <div class="date">
                ${note.date}
            </div>

        `;

        if (note.pinned) {
            card.style.borderLeft = "6px solid orange";
        }

        notesContainer.appendChild(card);

    });

    updateDashboard();
}

// Delete
function deleteNote(index) {

    if (confirm("Delete this note?")) {

        notes.splice(index, 1);

        saveLocal();

        displayNotes();

    }

}

// Edit
function editNote(index) {

    title.value = notes[index].title;
    content.value = notes[index].content;
    category.value = notes[index].category;

    charCount.innerText = `${content.value.length} Characters`;

    editIndex = index;

    saveBtn.innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Update Note';

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Pin
function togglePin(index) {

    notes[index].pinned = !notes[index].pinned;

    saveLocal();

    displayNotes();

}

// Search
searchInput.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const filtered = notes.filter(note =>

        note.title.toLowerCase().includes(keyword) ||

        note.content.toLowerCase().includes(keyword) ||

        note.category.toLowerCase().includes(keyword)

    );

    displayNotes(filtered);

});

// Dashboard
function updateDashboard() {

    totalNotes.innerText = notes.length;

    pinnedNotes.innerText =
        notes.filter(n => n.pinned).length;

    const categories =
        [...new Set(notes.map(n => n.category))];

    totalCategories.innerText =
        categories.length;

}

// Local Storage
function saveLocal() {

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

}

// Clear Form
function clearForm() {

    title.value = "";

    content.value = "";

    category.selectedIndex = 0;

    charCount.innerText = "0 Characters";

}

// Initial Load
displayNotes();