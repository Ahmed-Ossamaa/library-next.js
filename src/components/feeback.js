"use client";
import React, { useState, useEffect } from "react";

export default function Feedback({ bookId }) {
    const [feedback, setFeedback] = useState([]);
    const [newFeedback, setNewFeedback] = useState({ title: "", content: "" });
    const [editingId, setEditingId] = useState(null); 
    const [editFeedback, setEditFeedback] = useState({ title: "", content: "" });

    // Load feedbacks
    useEffect(() => {
        fetch(`/api/feedback?bookId=${bookId}`)
            .then((res) => res.json())
            .then((data) => setFeedback(data));
    }, [bookId]);

    // Delete feedback
    const handleDelete = async (id) => {
        await fetch(`/api/feedback/${id}`, { method: "DELETE" });
        setFeedback(feedback.filter((fb) => fb.id !== id));
    };

    // Add feedback
    const handlePost = async (e) => {
        e.preventDefault();
        const res = await fetch(`/api/feedback`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...newFeedback, bookId }),
        });
        const data = await res.json();
        setFeedback(data);
        setNewFeedback({ title: "", content: "" });
    };

    // edit
    const handleEditStart = (fb) => {
        setEditingId(fb.id);
        setEditFeedback({ title: fb.title, content: fb.content });
    };

    // Save edited fb
const handleEditSave = async (id) => {
    const res = await fetch(`/api/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFeedback),
    });
    const updatedFeedback = await res.json();
    setFeedback((prev) =>
        prev.map((fb) => (fb.id === id ? updatedFeedback : fb))
    );

    setEditingId(null);
};



    return (
        <div>
            {/* Add Feedback */}
            <div className="bg-gray-100 p-5 mt-8">
                <p>Enter your feedback</p>
                <form onSubmit={handlePost} className="mt-5">
                    <input
                        type="text"
                        placeholder="Title"
                        value={newFeedback.title}
                        onChange={(e) =>
                            setNewFeedback({ ...newFeedback, title: e.target.value })
                        }
                        className="border p-2 mb-2 w-full"
                        required
                    />
                    <textarea
                        placeholder="Content"
                        value={newFeedback.content}
                        onChange={(e) =>
                            setNewFeedback({ ...newFeedback, content: e.target.value })
                        }
                        className="border p-2 mb-2 w-full"
                        required
                    ></textarea>
                    <button className="bg-blue-500 text-white px-3 py-1 rounded">
                        Add Feedback
                    </button>
                </form>
            </div>

            {/* Feedbacks*/}
            <div className="mt-2 p-5">
                <h1 className="text-lg font-bold mb-3">Feedbacks:</h1>
                {feedback.length > 0 ? (
                    feedback.map((fb) => (
                        <div key={fb.id} className="p-2 my-2 border-b">
                            {editingId === fb.id ? (
                                <>
                                    <input
                                        className="border p-2 w-full mb-2"
                                        value={editFeedback.title}
                                        onChange={(e) =>
                                            setEditFeedback({ ...editFeedback, title: e.target.value })
                                        }
                                    />
                                    <textarea
                                        className="border p-2 w-full"
                                        value={editFeedback.content}
                                        onChange={(e) =>
                                            setEditFeedback({ ...editFeedback, content: e.target.value })
                                        }
                                    />
                                    <button
                                        onClick={() => handleEditSave(fb.id)}
                                        className="bg-green-500 text-white px-3 py-1 rounded mt-2"
                                    >
                                        Save
                                    </button>
                                </>
                            ) : (
                                <>
                                    <h2 className="font-semibold">{fb.title}</h2>
                                    <p>{fb.content}</p>
                                    <button
                                        onClick={() => handleEditStart(fb)}
                                        className="text-blue-600 text-sm mr-4"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(fb.id)}
                                        className="text-red-600 text-sm"
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No feedback for this book</p>
                )}
            </div>
        </div>
    );
}
