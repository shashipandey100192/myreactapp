import React from 'react'
import { FaUser,FaUsers } from "react-icons/fa";
import { Link } from 'react-router-dom';



function Welcomepage() {
  return (
    <div className='container mt-5 myapp'>
        <div className='row justify-content-center'>
            <div className='col-12 text-center p-3'>
                <p className='h2' >Welcome to application</p>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <Link to='users' className='card shadow'>
                    <div className='h1'><FaUsers/></div>
                    <p>User management</p>
                </Link>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <Link to='admin' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </Link>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
            <div className='col-md-3 text-center mt-3'>
                <a href='#' className='card shadow'>
                    <div className='h1'><FaUser/></div>
                    <p>Admin management</p>
                </a>
            </div>
        </div>
    </div>
  )
}

export default Welcomepage