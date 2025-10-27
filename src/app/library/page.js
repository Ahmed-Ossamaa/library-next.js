//ISR
import Image from "next/image";
import Link from "next/link";


export const metadata = {
    title: 'Library',
    description: 'Book Library',
}


export default async function LibraryPage() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, {
       next: { revalidate: 3600 }
    });
    const books = await res.json();

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Book Library</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {books.map((book) => (
                    <div key={book.id} className="border rounded-lg p-4">
                        <Link href={`/library/${book.id}`} >
                            <Image
                                src={book.cover}
                                alt={book.title}
                                width={100}
                                height={100}
                                className="w-full h-48 object-cover mb-4"
                            />
                        </Link>
                        <h2 className="font-semibold">{book.title}</h2>
                        <p className="text-sm text-gray-500">{book.category}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
