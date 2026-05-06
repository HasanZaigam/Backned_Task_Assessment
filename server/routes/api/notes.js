const express = require("express");
const router = express.Router();

let notes = [];

// Post request to add a note 
router.post("/", (req, res) => {
    const { title, content } = req.body;

    // Simple Validation
    if (!title || !content) {
        return res.status(400).json({ msg: "please provide title and content" });
    };

    const newNote = {
        id: Date.now(),
        title,
        content,
        date: new Date()
    };

    notes.push(newNote);
    // to show new post request note in console, when the api hits --
    console.log("New node is Added:-> ", newNote);


    res.json(newNote);
});

// Get_ALL request to get all notes
router.get("/", (req, res) => {
    console.log(`Get all notes(${notes.length}) found`);
    res.json(notes);
});

// GET BY ID Request to get a single note by id--
router.get("/:id", (req, res) => {
    const id = req.params.id;
    const note = notes.find(note => note.id == id);
    if (!note) {
        console.log(`Note with id ${id} not found`);
        return res.status(404).json({ msg: "Note not found" });
    }
    console.log(`Note with id ${id} found`, note);
    res.json(note);
});

//DELETE REQUEST
router.delete("/:id", (req, res) => {
    const id = req.params.id;
    const noteIndex = notes.findIndex(note => note.id == id);
    if (noteIndex === -1) {
        console.log(`note with id ${id} not found`);
        return res.status(404).json({ msg: "note not found" });
    }

    // Removes the note from the array-
    const deleteNote = notes.splice(noteIndex, 1);
    console.log(`note with id ${id} is deleted`, deleteNote);
    res.json({ msg: `note with id ${id} is deleted` });


});

// PUT Request to update a note by id
router.put("/:id", (req, res) => {
    const id = req.params.id;
    const noteIndex = notes.findIndex(note => note.id == id);
    if (noteIndex === -1) {
        console.log(`note with id ${id} not found`);
        return res.status(404).json({ msg: "note not found" });
    }

    // Updates the note in the array-
    const updateNote = notes[noteIndex];
    updateNote.title = req.body.title || updateNote.title;
    updateNote.content = req.body.content || updateNote.content;
    updateNote.date = new Date();
    console.log(`note with id ${id} is updated`, updateNote);
    res.json(updateNote);

});

module.exports = router;