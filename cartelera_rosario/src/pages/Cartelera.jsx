import React from 'react';
import React, { useState } from 'react';
import MovieCard from '../components/MovieCard';

const Cartelera=(movies,onDelete)=> {
  
    const[movieToDelete, setMovieToDelete]= useState(null);
  
    return (
    <div className='cartelera-container'>
      <h2>Peliculas en Rosario</h2>
      <div className='movies-grid'>
        {
            movies.map((movie)=>
            <MovieCard key={movie.id} movie={movie} onOpenModal={()=> setMovieToDelete(movie.id)} />)
        }

      </div>
    </div>
  );
};
export default Cartelera;