import './App.css'
import { useState } from 'react';
import{BrowserRouter, Routes, Route} from 'react-router';
import { initialMovies } from './data/movies';
import Cartelera from './pages/Cartelera';
import MovieDetails from './pages/MovieDetails';
function App() {
  const[movies, setMovies]=useState(initialMovies);
  const deleteMovie=()=>setMovies(movies, filter(m =>m.id !==id);)

  return (
    
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<Cartelera movies={movies} onDelete={deleteMovie}/>}/>
      <Route path="/details" element={<MovieDetails/>}/>
     </Routes>
    </BrowserRouter>
  );
}

export default App
