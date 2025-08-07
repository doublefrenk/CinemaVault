export const FILM_OMDB_ACTIONS = {
  SET_MODAL_OPEN: 'SET_MODAL_OPEN',
  SET_ERROR: 'SET_ERROR',
  SET_LOADING: 'SET_LOADING',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_FILM_DETAIL: 'SET_FILM_DETAIL',
  SET_SELECTED_FILM: 'SET_SELECTED_FILM'
}

export const initialFilmOmdbState = {
  isShowModalOpen: false,
  error: null,
  isLoading: false,
  filmDetail: {},
  selectedFilm: false
}

export function filmOmdbReducer(state, action) {
  switch(action.type){
    case FILM_OMDB_ACTIONS.SET_MODAL_OPEN:
      return{
        ...state,
        isShowModalOpen: action.payload
      }
    case FILM_OMDB_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload
      }
    case FILM_OMDB_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      }
    case FILM_OMDB_ACTIONS.CLEAR_ERROR:
      return {
        ...state, 
        error: null
      }
    case FILM_OMDB_ACTIONS.SET_FILM_DETAIL:
      return {
        ...state,
        filmDetail: action.payload
      }
    case FILM_OMDB_ACTIONS.SET_SELECTED_FILM:
      return {
        ...state,
        selectedFilm: action.payload
      }
  }
}
