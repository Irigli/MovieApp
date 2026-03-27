import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
    const [users,setUsers] = useState({
        email: '',
        password: ''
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
            axios.post('http://localhost:8000/api/login',{
            ...users
            },{withCredentials:true})
            .then((res)=>{
                console.log(res)
                navigate('/list')
            })
            .catch((err)=>{
                console.log(err)
            })
    }
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h2 className="text-center mb-4">Login</h2>
                    <form onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label className='form-label'>Email:</label>
                            <input type='email' className='form-control' name='email' onChange={onChangeHandler} required/>
                        </div>
                        <div className="mb-3">
                            <label className='form-label'>Password:</label>
                            <input type='password' className='form-control' name='password' onChange={onChangeHandler} required/>
                        </div>
                        <button className='btn btn-success w-100'>LOGIN</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login