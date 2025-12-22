import React from 'react'
import MovieList from "./MovieList";
import {useState,useEffect} from 'react';


function Home({searchQuery}) {
const [movies, setMovies] = useState([]);

const fetchMovies = async  (searchQuery)=> {
  const res =  await fetch(`http://www.omdbapi.com/?apikey=29c90371&s=${searchQuery}`);
  const data =  await res.json();
  console.log(data);
  setMovies(data.Search || []);
}

  useEffect(()=> {
    fetchMovies(searchQuery);  
  },[searchQuery])

  return (
      <>
          <section className="pt-10 bg-yellow-to-b from-blue-700 to-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-5">
              {/* Heading */}
              <h1 className="text-4xl text-indigo-900 font-bold text-center mb-5">
                Discover Movies You’ll Love
              </h1>
              <p  className="text-indigo-900 font-bold text-center mb-4">Search results for: {searchQuery}</p>
              <MovieList   movies={movies}/>
            </div>
          </section>
      </>
)
}
export default Home;