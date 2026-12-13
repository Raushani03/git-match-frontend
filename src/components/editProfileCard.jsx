import React, { useEffect } from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import Card from "./card";

const EditProfile = () => {
  const userData = useSelector((state) => state.user);
  console.log("userdataaa", userData);
  const [firstName, setfirstName] = useState(userData?.firstName);
  const [lastName, setlastName] = useState(userData?.lastName);
  const [age, setage] = useState(userData?.age);
  const [gender, setgender] = useState(userData?.gender);
  const [about, setabout] = useState(userData?.about);
  const [photoUrl, setphotoUrl] = useState(userData?.photoUrl);
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    // this is to Sync the form state when userData arrives
    if (!userData) return;

    setfirstName(userData.firstName ?? "");
    setlastName(userData.lastName ?? "");
    setage(userData.age ?? "");
    setgender(userData.gender ?? "");
    setabout(userData.about ?? "");
    setphotoUrl(userData.photoUrl ?? "");
  }, [userData]);

  const handleOnclick = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, age, gender, about, photoUrl },
        { withCredentials: true },
      );
      console.log("res is", res);
      dispatch(addUser(res.data.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      // if(err.status === 400){
      //     setError(err.response.data)
      // }
      setError(err.message);
    }
  };

  return (
    userData && (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto p-6">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-6">
            <legend className="fieldset-legend">Edit Profile</legend>

            <label className="label">First Name </label>
            <input
              type="test"
              className="input"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setfirstName(e.target.value)}
            />

            <label className="label">Last Name</label>
            <input
              type="test"
              className="input"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setlastName(e.target.value)}
            />

            <label className="label">Age</label>
            <input
              type="test"
              className="input"
              placeholder="Age"
              value={age}
              onChange={(e) => setage(e.target.value)}
            />

            <label className="label">Gender</label>
            <select
              className="select"
              value={gender}
              onChange={(e) => setgender(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option value="male">male</option>
              <option value="female">female</option>
              <option value="others"> others</option>
            </select>
            {/* <input type="test" className="input" placeholder="Gender" value = {gender} onChange={(e)=>setgender(e.target.value)}/> */}
            <label className="label">About</label>
            {/* <input type="test" className="input" placeholder="about" value = {about} onChange={(e)=>setabout(e.target.value)}/> */}
            <textarea
              type="test"
              className="input"
              placeholder="about"
              value={about}
              onChange={(e) => setabout(e.target.value)}
            />
            <label className="label">Photo Url</label>
            <input
              type="test"
              className="input"
              placeholder="about"
              value={photoUrl}
              onChange={(e) => setphotoUrl(e.target.value)}
            />

            {error && <span className="text-red-500">{error}</span>}
            <button
              className="btn btn-neutral btn-secondary mt-4"
              onClick={handleOnclick}
            >
              Save Profile
            </button>
          </fieldset>
          <div>
            <Card
              user={{ firstName, lastName, age, gender, about, photoUrl }}
            />
          </div>
        </div>
        {showToast && (
          <div className="toast toast-top toast-center">
            <div className="alert alert-info">
              <span>Profile was saved Successfully !</span>
            </div>
          </div>
        )}{" "}
      </>
    )
  );
};

export default EditProfile;
