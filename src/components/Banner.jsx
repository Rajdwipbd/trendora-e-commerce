import React from 'react'

const Banner = () => {
  return (
    <div className='bg-linear-to-r from-gray-300 to-gray-400 px-4 md:grid grid-cols-2'>
        <div className='sm:flex justify-center'>
            <p className=' text-8xl py-8 opacity-65'>
                Simple <br /><span className='pl-8'> Is More</span>
            </p>
        </div>
        <div className=' ' >
           <div className='flex justify-center '> <img  className='w-full max-w-sm md:max-w-md lg:max-w-lg h-auto object-contain' src="https://i.ibb.co.com/TM3yTBzr/Gemini-Generated-Image-3eh7f33eh7f33eh7-removebg-preview.png" alt="" /></div>
        </div>
    </div>
  )
}

export default Banner