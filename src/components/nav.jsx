import Link from "next/link";


export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex gap-6">
            <Link href="/" className="hover:text-gray-300">Home</Link>
            <Link href="/about" className="hover:text-gray-300">About</Link>
            <Link href="/library" className="hover:text-gray-300">Library</Link>
            <Link href="/profile/1">Profile</Link>
        </nav>
    );
}
