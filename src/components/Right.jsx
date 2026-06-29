import React from 'react'
import Card from './Card'

const Right = () => {
  return (
    <div className='bg-gray-300 text-zinc-500  w-2/3 h-screen p-10 border-r overflow-auto'>
        <h2 className=" text-center w-full text-2xl font-bold">Recent Todo</h2>

        <div className='flex gap-5 mt-5 flex-wrap pl-7'>
            <Card />
            <Card />
            <Card />
        </div>
    </div>
  )
}

export default Right

