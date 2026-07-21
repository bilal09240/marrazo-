import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

export default function Login() {
  const nagative = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const formSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = { password: password, email: email }
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/login`,data)
      if (response.data.success) {
          const token = response.data.token;
          // console.log("token",token)
        toast.success(response.data.message);

        localStorage.setItem('admin_token',token);
        // setPassword("")
        // setEmail("")
        nagative('/admin/dashboard')
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <div ><div className="admin-login-wrapper">
      <ToastContainer position="bottom-right" />
      <div className="admin-login-card">
        <div className="admin-login-logo">
          <i className="fa fa-lock" />
        </div>
        <div className="admin-login-title">
          <h2>Admin Login</h2>
          <p>Sign in to manage customers and dashboard activity.</p>
        </div>
        <form id="adminLoginForm" noValidate="" onSubmit={formSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              className="form-control admin-form-control"
              placeholder="Enter username"
              required
              value={email}
              onChange={e => { setEmail(e.target.value) }}
            />
            <div className="validation-message">Username is required.</div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control admin-form-control"
              placeholder="Enter password"
              required
              value={password}
              onChange={e => { setPassword(e.target.value) }}
            />
            <div className="validation-message">Password is required.</div>
          </div>
          {/* <div className="checkbox">
            <label>
              <input type="checkbox" /> Remember Me
            </label>
          </div> */}
          <button type="submit" className="btn admin-btn-primary btn-block">
            Login
          </button>          
        </form>
      </div>
    </div>
    </div>
  )
}
