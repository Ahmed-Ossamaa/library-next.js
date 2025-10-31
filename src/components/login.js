'use client';
import { useState, useEffect } from 'react';
import { authClient } from '@/lib/auth-client';
import Image from 'next/image';

export default function LoginPage() {
    const [user, setUser] = useState  (null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const currentUser = (await authClient.getSession()).data?.user;
            setUser(currentUser);
            console.log(`user: ${JSON.stringify(currentUser)}`);
            setLoading(false);
        };
        fetchUser();
    }, []);

    const handleSignIn = async () => {
        try {
            await authClient.signIn.social({
                provider: 'github',
                callbackURL: 'http://localhost:3000/library',
            });
            
        } catch (err) {
            console.error('Sign-in failed:', err);
        }
    };

    const handleSignOut = async () => {
        await authClient.signOut();
        setUser(null);
    };

    if (loading) return <div className="flex items-center justify-center h-screen text-lg">Loading...</div>;

    return (
        <div className="flex items-center justify-center h-screen bg-gray-50">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm text-center">
                {user ? (
                    <>
                        {user.image && (
                            <Image
                                src={user.image}
                                alt="avatar"
                                width={80}
                                height={80}
                                className="rounded-full border border-gray-200 mx-auto"
                            />
                        )}
                        <h2 className="text-xl font-semibold mt-4">{user.name}</h2>
                        <p className="text-gray-500 text-sm">{user.email}</p>
                        <button
                            onClick={handleSignOut}
                            className="mt-6 bg-red-500 hover:bg-red-600 text-white font-medium py-2 w-full rounded-lg"
                        >
                            Sign Out
                        </button>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-bold mb-6">Sign in</h1>
                        <button
                            onClick={handleSignIn}
                            className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg"
                        >
                            <Image src="/github-mark-white.svg" alt="GitHub" width={20} height={20} />
                            Sign in with GitHub
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
