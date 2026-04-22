// Select elements
const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("note-list");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Save notes to localStorage
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Render notes on screen
function renderNotes() {
    list.innerHTML = "";

    notes.forEach((note, index) => {
        const li = document.createElement("li");

        // Note text
        const span = document.createElement("span");
        span.textContent = note.text;
        if (note.completed) {
            span.style.textDecoration = "line-through";
        }

        // Toggle complete
        span.addEventListener("click", () => {
            notes[index].completed = !notes[index].completed;
            saveNotes();
            renderNotes();
        });

        // Delete button
        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.addEventListener("click", () => {
            notes.splice(index, 1);
            saveNotes();
            renderNotes();
        });

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
}

// Add new note
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    notes.push({
        text: text,
        completed: false
    });

    input.value = "";
    saveNotes();
    renderNotes();
});

// Initial render
renderNotes();





