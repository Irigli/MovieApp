import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Form = () => {
    const [movies, setMovies] = useState({
        title: '',
        genre: '',
        rate: '',
        image: '',
        director: '',
        year: '',
        description: '',
        duration: ''
    })
    const [errors, setErrors] = useState({})
    const [beErrors, setBeErrors] = useState('')
    const [success, setSuccess] = useState('')
    const navigate = useNavigate()

    function onChangeHandler(e) {
        setMovies({
            ...movies,
            [e.target.name]: e.target.value
        })
        // Clear errors on change
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' })
        }
    }

    function validateForm() {
        const newErrors = {}
        if (!movies.title.trim()) newErrors.title = 'Title is required'
        if (!movies.genre) newErrors.genre = 'Genre is required'
        if (!movies.rate) newErrors.rate = 'Rating is required'
        if (!movies.image.trim()) newErrors.image = 'Image URL is required'
        if (!movies.director.trim()) newErrors.director = 'Director is required'
        if (!movies.year || movies.year < 1900 || movies.year > new Date().getFullYear() + 1) newErrors.year = 'Valid year is required'
        if (!movies.description.trim()) newErrors.description = 'Description is required'
        if (!movies.duration || movies.duration <= 0) newErrors.duration = 'Valid duration is required'
        return newErrors
    }

    function submitHandler(e) {
        e.preventDefault()
        const validationErrors = validateForm()
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }
        axios.post('http://localhost:8000/api/createMovie', {
            ...movies
        })
            .then((res) => {
                console.log(res)
                setSuccess('Movie added successfully!')
                setMovies({ title: '', genre: '', rate: '', image: '', director: '', year: '', description: '', duration: '' })
                setTimeout(() => navigate('/'), 2000)
            })
            .catch((err) => {
                console.log(err)
                if (err.response?.data?.err?.errors?.title?.kind === 'unique') {
                    setBeErrors('Title must be unique')
                } else {
                    setBeErrors('Failed to add movie')
                }
            })
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h2 className="text-center mb-4">Add New Movie</h2>
                    {success && <div className="alert alert-success">{success}</div>}
                    {beErrors && <div className="alert alert-danger">{beErrors}</div>}
                    <form onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label className='form-label'>Title:</label>
                            <input type='text' className='form-control' name='title' value={movies.title} onChange={onChangeHandler} />
                            {errors.title && <div className="text-danger">{errors.title}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Genre:</label>
                            <select className='form-select' name='genre' value={movies.genre} onChange={onChangeHandler}>
                                <option value="">Select a genre</option>
                                <option value='Action'>Action</option>
                                <option value='Comedy'>Comedy</option>
                                <option value='Drama'>Drama</option>
                                <option value='Fantasy'>Fantasy</option>
                                <option value='Horror'>Horror</option>
                                <option value='Romance'>Romance</option>
                                <option value='Sci-Fi'>Sci-Fi</option>
                                <option value='Thriller'>Thriller</option>
                                <option value='Documentary'>Documentary</option>
                            </select>
                            {errors.genre && <div className="text-danger">{errors.genre}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Rating:</label>
                            <select className='form-select' name='rate' value={movies.rate} onChange={onChangeHandler}>
                                <option value="">Select a rating</option>
                                <option value='1'>1 Star</option>
                                <option value='2'>2 Stars</option>
                                <option value='3'>3 Stars</option>
                                <option value='4'>4 Stars</option>
                                <option value='5'>5 Stars</option>
                            </select>
                            {errors.rate && <div className="text-danger">{errors.rate}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Image URL:</label>
                            <input type='url' className='form-control' name='image' value={movies.image} onChange={onChangeHandler} />
                            {errors.image && <div className="text-danger">{errors.image}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Director:</label>
                            <input type='text' className='form-control' name='director' value={movies.director} onChange={onChangeHandler} />
                            {errors.director && <div className="text-danger">{errors.director}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Release Year:</label>
                            <input type='number' className='form-control' name='year' value={movies.year} onChange={onChangeHandler} min="1900" max={new Date().getFullYear() + 1} />
                            {errors.year && <div className="text-danger">{errors.year}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Duration (minutes):</label>
                            <input type='number' className='form-control' name='duration' value={movies.duration} onChange={onChangeHandler} min="1" />
                            {errors.duration && <div className="text-danger">{errors.duration}</div>}
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Description:</label>
                            <textarea className='form-control' name='description' value={movies.description} onChange={onChangeHandler} rows="3" />
                            {errors.description && <div className="text-danger">{errors.description}</div>}
                        </div>
                        <button className='btn btn-success w-100'>Add Movie</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Form