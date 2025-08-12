import React, { createContext, useContext, useReducer, useEffect } from 'react';

const WatchlistContext = createContext();

const LOCAL_KEY = 'movie_watchlist_v1';

const initialState = {
  movies: [],
  filter: 'ALL',
  search: '',
  sortBy: 'ADDED_DESC'
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, movies: action.payload };
    case 'ADD_MOVIE':
      return { ...state, movies: [action.payload, ...state.movies] };
    case 'REMOVE_MOVIE':
      return { ...state, movies: state.movies.filter(m => m.id !== action.payload) };
    case 'TOGGLE_WATCHED':
      return {
        ...state,
        movies: state.movies.map(m =>
          m.id === action.payload ? { ...m, watched: !m.watched } : m
        )
      };
    case 'UPDATE_MOVIE':
      return {
        ...state,
        movies: state.movies.map(m =>
          m.id === action.payload.id ? { ...m, ...action.payload } : m
        )
      };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    default:
      return state;
  }
}

export function WatchlistProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      dispatch({ type: 'LOAD', payload: JSON.parse(raw) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state.movies));
  }, [state.movies]);

  const actions = {
    addMovie: movie => dispatch({ type: 'ADD_MOVIE', payload: movie }),
    removeMovie: id => dispatch({ type: 'REMOVE_MOVIE', payload: id }),
    toggleWatched: id => dispatch({ type: 'TOGGLE_WATCHED', payload: id }),
    updateMovie: movie => dispatch({ type: 'UPDATE_MOVIE', payload: movie }),
    setSearch: q => dispatch({ type: 'SET_SEARCH', payload: q }),
    setFilter: f => dispatch({ type: 'SET_FILTER', payload: f }),
    setSort: s => dispatch({ type: 'SET_SORT', payload: s })
  };

  return (
    <WatchlistContext.Provider value={{ state, ...actions }}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
