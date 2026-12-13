import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Card from "./card"
import axios from "axios"
import { BASE_URL } from '../utils/constants';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const SignUp = () => {
      const userData = useSelector((state) => state.user);
      const navigate =  useNavigate()
  console.log("userdataaa", userData);
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [age, setage] = useState("");
  const [gender, setgender] = useState("");
  const [about, setabout] = useState("");
  const [photoUrl, setphotoUrl] = useState("");
  const [emailId, setEmail] = useState("");
  const [passWord, setpassword] = useState("");
  const [skills, setSkill] = useState([]);
  const [error, setError] = useState("")
//   const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
//   useEffect(() => {
//     // this is to Sync the form state when userData arrives
//     if (!userData) return;

//     setfirstName(userData.firstName ?? "");
//     setlastName(userData.lastName ?? "");
//     setage(userData.age ?? "");
//     setgender(userData.gender ?? "");
//     setabout(userData.about ?? "");
//     setphotoUrl(userData.photoUrl ?? "");
//   }, [userData]);

const handleSubmit =async()=>{
   setError("")
    try{
    const submit = await axios.post(BASE_URL + "/signUp",{
        firstName,
        lastName,
        emailId,
        passWord,

    },{withCredentials:true})
    setMessage(submit.data.message);
    dispatch(addUser(submit.data.data))
    navigate("/login")
   
}catch (err){
    setError(err?.response?.data || "something Went Wrong !")
}

}

    return (
       <>
        {/* <div className="items-start max-w-4xl mx-auto p-6 mx-auto mt-20"> */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto mt-2">
            <legend className="fieldset-legend">Sign Up</legend>

            <label className="label">First Name </label>
            <input
              type="text"
              className="input"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setfirstName(e.target.value)}
            />

            <label className="label">Last Name</label>
            <input
              type="text"
              className="input"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setlastName(e.target.value)}
            />
            
            <label className="label">Email </label>
            <input
              type="email"
              className="input"
              placeholder="First Name"
              value={emailId}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="label">Password </label>
            <input
              type="password"
              className="input"
              placeholder="First Name"
              value={passWord}
              onChange={(e) => setpassword(e.target.value)}
            />
            {error && <span className="text-red-500">{error}</span>}
            <button
              className="btn btn-neutral btn-secondary mt-4"
              onClick={handleSubmit}
            >
              Sign Up
            </button>
          </fieldset>
          {/* <div>
            <Card
              user={{ firstName, lastName, age, gender, about, photoUrl }}
            />
          </div> */}
        {/* </div> */}
       </>
    );
};

export default SignUp;