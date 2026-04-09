import MovieCard from "../components/MovieCard";
import { useNavigate } from "react-router";
import MovieDetails from "./MovieDetails";

const Cartelera = ({ movies, onDelete, onSelect }) => {
  const [movieToDelete, setMovieToDelete] = useState(null);
  const navigate = useNavigate();

  const confirmDelete = () => {
    onDelete(movieToDelete);
    setMovieToDelete(null); //cierro el modal
  };

  const handleViewDetails = (movie) => {
    onselect(movie);
    navigate('/details');
  }
  return (
    <div className="cartelera-container">
      <h2>Peliculas en Rosario</h2>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onOpenModal={() => setMovieToDelete(movie.id)}
            onViewDetail={() => handleViewDetails(movie)}
          />
        ))}

        {movieToDelete && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>¿Estas seguro de eliminar la pelicula?</h3>
              <div className="modal-actions">
                <button className="btn-confirm" onClick={confirmDelete}>
                  SI
                </button>
                <button
                  className="btn-cancel"
                  onClick={() => setMovieToDelete(null)}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cartelera;
