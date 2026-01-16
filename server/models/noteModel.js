const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    data: { type: String, required: true },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
})

const Note = mongoose.model("note", noteSchema)

module.exports = Note;