import React from 'react';

const Card = ({user} ) => {
    const {firstName , lastName , age, photoUrl, about , gender} = user ;
    return (
        <div className="card bg-base-300 w-full shadow-lg justify-center">
  <figure >
    <img
      src={photoUrl}
      alt="alt name" 
      className=" h-64 object-cover"
    />   
  </figure>
  <div className="card-body justify-center">
    <h2 className="card-title justify-center">
      {firstName + " " + lastName}
      {/* <div className="badge badge-secondary">NEW</div> */}
    </h2>
  {age && gender &&  <p className='text-center'>{age + " , " + gender}</p>}
    <p className="card-actions justify-center">{about}</p>
    <div className="card-actions justify-center my-4">
       <button className="btn btn-primary">Ignore</button>
      <button className="btn btn-primary btn-secondary">Interested</button>
    </div>
  </div>
</div>
    );
};

export default Card;