const express = require("express");
const { handleCreateNotes, handleGetnotes, handleEditNotes, handleDeleteNote } = require("../Controller/noteController");
const { verifyToken } = require("../middleWares/verifyToken");

const noteRouter = express.Router();

noteRouter.post("/create", verifyToken, handleCreateNotes)
noteRouter.get("/", verifyToken, handleGetnotes);
noteRouter.patch("/editNote", verifyToken, handleEditNotes)
noteRouter.delete("/deleteNote/:_id", verifyToken, handleDeleteNote)

module.exports = noteRouter;