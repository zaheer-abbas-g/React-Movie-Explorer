import {Link} from 'react-router-dom';

const MovieList = ({movies = []})=> { 
    return (
   <>
    {/* Movie Cards Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.length === 0 && ("No Record Found")}
      {/* Movie Card */}
      {
        movies.map((movie,index,val)=>(
          <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
              <img
                src={movie.Poster !== "N/A" ?movie.Poster: "https://fastly.picsum.photos/id/188/640/320.jpg?hmac=3XzB_ZHbi8aWUDM_6eqI4NMyTmw3BB3LGG5p6XCwP3k" }
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold break-words min-h-[3rem]">
                  {movie.Title}
                </h2>
                <p className="text-gray-400 text-sm">{movie.Year} • {movie.Type}</p>
              </div>

              <div className="pl-4 pb-4">
                 <Link
                  to={`/movie/${movie.imdbID}`}
                  className="inline-block bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg 
                            hover:bg-blue-700 transition duration-200"
                 >
                  Details
                </Link>             
              </div>
            </div>
          )) 
      }
      </div>
      
        </>
    );
}

export default MovieList;