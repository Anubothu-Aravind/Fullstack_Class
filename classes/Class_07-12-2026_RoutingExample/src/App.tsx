import React from 'react'
import { BrowserRouter, Link,Routes,Route } from 'react-router-dom'
import Home from './components/Home';
import About from './components/About';
import CseDept from './components/CseDept';
function App() {
  return (
    <div>
      <h1>Welcome to the App</h1>
     <BrowserRouter>
        <nav>
          <Link to="/">Home </Link>
          <Link to="/about">About </Link>
          <Link to="/cse">CSE Department</Link>      
        </nav>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/cse' element={<CseDept/>}></Route>
      </Routes>

     </BrowserRouter>
    </div>
  )
}

export default App