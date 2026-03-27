import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refresh, setRefresh] = useState(0)

  const sampleMovies = [
    { _id: '1', title: 'The Shawshank Redemption', genre: 'Drama', rate: '5', director: 'Frank Darabont', year: '1994', duration: '142' },
    { _id: '2', title: 'The Godfather', genre: 'Drama', rate: '5', director: 'Francis Ford Coppola', year: '1972', duration: '175' },
    { _id: '3', title: 'The Dark Knight', genre: 'Action', rate: '5', director: 'Christopher Nolan', year: '2008', duration: '152' },
  ]

  useEffect(() => {
    axios.get('http://localhost:8000/api/getAllMovies', { withCredentials: true })
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setMovies(res.data)
        } else {
          setMovies(sampleMovies)
          setError('No movies found from API, using sample data')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Could not load movies from API, using sample data')
        setMovies(sampleMovies)
      })
      .finally(() => setLoading(false))
  }, [refresh])

  const stats = useMemo(() => {
    const total = movies.length
    const avgRating = total ? (movies.reduce((sum, m) => sum + Number(m.rate || 0), 0) / total).toFixed(1) : 0
    const genres = movies.reduce((map, movie) => {
      const key = movie.genre || 'Unknown'
      map[key] = (map[key] || 0) + 1
      return map
    }, {})
    return { total, avgRating, genres }
  }, [movies])

  function deleteMovie(id) {
    if (!window.confirm('Delete this movie?')) return
    axios.delete(`http://localhost:8000/api/deleteMovie/${id}`)
      .then(() => {
        setMovies((prev) => prev.filter((movie) => movie._id !== id))
      })
      .catch(err => {
        console.error(err)
        alert('Delete failed')
      })
  }

  if (loading) return <div className="container mt-5 text-center">Loading admin dashboard...</div>

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>
      {error && <div className="alert alert-warning">{error}</div>}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Movies</h5>
              <p className="card-text fs-2">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Average Rating</h5>
              <p className="card-text fs-2">{stats.avgRating}</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Genre Distribution</h5>
              {Object.entries(stats.genres).map(([genre, count]) => {
                const pct = stats.total ? Math.round((count / stats.total) * 100) : 0
                return (
                  <div key={genre} className="mb-2">
                    <strong>{genre}</strong> ({count})
                    <div className="progress">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: `${pct}%` }}
                        aria-valuenow={pct}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >{pct}%</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <Link to="/form" className="btn btn-outline-primary">Add New Movie</Link>
        <button className="btn btn-outline-secondary ms-2" onClick={() => setRefresh((v) => v + 1)}>Refresh</button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Genre</th>
              <th>Rating</th>
              <th>Year</th>
              <th>Director</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie._id}>
                <td>{movie.title}</td>
                <td>{movie.genre}</td>
                <td>{movie.rate}</td>
                <td>{movie.year}</td>
                <td>{movie.director}</td>
                <td>{movie.duration}</td>
                <td>
                  <Link to={`/edit/${movie._id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteMovie(movie._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminDashboard
