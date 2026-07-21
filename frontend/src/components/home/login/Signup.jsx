import React from 'react'
import Header from '../../Header'
import { Link } from 'react-router-dom'

export default function Signup() {
  return (
    <div>
        <Header></Header>
        <>
  {/* create a new account */}
  <div className="col-md-6 col-sm-6 create-new-account">
    <h4 className="checkout-subtitle">Create a new account</h4>
    <p className="text title-tag-line">Create your new account.</p>
    <form className="register-form outer-top-xs" role="form">
      <div className="form-group">
        <label className="info-title" htmlFor="exampleInputEmail2">
          Email Address <span>*</span>
        </label>
        <input
          type="email"
          className="form-control unicase-form-control text-input"
          id="exampleInputEmail2"
        />
      </div>
      <div className="form-group">
        <label className="info-title" htmlFor="exampleInputEmail1">
          Name <span>*</span>
        </label>
        <input
          type="email"
          className="form-control unicase-form-control text-input"
          id="exampleInputEmail1"
        />
      </div>
      <div className="form-group">
        <label className="info-title" htmlFor="exampleInputEmail1">
          Phone Number <span>*</span>
        </label>
        <input
          type="email"
          className="form-control unicase-form-control text-input"
          id="exampleInputEmail1"
        />
      </div>
      <div className="form-group">
        <label className="info-title" htmlFor="exampleInputEmail1">
          Password <span>*</span>
        </label>
        <input
          type="email"
          className="form-control unicase-form-control text-input"
          id="exampleInputEmail1"
        />
      </div>
      <div className="form-group">
        <label className="info-title" htmlFor="exampleInputEmail1">
          Confirm Password <span>*</span>
        </label>
        <input
          type="email"
          className="form-control unicase-form-control text-input"
          id="exampleInputEmail1"
        />
      </div>
      <button
        type="submit"
        className="btn-upper btn btn-primary checkout-page-button"
      >
        Sign Up
      </button>
       <Link to="/home/login" className="forgot-password pull-right">
                  Login
                </Link>

    </form>
  </div>
</>

      
    </div>
  )
}
