import MovieCard from "../components/MovieCard"
import { useState } from "react"

function Home() {
    const [searchQuery, setSearchQuery] = useState("")
    const movies = [
        {id: 1, title: "John Wick", release_date: "2014-10-24", url: "https://example.com/johnwick.jpg"},
        {id: 2, title: "Terminator", release_date: "2017-02-10", url: "https://example.com/terminator.jpg"},
        {id: 3, title: "The Matrix", release_date: "1999-03-31", url: "https://example.com/matrix.jpg"}
    ]

    const handleSearch = (event) => {
        event.preventDefault();
        const query = event.target.elements.search.value;
        console.log("Searching for:", query);
    }

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                    type="text" 
                    name="search" 
                    placeholder="Search movies..." 
                    className="search-input" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movie-grid">
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    )
}

export default Home