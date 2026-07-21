import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate,useParams} from 'react-router-dom'
import axios from "axios"
import Header from './Header'
import { ToastContainer, toast } from "react-toastify";
export default function Addcustomer() {
    
    const navigate = useNavigate()
  

    const [first_name, setFirst_name] = useState('')
    const [last_name, setLast_name] = useState('')
    const [email, setEmail] = useState('')
    const [phone_no, setPhone_no] = useState('')
    const [dob, setDob] = useState('')
    const [address, setAddress] = useState('')
    const [password, setPassword] = useState('')
    const [confirm_password, setConfirm_password] = useState('')
    const [status, setStatus] = useState('')
    const [role, setRole] = useState('user')
    const [image, setImage] = useState(null)
    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const formData = new FormData();
            formData.append("first_name", first_name);
            formData.append("last_name", last_name);
            formData.append("email", email);
            formData.append("phone_no", phone_no);
            formData.append("dob", dob);
            formData.append("address", address);
            formData.append("addres", address);
            formData.append("password", password);
            formData.append("image", image);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/register`, formData);
            if (res.data.success) {
                toast.success(res.data.message);
                handleReset();
                setTimeout(() => {
                    navigate('/admin/dashboard/customers')
                }, 2000);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error("Something went wrong.", error.message);
        }



        // navigate('/admin/dashboard/customers')
    }

    const handleReset = () => {
        setFirst_name('')
        setLast_name('')
        setEmail('')
        setPhone_no('')
        setDob('')
        setAddress('')
        setPassword('')
        setConfirm_password('')
        setStatus('')
        setRole('user')
    }

    return (
        <div>
            <Sidebar />
             <ToastContainer position="bottom-right" />
            <main className="admin-main">
                <Header />
                <section className="admin-content">
                    <ol className="breadcrumb admin-breadcrumb">
                        <li><a onClick={() => navigate('/admin/dashboard')}>Dashboard</a></li>
                        <li><a onClick={() => navigate('/admin/dashboard/customers')}>Customer Manager</a></li>
                        <li className="active">Add Customer</li>
                    </ol>

                    <div className="admin-card">
                        <h4 className="form-section-title">Add Customer</h4>

                        <form id="addCustomerForm" Validate onSubmit={handleSubmit} onReset={handleReset}>
                            <div className="row">

                                {/* First Name */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>First Name</label> 
                                        <span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter first name"
                                            value={first_name}
                                                required
                                            onChange={(e) => setFirst_name(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Last Name */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Last Name</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter last name"
                                            value={last_name}
                                            required
                                            onChange={(e) => setLast_name(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Email</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="email"
                                            className="form-control admin-form-control"
                                            placeholder="Enter email"
                                            value={email}
                                             required
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Phone No</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter phone number"
                                            minLength={10}
                                            maxLength={10}
                                            value={phone_no}
                                             required
                                            onChange={(e) => setPhone_no(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Date of Birth */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Date of Birth</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="date"
                                            className="form-control admin-form-control"
                                            value={dob}
                                             required
                                            max={new Date().toISOString().split('T')[0]}
                                            onChange={(e) => setDob(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Status */}
                             

                                {/* Password */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Password</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="password"
                                            className="form-control admin-form-control"
                                            placeholder="Enter password"
                                            value={password}
                                             required
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                {/* <div className="col-md-6">
                                    <div className="form-group">
                                        <label>Confirm Password</label>
                                        <input
                                            type="password"
                                            className="form-control admin-form-control"
                                            placeholder="Confirm password"
                                            value={confirm_password}
                                            onChange={(e) => setConfirm_password(e.target.value)}
                                        />
                                    </div>
                                </div> */}

                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Profile Image</label>
                                        <input
                                            type="file"
                                            className="form-control admin-form-control"
                                            placeholder="Enter password"
                                            // value={file}
                                            onChange={(e) => setImage(e.target.files[0])}
                                        />
                                    </div>
                                </div>


                                {/* Address */}
                                <div className="col-md-12">
                                    <div className="form-group">
                                        <label>Address</label><span style={{ color: "red" }} > *</span>
                                        <textarea
                                            className="form-control"
                                            rows={4}
                                            placeholder="Enter full address"
                                            value={address}
                                            required
                                        
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>
  <button
                                onClick={() => navigate('/admin/dashboard/customers')}
                                className="btn admin-btn-primary"
                                
                                // style={{ cursor: 'pointer' }}
                            >  <i className="fa fa-save" /> 
                                Back to List
                            </button>
                            {/* Actions */}
                            <button type="submit" className="btn admin-btn-primary" style={{marginLeft:"637px"}}>
                                <i className="fa fa-save" /> Save Customer
                            </button>{' '}
                           
                          
                        </form>
                    </div>
                </section>
            </main>
        </div>
    )
}