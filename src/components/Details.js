import React from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Detail = () => {
    const { id } = useParams()
    const location = useLocation()
    const [movie, setMovie] = useState(location.state?.movie || {})
    const [loading, setLoading] = useState(!location.state?.movie)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        if (location.state?.movie) {
            return
        }
        axios.get(`http://localhost:8000/api/getMovie/${id}`)
            .then((res) => {
                console.log(res.data)
                setMovie(res.data)
                setLoading(false)
            })
            .catch((err) => {
                console.log(err)
                setError('Failed to load movie details')
                setLoading(false)
            })
    }, [id, location.state])

    function deleteHandler() {
        if (window.confirm('Are you sure you want to delete this movie?')) {
            axios.delete(`http://localhost:8000/api/deleteMovie/${id}`)
                .then((res) => {
                    console.log(res)
                    navigate('/')
                })
                .catch(err => console.log(err))
        }
    }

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
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <img src={movie.image} className="card-img-top" alt={movie.title} style={{ height: '400px', objectFit: 'cover' }} />
                        <div className="card-body">
                            <h1 className="card-title">{movie.title}</h1>
                            <p className="card-text">
                                <strong>Genre:</strong> {movie.genre}<br />
                                <strong>Rating:</strong> {movie.rate}/5<br />
                                <strong>Director:</strong> {movie.director}<br />
                                <strong>Year:</strong> {movie.year}<br />
                                <strong>Duration:</strong> {movie.duration} minutes
                            </p>
                            <p className="card-text">{movie.description}</p>
                            <div className="d-flex gap-2">
                                <Link to={`/edit/${movie._id}`} className="btn btn-warning">Edit Movie</Link>
                                <button onClick={deleteHandler} className="btn btn-danger">Delete Movie</button>
                                <Link to="/" className="btn btn-secondary">Back to List</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Detail