import React, { useEffect } from 'react';
import Navbar from "./navbar"
import { Outlet } from 'react-router-dom';
import Footer from './footer';
import axios from 'axios';
import {BASE_URL} from "../utils/constants"
import { useDispatch ,useSelector} from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';

const Body = () => {
    const dispatch = useDispatch()
    const Navigate = useNavigate ()
    const userData = useSelector ((state)=>state.user)
    const fetchUser = async ()=>{                // run this fun on every refresh to check user is loggedin or not on every refresh (so called it in useeffect) , we are calling /profile/view which will return response only when user is loggedin (handled in backend) 
       try {                                     // if we will not call it inside useeffect eventhough token is present on page refresh as state data goes away it will loose user data from state which we had dispatched while login . so we are again dispatchingg user info here with every refresh . 
        if (userData)return ;
       const user = await axios.get(BASE_URL +"/profile/view",{withCredentials:true}) 
      dispatch(addUser(user.data))        
      console.log(user)
    }catch(err){
        if (err.status === 401){
        Navigate('/login')}
    console.error(err)
    }
}

useEffect(()=>{             
    fetchUser();
},[])
    return (
        <div>
        <Navbar/>
        <Outlet/>
        <Footer/>
        </div>
    );
};

export default Body;