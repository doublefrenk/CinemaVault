/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useReducer } from 'react';
import { FILM_OMDB_ACTIONS, filmOmdbReducer, initialFilmOmdbState } from '../store/filmOmdbReducer';
import ShowFilmDetailModal from './ShowFilmDetailModal';

const KEY = import.meta.env.VITE_OMDB_API_KEY;


export default function FilmsOmdb({filmsOmdb, onAddOmbdFilm}) {
  const [filmOmdbState, filmOmdbDispatch] = useReducer(filmOmdbReducer, initialFilmOmdbState);
  
  const {
        Title: title,
        Year: year,
        Poster: poster,
        Runtime: runtime,
        imdbRating,
        Plot: plot,
        Released: released,
        Director: director,
        Actors: actors,
        Genre: genre
    } = filmsOmdb;

  useEffect(() => {
    if (filmOmdbState.selectedFilm) {
      showOmdbFilm(filmsOmdb.imdbID);
    }
  }, [filmOmdbState.selectedFilm]);

  const showOmdbFilm = async (selectedId) => {
    try {
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.CLEAR_ERROR});
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_MODAL_OPEN, payload: true});
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_LOADING, payload:true})
      
      const res = await fetch(`https://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`)
      const data = await res.json()
      console.log('data', data);
      if (data.Response === 'False') {
        throw new Error(data.Error);
      }
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_FILM_DETAIL, payload: {
        id: data.imdbID,
        title: data.Title,
        year: data.Year,
        poster: data.Poster,
        runtime: data.Runtime,
        imdbRating: data.imdbRating,
        plot: data.Plot,
        released: data.Released,
        director: data.Director,
        actors: data.Actors,
        genre: data.Genre
      }});     
    } catch (error) {
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_ERROR, payload: error.message});
      console.error('Fetch error:', error);
    }finally {
      filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_LOADING, payload: false});
    }
  }
  

  return(
    <>
    <tr className="hover:bg-gray-50" onClick={() => filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_SELECTED_FILM, payload: true})}>
    <td className="px-6 py-4 whitespace-nowrap">
      <img src={filmsOmdb.Poster} alt={`${filmsOmdb.Title} poster`} className="w-16 h-20 object-cover rounded shadow-sm"/>
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <div>{filmsOmdb.Title}</div>
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <div>{filmsOmdb.Year}</div>
    </td>
   </tr>


   {filmOmdbState.selectedFilm &&<ShowFilmDetailModal 
           filmDetail={filmOmdbState.filmDetail}
           isOpen={filmOmdbState.isShowModalOpen}
           onClose={() => {
             filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_MODAL_OPEN, payload: false});
             filmOmdbDispatch({type: FILM_OMDB_ACTIONS.SET_SELECTED_FILM, payload: false});
           }}
           onSave={onAddOmbdFilm}
           isLoading={filmOmdbState.isLoading}
           selectedFilm={filmOmdbState.selectedFilm}
         />}
    </>
   
  )
}