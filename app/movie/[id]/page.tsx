import Link from "next/link";

export default async function MovieDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

const response = await fetch(
  `https://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&i=${id}`,
  {
    cache: "no-store",
  }
);

  const movie = await response.json();

  const error = movie.Response === "False"
    ? movie.Error
    : "";

  if (error) {
  return (
    <main className="min-h-screen bg-gray-600 text-white flex flex-col items-center justify-center">

      <h1 className="text-3xl text-red-400 font-bold">
        {error}
      </h1>

      <Link
        href="/"
        className="mt-6 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        ← Back
      </Link>

    </main>
  );
}

  // 👇 Phir normal return
  return (
    <main className="min-h-screen bg-gray-600 text-white p-10">

      <div className="max-w-xl mx-auto">

        <Link
          href="/"
          className="inline-block mb-5 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Back
        </Link>

        <div className="bg-gray-800 p-6 rounded-lg">

          <img
              src={
    movie.Poster !== "N/A"
      ? movie.Poster
      : "/no-image.png"
  }
            alt={movie.Title}
            className="w-full rounded-lg"
          />

          <h1 className="text-3xl font-bold mt-5">
            {movie.Title}
          </h1>

          <p className="mt-3">
            {movie.Plot}
          </p>

          <p className="mt-3">
            Release Date: {movie.Released}
          </p>

          <p>
            Rating: {movie.imdbRating}
          </p>

        </div>

      </div>

    </main>
  );
}