import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser ,removeUser } from '../utils/userSlice';
import { BASE_URL } from "../utils/constants"
import { useNavigate,Link } from 'react-router-dom';

const Login = () => {
    const [email,setEmail] = useState("")
    const [pw,setPw] = useState("")
    const [error,setError] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const handleLogin =async ()=>{
   try{ const res = await axios.post(BASE_URL + '/login',{
    "emailId": email,
    "passWord": pw
    },
     {
        withCredentials: true       // send cookies along with an API request and accept cookies from the backend in cross-origin requests. For cross-origin Axios requests, the browser does not send cookies by default.
    })
    const data = res.data 
    console.log("returned data :",data)
    dispatch(addUser(data))
    navigate("/profile")
}
    
    catch(err){
        if(err.status === 401){
          setError("Invalid credentials !")  
        }
       console.log(err)
    }
    }

    return (
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto mt-20">
  <legend className="fieldset-legend">Login</legend>

  <label className="label">Email</label>
  <input type="email" className="input" placeholder="Email" value = {email} onChange={(e)=>setEmail(e.target.value)}/>

  <label className="label">Password</label>
  <input type="password" className="input" placeholder="Password" value = {pw} onChange={(e)=>setPw(e.target.value)}/>
  {error && <span className="text-red-500">{error}</span>}
  <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>
  <div>
    <span>New User ? SignUp</span>
    <Link to = "/signUp"> Here </Link>
  </div>
</fieldset>
    );
};

export default Login;