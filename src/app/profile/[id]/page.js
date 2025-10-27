//ssr
import Image from "next/image"

export async function generateMetadata({ params }) {
    const {id} = await params;
    const user =await fetch(`${process.env.NEXT_PUBLIC_API_USERS}/${id}`)
    .then((res) => res.json());
    return {
        
        title: `${user.firstName} ${user.lastName}`,
        description: `Details for the book: ${user.firstName}${user.lastName}`,
    };
}

export default async function Profile({params}) {
    const {id} = await params
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_USERS}/${id}` , {
        cache: 'no-store', // just to use ssr as requested in the task (i think csr is better)
    })

    const user = await res.json()

    return (
        <div className="min-h-screen  bg-linear-to-br from-gray-800 via-gray-600 to-gray-800 ">
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-8 text-white">Profile Page</h1>
            
            <div className="rounded-lg shadow p-6 bg-gray-100">
                <div className="flex items-center gap-4 mb-6">
                    <Image 
                        src={user.image} 
                        alt={user.firstName}
                        width={100}
                        height={100}
                        className=" rounded-full"
                    />
                    <div>
                        <h2 className="text-2xl font-semibold">
                            {user.firstName} {user.lastName}
                        </h2>
                        <p className="text-gray-600">{user.email}</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <span className="text-gray-600">Age: </span>
                        <span>{user.age}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Phone: </span>
                        <span >{user.phone}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Address: </span>
                        <span className="font-medium">
                            {user?.address?.city}, {user?.address?.state}
                        </span>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}

