import React from 'react'
import { fetchPhotos } from './api/mediaApi'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <button className='border border-red-400 p-2 rounded-lg m-4 active:scale-95 bg-gray-400 text-black font-semibold'
        onClick={fetchPhotos}>
        Fetch Photos
      </button>
    </div>
  )
}

export default App