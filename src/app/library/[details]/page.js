
import React from "react";
import Feedback from "../../../components/feeback";

export async function generateMetadata({ params }) {
    const { details } = await params;
    const book = await fetch(`https://68fa0e72ef8b2e621e7e98ec.mockapi.io/api/books/${details}`)
        .then((res) => res.json());
    return {

        title: `${book.title}`,
        description: `Details for the book: ${book.title} by ${book.author}`,
    };
}
export default async function bookDetails({ params }) {
    const { details } = await params
    const book = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${details}`, {
        next: { revalidate: 3600 },
    })
        .then((res) => res.json());
    

    return (
        <>
            <div className="flex flex-col gap-4  mt-10 text-center">
                <h1>Book Title: {book.title}</h1>
                <p>Book Author: {book.author}</p>
                <p>Book Category: {book.category}</p>
            </div>
            <Feedback bookId={details}/>
        </>
    );
}

