import React, { useEffect } from 'react';
import { BASE_URL } from '../utils/constants';
import axios from 'axios';
import { useDispatch , useSelector} from 'react-redux';
import { addToFeed} from '../utils/feedSlice';
import Card from "./card"


const Feed = () => {
const dispatch = useDispatch();
const feeddata = useSelector((state)=>state.feed)
console.log("feeddata", feeddata)
const getfeed = async()=>{
    if(feeddata) return ;
   try {const res = await axios.get(BASE_URL + "/user/feed",{withCredentials:true})
    dispatch (addToFeed(res.data.data))

}catch(err){
 console.log(err.message)
}
}
useEffect(()=>{
    getfeed();
},[])
if(!feeddata) return ;
if(feeddata.length <=0) return <h1 className='text-bold text-2xl pb-4 text-center'>No New Users Found</h1>
    return (
       feeddata && (<Card user = {feeddata[0]}/>)
    );
};

export default Feed;