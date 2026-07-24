
import Link from "next/link";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {

  const { search = "" } = await searchParams;
 let movies: any[] = [];
  let error = "";

  if (search) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&s=${search}`
  );

  const data = await response.json();

   movies = data.Search || [];

 error = data.Response === "False" ? data.Error : "";
  }
  return (
    <main className="min-h-screen bg-gray-600 text-white">
      <div className="max-w-5xl mx-auto px-6 py-10">

        <h1 className="text-5xl font-bold text-center mb-4">
          Movie Explorer
        </h1>
        <h2 className="text-2xl font-bold text-center text-green-600"> Welcome to Movie Explorer... <br />
          please search your Favourite movie in search bar.</h2>

   <form method="GET" className="mt-8 flex gap-4">

  <input
    type="text"
    name="search"
    defaultValue={search}
    placeholder="Search Movie..."
    className="flex-1 p-3 rounded-lg border border-gray-500 bg-gray-800 outline-none"
  />

  <button
    type="submit"
    className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
  >
    Search
  </button>

</form>

        {error && (
          <p className="text-center mt-5 text-red-400">
            {error}
          </p>
        )}
{movies.length > 0 && (

  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

    {movies.map((movie: any) => (

      <Link
        key={movie.imdbID}
        href={`/movie/${movie.imdbID}`}
      >

        <div className="bg-gray-800 p-5 rounded-lg cursor-pointer hover:bg-gray-700">

          <h2 className="text-xl font-bold">
            {movie.Title}
          </h2>

          <p>
            {movie.Year}
          </p>

        </div>

      </Link>

    ))}

  </div>

)}
      </div>
    </main>
  );
}