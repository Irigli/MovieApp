import axios from 'axios'
import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

const MovieList = () => {
    const [movies, setMovies] = useState([])
    const [filteredMovies, setFilteredMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedGenre, setSelectedGenre] = useState('')

    // Sample movies for demonstration
    const sampleMovies = [
        {
            _id: '1',
            title: 'The Shawshank Redemption',
            genre: 'Drama',
            rate: '5',
            image: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg',
            director: 'Frank Darabont',
            year: '1994',
            description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
            duration: '142'
        },
        {
            _id: '2',
            title: 'The Godfather',
            genre: 'Drama',
            rate: '5',
            image: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
            director: 'Francis Ford Coppola',
            year: '1972',
            description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
            duration: '175'
        },
        {
            _id: '3',
            title: 'The Dark Knight',
            genre: 'Action',
            rate: '5',
            image: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
            director: 'Christopher Nolan',
            year: '2008',
            description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
            duration: '152'
        },
        {
            _id: '4',
            title: 'Pulp Fiction',
            genre: 'Thriller',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
            director: 'Quentin Tarantino',
            year: '1994',
            description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
            duration: '154'
        },
        {
            _id: '5',
            title: 'Inception',
            genre: 'Sci-Fi',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
            director: 'Christopher Nolan',
            year: '2010',
            description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
            duration: '148'
        },
        {
            _id: '6',
            title: 'The Matrix',
            genre: 'Sci-Fi',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
            director: 'Lana Wachowski, Lilly Wachowski',
            year: '1999',
            description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
            duration: '136'
        },
        {
            _id: '7',
            title: 'Forrest Gump',
            genre: 'Drama',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg',
            director: 'Robert Zemeckis',
            year: '1994',
            description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
            duration: '142'
        },
        {
            _id: '8',
            title: 'The Lord of the Rings: The Fellowship of the Ring',
            genre: 'Fantasy',
            rate: '5',
            image: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_.jpg',
            director: 'Peter Jackson',
            year: '2001',
            description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
            duration: '178'
        },
        {
            _id: '9',
            title: 'Fight Club',
            genre: 'Drama',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg',
            director: 'David Fincher',
            year: '1999',
            description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
            duration: '139'
        },
        {
            _id: '10',
            title: 'The Avengers',
            genre: 'Action',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
            director: 'Joss Whedon',
            year: '2012',
            description: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
            duration: '143'
        },
        {
            _id: '11',
            title: 'Interstellar',
            genre: 'Sci-Fi',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
            director: 'Christopher Nolan',
            year: '2014',
            description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
            duration: '169'
        },
        {
            _id: '12',
            title: 'The Silence of the Lambs',
            genre: 'Thriller',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM5NWFkMWU3Y2UxXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg',
            director: 'Jonathan Demme',
            year: '1991',
            description: 'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims.',
            duration: '118'
        },
        {
            _id: '13',
            title: 'Schindler\'s List',
            genre: 'Drama',
            rate: '5',
            image: 'https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3YzItYTk3M2UwOTU5Njg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
            director: 'Steven Spielberg',
            year: '1993',
            description: 'In German-occupied Poland during World War II, Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazi Germans.',
            duration: '195'
        },
        {
            _id: '14',
            title: 'The Lion King',
            genre: 'Animation',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_.jpg',
            director: 'Roger Allers, Rob Minkoff',
            year: '1994',
            description: 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.',
            duration: '88'
        },
        {
            _id: '15',
            title: 'Gladiator',
            genre: 'Action',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
            director: 'Ridley Scott',
            year: '2000',
            description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
            duration: '155'
        },
        {
            _id: '16',
            title: 'Titanic',
            genre: 'Romance',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg',
            director: 'James Cameron',
            year: '1997',
            description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
            duration: '194'
        },
        {
            _id: '17',
            title: 'The Departed',
            genre: 'Thriller',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BMTI1MTY2OTIxNV5BMl5BanBnXkFtZTYwNjQ4NjY3._V1_.jpg',
            director: 'Martin Scorsese',
            year: '2006',
            description: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.',
            duration: '151'
        },
        {
            _id: '18',
            title: 'Avatar',
            genre: 'Sci-Fi',
            rate: '3',
            image: 'https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtMjFkYTkxNGVkZWFhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
            director: 'James Cameron',
            year: '2009',
            description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
            duration: '162'
        },
        {
            _id: '19',
            title: 'The Prestige',
            genre: 'Thriller',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_.jpg',
            director: 'Christopher Nolan',
            year: '2006',
            description: 'After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.',
            duration: '130'
        },
        {
            _id: '20',
            title: 'Whiplash',
            genre: 'Drama',
            rate: '4',
            image: 'https://m.media-amazon.com/images/M/MV5BOTA5NDZlZGUtMjAxOS00YTRkLTkwYmMtYWQ0NWEwZDZiNjEzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
            director: 'Damien Chazelle',
            year: '2014',
            description: 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student\'s potential.',
            duration: '106'
        }
    ]

    useEffect(() => {
        axios.get('http://localhost:8000/api/getAllMovies', { withCredentials: true })
            .then((res) => {
                console.log(res.data)
                if (res.data && res.data.length > 0) {
                    setMovies(res.data)
                    setFilteredMovies(res.data)
                } else {
                    // Use sample data if no movies from API
                    setMovies(sampleMovies)
                    setFilteredMovies(sampleMovies)
                }
                setLoading(false)
            })
            .catch((err) => {
                console.log(err)
                // Use sample data on error
                setMovies(sampleMovies)
                setFilteredMovies(sampleMovies)
                setLoading(false)
            })
    }, [])

    useEffect(() => {
        let filtered = movies
        if (searchTerm) {
            filtered = filtered.filter(movie =>
                movie.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }
        if (selectedGenre) {
            filtered = filtered.filter(movie => movie.genre === selectedGenre)
        }
        setFilteredMovies(filtered)
    }, [searchTerm, selectedGenre, movies])

    const genres = ['All', 'Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Documentary']

    if (loading) {
        return (
            <div className="container mt-5">
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger text-center" role="alert">
                    {error}
                </div>
            </div>
        )
    }

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-dark text-white py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <h1 className="display-4 fw-bold">Discover Amazing Movies</h1>
                            <p className="lead">Explore our collection of movies across all genres. Find your next favorite film!</p>
                            <Link to="/form" className="btn btn-primary btn-lg">Add a Movie</Link>
                        </div>
                        <div className="col-md-6">
                            <img src="https://via.placeholder.com/500x300/333/fff?text=Movie+Collection" alt="Movies" className="img-fluid rounded" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mt-5">
                <h2 className="text-center mb-4">Movie Collection</h2>
                
                {/* Search and Filter */}
                <div className="row mb-4">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search movies..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="col-md-6">
                        <select
                            className="form-select"
                            value={selectedGenre}
                            onChange={(e) => setSelectedGenre(e.target.value)}
                        >
                            {genres.map(genre => (
                                <option key={genre} value={genre === 'All' ? '' : genre}>
                                    {genre}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="row">
                    {filteredMovies.map((movie, index) => (
                        <div key={index} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                            <div className="card h-100">
                                <img src={movie.image} className="card-img-top" alt={movie.title} style={{ height: '250px', objectFit: 'cover' }} />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{movie.title}</h5>
                                    <p className="card-text">
                                        <span className="badge bg-secondary me-2">{movie.genre}</span>
                                        <span className="badge bg-warning text-dark">⭐ {movie.rate}/5</span>
                                        <br />
                                        <small className="text-muted">{movie.year} • {movie.duration}min</small>
                                    </p>
                                    <Link to={`/movie/${movie._id}`} state={{ movie }} className="btn btn-primary mt-auto">View Details</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {filteredMovies.length === 0 && (
                    <div className="text-center mt-5">
                        <h3>No movies found</h3>
                        <p>Try adjusting your search or filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MovieList