//ssg default

import { Big_Shoulders } from 'next/font/google'

const aboutFont = Big_Shoulders(
    {
        subsets: ['cyrillic'],
        weight: ['700']
    }
)


export const metadata = {
    title: 'About',
    description: 'A library app that allows you to manage your books.',

}

export default function Home() {
    return (
        <div className={aboutFont.className}>
            <div className=" text-center mt-10">
                <h1 className="text-3xl font-bold underline m-4">About Page</h1>
                <p>
                    A library app that allows you to manage your books.
                </p>
                <p>
                    bla bla to show font
                </p>
                <p>
                    another bla bla line but longer than the prev one, still not long enough, but its ok
                </p>
            </div>
        </div>
    );
}
