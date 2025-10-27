"use client";
import React, { useState, useEffect } from "react";

export default function Feedback({ bookId }) {
    const [feedback, setFeedback] = useState([]);
    const [newFeedback, setNewFeedback] = useState({ title: "", content: "" });

    // Load feedbacks when page loads
    useEffect(() => {
        fetch(`/api/feedback?bookId=${bookId}`)
            .then((res) => res.json())
            .then((data) => setFeedback(data));
    }, [bookId]);

    // Delete feedback
    const handleDelete = async (id) => {
        await fetch(`/api/feedback/${id}`, {
            method: "DELETE",
        });

        // Remove from UI immediately
        setFeedback(feedback.filter((fb) => fb.id !== id));
    };

    // Add new feedback
    const handlePost = async (e) => {
        e.preventDefault(); // Prevent page reload

        const res = await fetch(`/api/feedback`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...newFeedback, bookId }),
        });

        const data = await res.json();
        setFeedback(data); // Update list with new data
        setNewFeedback({ title: "", content: "" }); // Clear form
    };

    return (
        <div>
            <div className="bg-gray-100 p-5 mt-8">
                <p>Enter your feedback</p>
                {/* Add New Feedback */}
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
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                        Add Feedback
                    </button>
                </form>
            </div>
            <div className=" mt-2 p-5 ">
                <h1 className="text-lg font-bold mb-3">Feedbacks:</h1>

                {feedback.length > 0 ? (
                    feedback.map((fb) => (
                        <div key={fb.id} className="p-2 my-2 border-b">
                            <h2 className="font-semibold">{fb.title}</h2>
                            <p>{fb.content}</p>
                            <button
                                onClick={() => handleDelete(fb.id)}
                                className="text-red-600 text-sm mt-2 bg-red-200 p-2 rounded-2xl"
                            >
                                Delete
                            </button>
                        </div>
                    ))
                ) : (
                    <p>No feedback for this book</p>
                )}
            </div>

        </div>
    );
}
