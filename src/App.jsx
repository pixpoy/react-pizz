// import React from 'react'
// import SortMenu from './components/fex'
import Header from './components/header/Header'
import Section from './components/section1/section'
import './index.css'
// import Home from "./pages/home/home"

const App = () => {
  return (
    <div className='container'>
      <Header /> 
      {/* <Home />  */}
      {/* <SortMenu /> */}
      <Section/> 
    </div>
  )
}

export default App