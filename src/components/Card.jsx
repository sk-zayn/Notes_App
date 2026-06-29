import React from "react";

const Card = () => {
  return (
    <div className="bg-white rounded-2xl h-60 w-3/10 shrink-0  p-3 flex flex-col justify-between">
     <div className="h-full">
        <h3 className="font-bold text-black h-2/10">Title</h3>
        <p className="h-8/10">Description</p>
     </div>
      <button className=" bg-zinc-600 text-white w-full rounded-lg cursor-pointer px-4 py-1">Delete</button>
    </div>
  );
};

export default Card;
