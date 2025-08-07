export const PANEL_ACTIONS = {
  SHOW_FILM: 'SHOW_FILM',
  SHOW_FILM_FORM: 'SHOW_FILM_FORM',
  SET_SEARCH_TERM: 'SET_SEARCH_TERM'
}

export const initialPanelState = {
  showFilm: false,
  showFilmForm: false,
  setSearchTerm: ''
}

export function panelReducer(state, action){
  switch(action.type){
    case PANEL_ACTIONS.SHOW_FILM:
      return {
        ...state,
        showFilm: action.payload,
        showFilmForm: false,
        setSearchTerm: ''
      }
    case PANEL_ACTIONS.SHOW_FILM_FORM:
      return {
        ...state,
        showFilmForm: action.payload,
        showFilm: false,
        setSearchTerm: ''
      }
    case PANEL_ACTIONS.SET_SEARCH_TERM:
      return {
        ...state,
        setSearchTerm: action.payload,
        showFilm: false,
        showFilmForm: false
  }
}
}