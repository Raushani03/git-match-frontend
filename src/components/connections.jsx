import React, { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();
  const connection = useSelector((state) => state.connection);

  const fetchConnections = async () => {
    try {
      const connections = await axios.get(BASE_URL + "/user/connection", {
        withCredentials: true,
      });
      console.log("connections", connections.data.data);
      dispatch(addConnection(connections.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    fetchConnections();
  }, []);
if(connection.length ===0){
    return <h1 className="text-bold text-2xl pb-4">You dont have any connections yet !</h1>
}
  return (
    <div className="mx-auto max-w-4xl px-4">
      <div className="flex flex-col justify-center my-10">
        <h1 className="text-bold text-2xl pb-4">My All Connections</h1>
        {connection && (
          <ul className="list bg-base-300 rounded-box shadow-md">
            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
              you have {connection.length} Connections
            </li>

            {connection.map((i, index) => {
              return (
                <li key={index} className="list-row">
                  <div>
                    <img
                      className="size-10 rounded-3xl"
                      alt="Tailwind CSS list item"
                      src={i.photoUrl}
                    />
                  </div>
                  <div>
                    <div>
                      {i.firstName} {i.lastName}{" "}
                    </div>
                    {i.age && i.gender &&<div className="text-xs uppercase font-semibold opacity-60">{i.age} , {i.gender}</div>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Connections;
