import React from 'react'
import SearchBar from './components/SearchBar'
import Tab from './components/Tab'
import ResultGrid from './components/ResultGrid'

const App = () => {
  return (
    <div className='h-screen w-full bg-black/20 text-white'>
      <SearchBar />
      <Tab />
      <ResultGrid />
    </div>
  )
}

export default App