"use client";
import React, { useEffect, useState } from "react";

export default function BookDetails() {
    const [feedback, setFeedback] = useState([]);

    // Load feedbacks from API
    useEffect(() => {
        fetch("/api/feedback")
            .then((res) => res.json())
            .then((data) => setFeedback(data))
            .catch((err) => console.error("Error loading feedbacks:", err));
    }, []);

    return (
        <div className="flex flex-col gap-4 mt-10 text-center">
            <h1 className="text-xl font-bold">Feedbacks</h1>
            {feedback.length > 0 ? (
                feedback.map((fb) => (
                    <div key={fb.id} className="border p-2 rounded shadow">
                        <p><strong>Title:</strong> {fb.title}</p>
                        <p><strong>content:</strong> {fb.content}</p>
                        <p><strong>Book ID:</strong> {fb.bookId}</p>
                    </div>
                ))
            ) : (
                <p>No feedbacks found.</p>
            )}
        </div>
    );
}
