import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Student from './components/Student'

function App() {
 


  return (
    <>
    <h2>Student details</h2>
     <Student
     studentname="Rohith"
     studentage={20}
     studentemail="rohith@example.com"
     />
     <hr/>
     <Student
     studentname="John"
     studentage={22}
     studentemail="john@example.com"
     />
     </>
  )
}

export default App
