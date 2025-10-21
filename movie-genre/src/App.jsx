import MovieSelector from './components/MovieSelector.jsx'


function App() {
return (
<div className="app-shell">
<h1>🎬 Movie Browser</h1>
<p className="tagline">Pick a genre, fetch movies, and see results with loading & errors handled.</p>
<MovieSelector />
<footer className="footer">Built By E.D. Spaeth</footer>
</div>
)
}

export default App;