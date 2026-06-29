import React, { useState } from "react";

const Left = () => {
    const [title, setTitle] = useState('')
    const [details, setDetails] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        console.log(title, details);

        setTitle("")
        setDetails('')
    }

  return (
    <div className="bg-gray-300 text-zinc-500  w-1/3 h-screen  p-10 border-r ">
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className="flex flex-col gap-5">
        <h2 className=" text-center w-full text-2xl font-bold">Add Todo</h2>

        <input
          type="text"
          placeholder="Heading"
          value={title}
          className="h-15 bg-white text-2xl font-bold rounded p-5 outline-none"
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />

        <textarea
          placeholder="Enter Details..."
          value={details}
          className="bg-white text-l h-40 rounded p-5 font-medium outline-none"
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        ></textarea>

        <button className="bg-zinc-600 text-white font-bold rounded text-2 p-2 cursor-pointer">
          Add Notes
        </button>

      </form>
    </div>
  );
};

export default Left;
