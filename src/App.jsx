import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Create from './Pages/Create/Create'
import Details from './Pages/Details/Details'

const App = () => {
  return (
    <div className='w-[90%] m-auto h-screen'>
      <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/create' element={<Create />}/>
          <Route path='/create/:id' element={<Details />}/>
      </Routes>
    </div>
  )
}

export default App
