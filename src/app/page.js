//ISR

export default async function Home() {
  const res = await fetch('https://68fa0e72ef8b2e621e7e98ec.mockapi.io/api/books', {
    next: { revalidate: 1800 }
  })

  const data = await res.json()
  const books = <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {data?.map((book) => (
      <div key={book.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
        <h3 className="font-semibold mb-1 line-clamp-2">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">
          {book.category || 'Unknown category'}
        </p>
      </div>
    )).slice(0, 10)}
  </div>
  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4"> Book Library</h1>
        <p className="text-gray-600 text-lg">Track your reading journey and bla bla with us</p>
      </div>

      <div className="bg-blue-50 rounded-lg p-8 mb-12">
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600">1299</div>
            <div className="text-gray-600">Books Read</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-700">54376</div>
            <div className="text-gray-600">Currently Reading</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600">2300</div>
            <div className="text-gray-600">Want to Read</div>
          </div>
        </div>
      </div>
      <marquee className="text-2xl font-bold mb-8 text-red-500">Top Instructor of the year Eng. Nada, Thank You so much</marquee>

      <h2 className="text-2xl font-semibold mb-6">Top 10</h2>

      {books}
    </div>
  )
}