import React from 'react'

function Student(props) {
  return (
    <div>
   <h2>child Component</h2>
   <p>Student Name: {props.studentname}</p>
   <p>Student Email: {props.studentemail}</p>       
   <p>Student Age: {props.studentage}</p>
    </div>
    
  )
}

export default Student

