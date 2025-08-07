export const FILM_ACTIONS = {
  SET_FILMS: 'SET_FILMS',
  ADD_FILM: 'ADD_FILM',
  UPDATE_FILM:'UPDATE_FILM',
  DELETE_FILM: 'DELETE_FILM',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR:'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
}

export const initialState = {
  films: [],
  loading: false,
  error: null
}

export function filmReducer(state, action) {
  switch(action.type){
    case FILM_ACTIONS.SET_FILMS:
      return {
        ...state,
        films: action.payload,
        loading: false,
        error: null
      };
    case FILM_ACTIONS.ADD_FILM:
      return {
        ...state,
        films: [...state.films, action.payload],
        error: null
      }
    case FILM_ACTIONS.UPDATE_FILM:
      return {
        ...state,
        films: state.films.map(film => film.id === action.payload.id ? {...film,...action.payload.updates} : film),
        loading: false,
        error: null
      }
    case FILM_ACTIONS.DELETE_FILM:
      return {
        ...state,
        films: state.films.filter(film => film.id !== action.payload),
        loading: false,
        error: null
      }
    case FILM_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      }
    case FILM_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      }
    case FILM_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    default:
      return state; 
  }
}