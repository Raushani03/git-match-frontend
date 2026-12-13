import React, { useState } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { removeFromFeed } from "../utils/feedSlice";
import { useDispatch, useSelector } from "react-redux";

const Card = ({ user }) => {
  const { firstName, lastName, age, photoUrl, about, gender, _id } = user;
  const dispatch = useDispatch();
  const [message, setmessage] = useState("");
  const handleInterestIgnore = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + `/request/send/${status}/${_id}`,
        {},
        { withCredentials: true },
      );
      console.log("handleInterestIgnore ", res.data);
      dispatch(removeFromFeed(res.data.data.toUserId));
      setmessage(res.data.message);
      setTimeout(()=>{
        setmessage("")
      },5000)
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
    <div className="card bg-base-300 w-full shadow-lg justify-center">
      <figure>
        <img src={photoUrl} alt="alt name" className=" h-64 object-cover" />
      </figure>
      <div className="card-body justify-center">
        <h2 className="card-title justify-center">
          {firstName + " " + lastName}
          {/* <div className="badge badge-secondary">NEW</div> */}
        </h2>
        {age && gender && <p className="text-center">{age + " , " + gender}</p>}
        <p className="card-actions justify-center">{about}</p>
        <div className="card-actions justify-center my-4">
          <button
            className="btn btn-primary"
            onClick={() => handleInterestIgnore("ignored",_id)}
          >
            Ignore
          </button>
          <button className="btn btn-primary btn-secondary"
          onClick={() => handleInterestIgnore("interested",_id)}
          >Interested</button>
        </div>
      </div>
    </div>
     {message && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-info">
            <span>{message}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Card;
