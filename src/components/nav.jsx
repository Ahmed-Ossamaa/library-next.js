import Link from "next/link";


export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 ">
            <div className="flex items-center justify-between">
                <div className="flex gap-6">
                    <Link href="/" className="hover:underline">Home</Link>
                    <Link href="/about" className="hover:underline">About</Link>
                    <Link href="/library" className="hover:underline">Library</Link>
                    <Link href="/profile/1" className="hover:underline">Profile</Link>
                </div>
                <div className=" me-5">
                    <Link href="/login" className="hover:underline">Login</Link>
                </div>
            </div>


        </nav>
    );
}
