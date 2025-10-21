import React, { useState } from 'react';
import Spinner from './Spinner';

const MOVIES_BY_GENRE = {
  Action: ['Edge of Tomorrow', 'Mad Max: Fury Road', 'John Wick'],
  Comedy: ['The Grand Budapest Hotel', 'Superbad', 'Groundhog Day'],
  Drama: ['The Shawshank Redemption', 'The Social Network', 'Whiplash'],
}

function MovieSelector() {
  const [selectedGenre, setSelectedGenre] = useState(''); // this syntax let's React know that setSelectedGenre
  // is the function that updates the state value managed by React, and that the current value of that state is stored in selectedGenre
  // so if setSelectedGenre = useState('Action'), then selectedGenre === 'Action'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [movies, setMovies] = useState([]);

  function handleFetch() {
    if (!selectedGenre) { // if the value stored is '', then setError
      setError('Please select a genre before fetching movies.');
      setMovies([]); // movies still empty array
      return
    }

    //State Resetting
    setError('');
    setIsLoading(true);
    setMovies([]);

    setTimeout(() => {
      const results = MOVIES_BY_GENRE[selectedGenre] || [] //array of movies using the key value stored in selectedGenre OR an empty array
      setMovies(results); //send the results to setMovies, movies === results
      setIsLoading(false); //send false to setIsLoading, isLoading === false
    }, 1000)
  }

  return (
    <div className="panel">
      <label className="field">
        <span>Genre</span>
        {/* Starts the Drop-down menu Feature */}
        <select
        // The value shown in the dropdown is controlled by React state
          value={selectedGenre}
        
        // When the user selects a new option, onChange fires
        // 'e' is the event object; e.target.value is the selected genre string
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          <option value="">-- Choose a genre --</option>
          {Object.keys(MOVIES_BY_GENRE).map((g) => (
            <option key={g} value={g}>{g}</option>
            // Uses Object.keys() to get all genre names (keys) from MOVIES_BY_GENRE,
            // then maps them into an array of React <option> elements for the dropdown
          ))}
        </select>
      </label>

      <button onClick={handleFetch} disabled={isLoading}>
        {isLoading ? 'Fetching…' : 'Fetch Movies'}
        {/* if it's loading, button text is "Fetching...", otherwise it's not and 'Fetch Movies' */}
      </button>

      {error && (
        // If an error message exists, display it inside a styled <div>
        <div className="error">{error}</div>
      )}
      
      {isLoading && (
        // While loading, show a spinner and a loading message
        <div style={{ textAlign: 'center' }}>
            <Spinner />
            <p className="muted">Loading movies…</p>
        </div>
        )}

      {!isLoading && movies.length > 0 && (
        // When not loading and movies exist, map over the array to create an <li> for each movie title
        <ul>
          {movies.map((m) => (
            // Maps each movie title in the movies array into its own <li> element
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}


export default MovieSelector;