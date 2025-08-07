import React from 'react'

const NewsLetterBox = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
    }
    return (
        <div className='text-center '>
            <p className='text-2xl font-medium text-gray-800'>Subsicribe now & get 20% off</p>
            <p className='text-gray-400 mt-3'>
                Be the first to hear about fresh drops, exclusive deals, and style inspo that hits different. Join the crew, save 20%, and never miss a vibe again.
            </p>
            <form onSubmit={handleSubmit} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' >
                <input required placeholder='Enter your email' type="email" className='w-full sm:flex-1 outline-none' />
                <button type='submit'
                    className='bg-black text-white text-xs px-10 py-4'>SUBSICRIBE  </button>
            </form>
        </div>
    )
}

export default NewsLetterBox
