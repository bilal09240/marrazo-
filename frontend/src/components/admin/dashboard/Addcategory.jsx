import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import Header from './Header'
import { ToastContainer, toast } from "react-toastify";
export default function Addcategory() {
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
 

    const [image, setImage] = useState(null)
    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", description);
           
            formData.append("image", image);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/add`, formData);
            if (res.data.success) {
                toast.success(res.data.message);
                handleReset();
                setTimeout(() => {
                    navigate('/admin/dashboard/category')
                }, 2000);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error( error.message);
        }



        // navigate('/admin/dashboard/customers')
    }

    const handleReset = () => {
        setName('')
        setDescription('')
      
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
                        <li><a onClick={() => navigate('/admin/dashboard/category')}>Category Manager</a></li>
                        <li className="active">Add Category</li>
                    </ol>

                    <div className="admin-card">
                        <h4 className="form-section-title">Add Category</h4>

                        <form id="addCustomerForm" Validate onSubmit={handleSubmit} onReset={handleReset}>
                            <div className="row">

                                {/* First Name */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label> Name</label>
                                        <span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter first name"
                                            value={name}
                                            required
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Last Name */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Description</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter description"
                                            value={description}
                                            required
                                            onChange={(e) => setDescription(e.target.value)}
                                        />
                                    </div>
                                </div>

                        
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


                               

                            </div>

                            {/* Actions */}
                               <button
                                onClick={() => navigate('/admin/dashboard/category')}
                                className="btn admin-btn-primary"
                                // style={{ cursor: 'pointer' }}
                            >
                                Back to List
                            </button>
                            <button 
                            //  onClick={() => navigate('/admin/dashboard/category')}
                            type="submit" className="btn admin-btn-primary" style={{marginLeft:"637px"}}>
                                <i className="fa fa-save" /> Save Category
                            </button>{' '}
                           
                         
                        </form>
                    </div>
                </section>
            </main>
        </div>
    )
}