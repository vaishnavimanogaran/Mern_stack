import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <ul className='nav'>
        <p className="heading">Frontend</p>

        <li className="list">
          <Link to="home">Home</Link>
        </li>

        <li className="list">
          <Link to="about">About</Link>
        </li>

        <li className="list">
          <Link to="services">Service</Link>
        </li>

        <li className="list">
          <Link to="contact">Contact</Link>
        </li>

        <li className="list">
          <Link to="state">State</Link>
        </li>

        <li className="list">
          <Link to="effect">Effect</Link>
        </li>

        <li className="list">
          <Link to="userdata">Fetch user</Link>
        </li>

        <li className="list">
          <Link to="props">Props</Link>
        </li>

        <li className="list">
          <Link to="reducer">Reducer</Link>
        </li>

        <li className = "list">
          <Link to="user">User</Link>
        </li>
        
        <li className = "list">
          <Link to="socket">Socket Eg</Link>
        </li>

         <li className="list">
          <Link to="course">Course</Link>
        </li>

        <li className="list">
          <Link to="todo">Todo</Link>
        </li>

         <li className="list">
          <Link to="todoapi">Todo API</Link>
        </li>

        <li className="list">
           <Link to="student">Student</Link>
        </li>
        
        
<li className="list">
           <Link to="upload">Upload File</Link>
        </li>

        <li className="list">
           <Link to="aichat">AIchat</Link>
        </li>
        <li className="list">
          <Link to="/">Login</Link>
        </li>

      </ul>
    </div>
  )
}

export default Navbar