import Note from "../models/notes.js" 
export async function getAllNotes(req, res) {
    // res.status(200).send("You just Fetched the notes");
    try{
        const notes = await Note.findx();
        res.status(200).json(notes)
    }catch(error){
        console.error("Error in getAllNotes",error);
        res.status(500).json({message:"Interal server error"})
    }
};

export function createNote(req, res) {
    res.status(201).json({ message: "Note created successfully!" });
};

export function updateNote(req, res) {
    res.status(200).json({ message: "Note updated successfully!" });
};

export function deleteNote(req, res) {
    res.status(200).json({ message: "Note deleted successfully!" });
};