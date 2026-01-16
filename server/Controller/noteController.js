const Note = require("../models/noteModel");

const handleCreateNotes = async (req, res) => {
    const { _id } = req.payload;
    if (req.body == undefined) {
        return res.status(400).json({ message: "Provides inputs" })
    }
    const { title, data } = req.body;
    if (!title || !data) {
        return res.status(400).json({ message: "For creating Data Are Required" })
    }
    try {
        await Note.insertOne({ title, data, userId: _id })
        return res.status(201).json({ message: "Notes Created Successfully" })
    } catch (error) {
        return res.status(400).json({ message: "server side error" })
    }
}
const handleGetnotes = async (req, res) => {
    const { _id } = req.payload;
    try {
        const notes = await Note.find({ userId: _id });
        return res.status(200).json({ notes })
    } catch (error) {
        return res.status(500).json({ message: "server side error" })
    }
}
const handleEditNotes = async (req, res) => {
    const { _id, title, data } = req.body;
    if (!title || !data || !_id) {
        return res.status(400).json({ message: "For Updating Data Are Required" })
    }
    try {
        const note = await Note.findOne({ _id });
        note.title = title;
        note.data = data;
        await note.save()
        return res.status(200).json({ status: true, message: "Notes got  updated" })
    } catch (error) {
        return res.status(500).json({ message: "server side error" })
    }
}
const handleDeleteNote = async (req, res) => {
    const { _id } = req.params
    if (!_id) {
        return res.status(400).json({ message: "For Deleting Data Are Required" })
    }
    try {
        await Note.deleteOne({ _id })
        return res.status(200).json({ status: true, message: "Notes Deleted Successfully " })
    } catch (error) {
        return res.status(500).json({ message: "server side error" })
    }
}
module.exports = { handleCreateNotes, handleGetnotes, handleEditNotes, handleDeleteNote }

