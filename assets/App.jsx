import { useState,useEffect } from 'react'
import API from './API'
import Nav from './Nav'
import './App.css'
import Features from './Features'


function App() {


  return (
    <>
 <Nav/>
     <API/><br></br><br></br><br></br><br></br>
     <Features/>
    </>
  )
}

export default App
