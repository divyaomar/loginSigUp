import React from 'react'
import { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';


const Register = () => {
    const navigate = useNavigate();
const [form, setForm] = useState({
name:"",
email:"",
password:""
})
const handleChange = (e) => {
setForm({...form, [e.target.name]:e.target.value})
}
const handleSubmit = async (e) =>{
    e.preventDefault();
    try {
        const res = await axios.post("http://localhost:5000/api/register", form);
        alert("Registered successfully");
        console.log(res.data)
        navigate('/login')
    } catch (error) {
        alert(error.response.data.message)
    }
}

  return (
    <div>
        
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
            <input
            name="name"
            placeholder='Name'
            onChange={handleChange}
            /><br/>
            <input
            name="email"
            placeholder='Email'
            onChange={handleChange}
            /><br/>
            <input
            name="password"
            placeholder='Enter password'
            onChange={handleChange}
            /><br/>
            <button type='submit'>Register</button>
        </form>
    </div>
  )
}

export default Register