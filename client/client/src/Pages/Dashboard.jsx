import { useState, useEffect } from "react";
import { toast } from 'react-hot-toast'
import axios from "axios"
import { useNavigate } from "react-router-dom";
export default function Notes() {
    const [isEditing, setIsEditing] = useState(false);
    const [notes, setNotes] = useState([])
    const [editNote, setEditNote] = useState({});
    const navigate = useNavigate()
    async function fetchNotes() {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get("http://localhost:8000/api/v1/note", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            // console.log(res.data)
            setNotes(res?.data?.notes)
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
            // console.log(error?.response)
        }
    }
    useEffect(() => {
        fetchNotes()
    }, [])
    // console.log(notes)
    function handleEdit(note) {
        // console.log(note)
        setEditNote(note)
        setIsEditing(true)
    }

    async function handleSave() {
        const token = localStorage.getItem("token")
        try {
            const res = await axios.patch("http://localhost:8000/api/v1/note/editNote", { ...editNote }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success(res?.data?.message)
            setIsEditing(false);
            fetchNotes();
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
        }
    };

    async function handleDelete(note) {
        const token = localStorage.getItem("token")
        try {
            const res = await axios.delete(`http://localhost:8000/api/v1/note/deleteNote/${note._id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            toast.success(res?.data?.message)
            fetchNotes()
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
        }
    }

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <h2 className="text-3xl font-bold mb-6">Notes</h2>


            {/* VIEW MODE */}
            {
                !isEditing && <>
                    {/* Desktop Header */}
                    <div className="hidden md:grid grid-cols-12 bg-gray-100 p-3 rounded font-semibold mb-2">
                        <div className="col-span-3">Title</div>
                        <div className="col-span-7">Notes</div>
                        <div className="col-span-2 text-center">Actions</div>
                    </div>
                    {/* Desktop Row */}
                    {notes.length != 0 ? notes.map((note, index) => {
                        return <div key={index} className="hidden md:grid grid-cols-12 gap-4 bg-white p-4 rounded shadow mb-2">
                            <div className="col-span-3 font-medium">{note.title}</div>

                            <div className="col-span-7 text-gray-700">
                                {note.data}
                            </div>

                            <div className="col-span-2 flex gap-3 justify-center">
                                <button
                                    onClick={() => handleEdit(note)}
                                    className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(note)}
                                    className="bg-red-600 text-white px-4 py-1 rounded text-sm hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    }) : <div className="max-w-6xl mx-auto px-4">
                        {/* DESKTOP EMPTY STATE */}
                        <div className="hidden md:flex flex-col items-center justify-center bg-white border border-dashed border-gray-300 rounded-lg py-20 text-center">
                            <h3 className="text-2xl font-semibold text-gray-800">
                                No Notes Available
                            </h3>
                            <p className="text-gray-500 mt-2 max-w-md">
                                You haven’t created any notes yet. Start by creating your first note.
                            </p>
                            <button onClick={() => navigate("/create-notes")} className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                                Go to Create Notes
                            </button>
                        </div>
                    </div>
                    }

                    {/* Mobile Card */}
                    {
                        notes.length != 0 ? notes.map((note, index) => {
                            return <div key={index} className="md:hidden bg-white p-4 rounded shadow space-y-4 mb-2">
                                <div>
                                    <p className="text-xs font-semibold text-gray-500">Title</p>
                                    <p className="text-lg font-semibold">{note.title}</p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-500">Notes</p>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {note.data}
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleEdit(note)}
                                        className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(note)}
                                        className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        }) : <div className="max-w-6xl mx-auto px-4">

                            {/* MOBILE EMPTY STATE */}
                            <div className="md:hidden bg-white rounded-lg shadow p-6 text-center mt-6">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    No Notes Yet
                                </h3>
                                <p className="text-gray-500 text-sm mt-1">
                                    Create your first note to get started.
                                </p>
                                <button onClick={() => navigate("/create-notes")} className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                                    Go to Create Notes
                                </button>
                            </div>
                        </div>

                    }
                </>
            }


            {/* EDIT FORM */}
            {isEditing && (
                <div className="bg-gray-50 p-6 rounded shadow mt-4 max-w-3xl">
                    <h3 className="text-xl font-semibold mb-4">Edit Note</h3>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                            type="text"
                            value={editNote.title}
                            onChange={(e) =>
                                setEditNote({ ...editNote, title: e.target.value })
                            }
                            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-1">Notes</label>
                        <textarea
                            rows="4"
                            value={editNote.data}
                            onChange={(e) =>
                                setEditNote({ ...editNote, data: e.target.value })
                            }
                            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={handleSave}
                            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                        >
                            Save
                        </button>
                        <button
                            onClick={(e) => { e.preventDefault(), setIsEditing(false) }}
                            className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
