/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-undef */
import { useEffect, useReducer, useRef, useState } from 'react';
import './App.css';
import Error from './components/Error';
import FilmForm from './components/FilmForm';
import FilmList from './components/FilmList';
import FilmListOmdb from './components/FilmListOmdb';
import Loading from './components/Loading';
import { FilmContext } from './context/FilmContext';
import { FILM_ACTIONS, filmReducer, initialState } from './store/filmReducer';
import { initialPanelState, PANEL_ACTIONS, panelReducer } from './store/panelReducer';

const KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  // const initialMovies = [
  //   {
  //     id: 1,
  //     title: "The Shawshank Redemption",
  //     director: "Frank Darabont",
  //     year: 1994,
  //     genre: "Drama",
  //     duration: 142,
  //     plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  //   },
  //   {
  //     id: 2,
  //     title: "The Godfather",
  //     director: "Francis Ford Coppola",
  //     year: 1972,
  //     genre: "Crime",
  //     duration: 175,
  //     plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
  //   },
  //   {
  //     id: 3,
  //     title: "Pulp Fiction",
  //     director: "Quentin Tarantino",
  //     year: 1994,
  //     genre: "Crime",
  //     duration: 154,
  //     plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  //   },
  //   {
  //     id: 4,
  //     title: "Inception",
  //     director: "Christopher Nolan",
  //     year: 2010,
  //     genre: "Sci-Fi",
  //     duration: 148,
  //     plot: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  //   },
  //   {
  //     id: 5,
  //     title: "The Dark Knight",
  //     director: "Christopher Nolan",
  //     year: 2008,
  //     genre: "Action",
  //     duration: 152,
  //     plot: "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological tests."
  //   },
  //   {
  //     id: 6,
  //     title: "Interstellar",
  //     director: "Christopher Nolan",
  //     year: 2014,
  //     genre: "Sci-Fi",
  //     duration: 169,
  //     plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  //   },
  //   {
  //     id: 1,
  //     title: "The Shawshank Redemption",
  //     director: "Frank Darabont",
  //     year: 1994,
  //     genre: "Drama",
  //     duration: 142,
  //     plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  //   },
  //   {
  //     id: 2,
  //     title: "The Godfather",
  //     director: "Francis Ford Coppola",
  //     year: 1972,
  //     genre: "Crime",
  //     duration: 175,
  //     plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
  //   },
  //   {
  //     id: 3,
  //     title: "Pulp Fiction",
  //     director: "Quentin Tarantino",
  //     year: 1994,
  //     genre: "Crime",
  //     duration: 154,
  //     plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  //   },
  //   {
  //     id: 4,
  //     title: "Inception",
  //     director: "Christopher Nolan",
  //     year: 2010,
  //     genre: "Sci-Fi",
  //     duration: 148,
  //     plot: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  //   },
  //   {
  //     id: 5,
  //     title: "The Dark Knight",
  //     director: "Christopher Nolan",
  //     year: 2008,
  //     genre: "Action",
  //     duration: 152,
  //     plot: "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological tests."
  //   },
  //   {
  //     id: 6,
  //     title: "Interstellar",
  //     director: "Christopher Nolan",
  //     year: 2014,
  //     genre: "Sci-Fi",
  //     duration: 169,
  //     plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  //   },
  //   {
  //     id: 1,
  //     title: "The Shawshank Redemption",
  //     director: "Frank Darabont",
  //     year: 1994,
  //     genre: "Drama",
  //     duration: 142,
  //     plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  //   },
  //   {
  //     id: 2,
  //     title: "The Godfather",
  //     director: "Francis Ford Coppola",
  //     year: 1972,
  //     genre: "Crime",
  //     duration: 175,
  //     plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
  //   },
  //   {
  //     id: 3,
  //     title: "Pulp Fiction",
  //     director: "Quentin Tarantino",
  //     year: 1994,
  //     genre: "Crime",
  //     duration: 154,
  //     plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  //   },
  //   {
  //     id: 4,
  //     title: "Inception",
  //     director: "Christopher Nolan",
  //     year: 2010,
  //     genre: "Sci-Fi",
  //     duration: 148,
  //     plot: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  //   },
  //   {
  //     id: 5,
  //     title: "The Dark Knight",
  //     director: "Christopher Nolan",
  //     year: 2008,
  //     genre: "Action",
  //     duration: 152,
  //     plot: "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological tests."
  //   },
  //   {
  //     id: 6,
  //     title: "Interstellar",
  //     director: "Christopher Nolan",
  //     year: 2014,
  //     genre: "Sci-Fi",
  //     duration: 169,
  //     plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  //   }
  // ];
  const [filmState, filmDispatch] = useReducer(filmReducer, initialState);
  const [panelState, panelDispatch] = useReducer(panelReducer, initialPanelState);
  const [filmsOmdb, setFilmsOmdb] = useState([]);
  const inputRef = useRef(null);

  function focusInputRef(){
    // setShowFilmForm(false);
    // setShowFilm(false);
    panelDispatch({type: PANEL_ACTIONS.SHOW_FILM_FORM, payload:false})
    panelDispatch({type: PANEL_ACTIONS.SHOW_FILM, payload:false})

    inputRef.current.focus();
  }

  const handleSearch = (e) => {
    panelDispatch({type: PANEL_ACTIONS.SET_SEARCH_TERM, payload:e.target.value});
  }

  const handleDeleteFilm = async (id) => {
    try {
      console.log('Deleting film with id:', id);
      filmDispatch({type: FILM_ACTIONS.CLEAR_ERROR});

      
      const response = await fetch(`/film/${id}`, {
        method: 'DELETE',
      });

      if(!response.ok) {
        throw new Error(`Failed to delete film: ${response.status}`);
      }

      filmDispatch({type: FILM_ACTIONS.DELETE_FILM, payload: id});
      
      console.log('Film deleted successfully');

    } catch (error) {
      filmDispatch({type: FILM_ACTIONS.SET_ERROR, payload: error.message})
      console.error('Delete error:', error);
    }
  };

  const handleEditFilm = async (id, updatedFilm) => {
    try {
      console.log('Editing film with id:', id, 'Updated data:', updatedFilm);
      filmDispatch({type: FILM_ACTIONS.CLEAR_ERROR});


      const response = await fetch(`/film/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFilm)
      });

      if(!response.ok) {
        throw new Error(`Failed to edit film: ${response.status}`);
      }
      filmDispatch({type: FILM_ACTIONS.UPDATE_FILM, payload: {id, updates: updatedFilm}});
      
      console.log('Film edited successfully');
      
    } catch (err) {
      filmDispatch({type: FILM_ACTIONS.SET_ERROR, payload: err.message})
      console.error('Edit error:', err);
    }
  }

  const handleAddOmdbFilm = async(filmOmdbData) => {
    console.log('Adding OMDB film:', filmOmdbData);
    const genre = filmOmdbData.genre.split(',')[0].trim().toUpperCase();
    const released = new Date(filmOmdbData.released).toISOString().split('T')[0]
    const newFilm = {
      title: filmOmdbData.title,
      director: filmOmdbData.director,
      genre: genre,
      plot: filmOmdbData.plot,
      releaseDate: released
    }

    filmDispatch({type: FILM_ACTIONS.ADD_FILM, payload: newFilm});
    try {
        const response = await fetch('/create/film', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newFilm)
        })

      } catch (error) {
        filmDispatch({ 
        type: FILM_ACTIONS.SET_ERROR, 
        payload: error.message 
      });
      console.error('Add OMDB film error:', error);
      }
  }


  useEffect(function () {
        async function fetchOmdbFilms() {
            try {
                filmDispatch({type: FILM_ACTIONS.SET_LOADING, payload: true})
                filmDispatch({type: FILM_ACTIONS.CLEAR_ERROR});

                const res = await fetch(`https://www.omdbapi.com/?apikey=${KEY}&s=${panelState.setSearchTerm}`)

                console.log(res)
                
                if (!res.ok) {
                    throw new Error("Something went wrong during movies fetching!")
                }

                const data = await res.json()
                console.log('Omdb data received:', data); 

                if (data.Response === "False") {
                    throw new Error("Movie not found");
                }

                setFilmsOmdb(data.Search);
                filmDispatch({ 
                  type: FILM_ACTIONS.SET_ERROR, 
                  payload: "" 
            });

            } catch (err) {
              filmDispatch({ 
                  type: FILM_ACTIONS.SET_ERROR, 
                  payload: err.message 
            });                
            console.error('Fetch error:', err);
            }finally {
            filmDispatch({type: FILM_ACTIONS.SET_LOADING, payload: false})
            }
        }
        if (panelState.setSearchTerm.length < 3) {
            setFilmsOmdb([]);
            filmDispatch({ 
                  type: FILM_ACTIONS.SET_ERROR, 
                  payload: "" 
            });
            return;
        }
        fetchOmdbFilms();
    }, [panelState.setSearchTerm]);
  

  useEffect(() => {
    if(panelState.showFilm){
      const fetchFilms = async () => {
          try {
            console.log('Starting fetch...'); 

            filmDispatch({type: FILM_ACTIONS.SET_LOADING, payload: true})
            filmDispatch({type: FILM_ACTIONS.CLEAR_ERROR});

            const response = await fetch('/films');

            if(!response.ok) {
              throw new Error('Network response was not ok');
            }
            const data = await response.json();
            console.log('Data received:', data); 

            filmDispatch({type: FILM_ACTIONS.SET_FILMS, payload: data})

          } catch (error) {
            filmDispatch({ 
              type: FILM_ACTIONS.SET_ERROR, 
              payload: error.message 
          });
            console.error('Fetch error:', error);
          }finally {
            filmDispatch({type: FILM_ACTIONS.SET_LOADING, payload: false})
          } 
        }
        fetchFilms();
    }
        
  }, [panelState.showFilm]);
  return (
    <>
      <div className="text-center text-4xl font-bold mt-12 text-gray-800">
  🍿 CinemaVault
      </div>
      <div className="flex justify-between mt-24 mx-24">
          <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={() => {panelDispatch({type: PANEL_ACTIONS.SHOW_FILM, payload:true})}}>
          Vai alla lista dei Film
        </button>
        <div className="flex-1 mx-8">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search films..."
            value={panelState.setSearchTerm}
            onChange={handleSearch}
            onClick={focusInputRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={() => {panelDispatch({type: PANEL_ACTIONS.SHOW_FILM_FORM, payload:true})}}>
          Aggiungi un Film
        </button>
      </div>
      <FilmContext.Provider value={{filmState, filmsOmdb, panelState, handleAddOmdbFilm, handleDeleteFilm, handleEditFilm}}>
      {filmState.error && <div className="mt-12 ml-24"><Error/></div>}
      {filmState.loading && <div className='mt-12 ml-24'><Loading /></div>}
      {panelState.showFilm && <div className='mt-12 ml-24'><FilmList films={filmState.films} onDeleteFilm={handleDeleteFilm} onEditFilm={handleEditFilm} /></div>}
      {panelState.showFilmForm && <div className='mt-12 ml-24'><FilmForm /></div>}
      {panelState.setSearchTerm && <div className='mt-12 ml-24'><FilmListOmdb filmsOmdb={filmsOmdb} onAddOmbdFilm={handleAddOmdbFilm}/></div>}
      </FilmContext.Provider>
    </>
    
  );
}

export default App
