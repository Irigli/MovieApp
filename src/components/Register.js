import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const Register = () => {
    const [users,setUsers] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const navigate = useNavigate()
    function onChangeHandler(e){
        setUsers({
            ...users,
            [e.target.name]: e.target.value
        })
    }
    function submitHandler(e){
        e.preventDefault()
        if (users.password !== users.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
            axios.post('http://localhost:8000/api/register',{
            ...users
            },{withCredentials:true})
            .then((res)=>{
                console.log(res)
                navigate('/login')
            })
            .catch((err)=>{
                console.log(err)
            })
    }
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h2 className="text-center mb-4">Register</h2>
                    <form onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label className='form-label'>Username:</label>
                            <input type='text' className='form-control' name='username' onChange={onChangeHandler} required/>
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Email:</label>
                            <input type='email' className='form-control' name='email' onChange={onChangeHandler} required/>
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Password:</label>
                            <input type='password' className='form-control' name='password' onChange={onChangeHandler} required/>
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Confirm Password:</label>
                            <input type='password' className='form-control' name='confirmPassword' onChange={onChangeHandler} required/>
                        </div>
                        <button className='btn btn-success w-100'>REGISTER</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register