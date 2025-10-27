import Link from "next/link";



export default function NotFound() {
    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold  my-8">404 Page Not Found</h1>
            <Link href="/">Back to Home</Link>
        </div>
    );
}

