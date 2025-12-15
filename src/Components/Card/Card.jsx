import React from 'react'

const Card = ({r}) => {
  return (
    <div className=' flex flex-col gap-2 h-auto w-auto min-w-40 shadow-xl p-4 ' >
        <div className='font-bold'>
        <h2>{r.name}</h2>
        </div>
        <div className='flex justify-between'>
        <span className='rounded bg-gray-300 px-1'>{r.value}</span>
        <p className='text-gray-600'>{r.time} mins</p>
        </div>
    </div>
  )
}

export default Card
