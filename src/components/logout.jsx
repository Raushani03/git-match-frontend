import React, { useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { removeUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';

const Logout =  () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    
    const handleLogout =async()=>{
    try{
  const res = await axios.post(BASE_URL + '/logout',{},{withCredentials :true})
    dispatch(removeUser())
    }catch (err){
        console.log(err.message)
    }}
    useEffect (()=>{
       handleLogout(); 
    },[])
    return (
    <div className="card bg-base-100 w-96 shadow-sm mx-auto mt-20">
  <figure className="px-10 pt-10">
  </figure>
  <div className="card-body items-center text-center">
    <p>You Have been Logged Out !</p>
    <div className="card-actions">
      <button className="btn btn-primary" onClick={()=>navigate('/login')}>
        Log in Here 
        </button>
    </div>
  </div>
</div>
    );
};

export default Logout;