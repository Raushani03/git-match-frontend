import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utils/requestSlice";

const Requests = () => {
  const dispatch = useDispatch();
  const [message, setmessage] = useState("");
  const [status, setStatus] = useState({});
  const requests = useSelector((state) => state.request);

  const fetchRequests = async () => {
    try {
      const connections = await axios.get(BASE_URL + "/user/requests/receive", {
        withCredentials: true,
      });
      console.log("requests", connections.data.data);
      dispatch(addRequests(connections.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleReviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + `/request/review/${status}/${_id}`,
        {},
        { withCredentials: true },
      );
      console.log("accepted res ", res.data);
      //   setStatus(res.data.data.status)
      setmessage(res?.data?.message);
      setStatus((prev) => ({
        ...prev,
        [_id]: res?.data?.data?.status,
      }));
      setTimeout(() => {
        setmessage("");
      }, 5000);
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    fetchRequests();
  }, []);
  if (requests.length === 0) {
    return <h1 className="text-bold text-2xl pb-4 text-center">You dont have any connection request yet !</h1>;
  }
  return (
    <div className="mx-auto max-w-4xl px-4">
      <div className="flex flex-col justify-center my-10">
        <h1 className="text-bold text-2xl pb-4">My All Connection Requests</h1>
        {requests && (
          <ul className="list bg-base-300 rounded-box shadow-md">
            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
              you have {requests.length} Connection Requests
            </li>

            {requests.map((i, index) => {
              return (
                <li key={index} className="list-row">
                  <div>
                    <img
                      className="size-10 rounded-3xl"
                      alt="Tailwind CSS list item"
                      src={i.fromUserId.photoUrl}
                    />
                  </div>
                  <div>
                    <div>
                      {i.fromUserId.firstName} {i.fromUserId.lastName}{" "}
                    </div>
                    {i.fromUserId.age && i.fromUserId.gender && (
                      <div className="text-xs uppercase font-semibold opacity-60">
                        {i.fromUserId.age} , {i.fromUserId.gender}
                      </div>
                    )}
                  </div>
                  {status[i._id] ? (
                    <>
                      <button
                        className={`btn ${status[i._id] === "Accepted" ? "btn-success" : "btn-error"} btn-ghost`}
                      >
                        {status[i._id]}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-success btn-ghost"
                        onClick={() => handleReviewRequest("accepted", i._id)}
                      >
                        Accept
                      </button>
                      <button
                        className="btn btn-error btn-ghost"
                        onClick={() => handleReviewRequest("rejected", i._id)}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {message && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-info">
            <span>{message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Requests;
